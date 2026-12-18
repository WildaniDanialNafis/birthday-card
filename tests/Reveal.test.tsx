import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { act } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Reveal } from "@/components/Reveal";

describe("Reveal", () => {
  afterEach(() => { cleanup(); vi.unstubAllGlobals(); vi.restoreAllMocks(); });

  it("reveals when its intersection observer reports visibility", async () => {
    let callback: IntersectionObserverCallback | undefined;
    const disconnect = vi.fn();
    vi.stubGlobal("IntersectionObserver", class {
      constructor(next: IntersectionObserverCallback) { callback = next; }
      observe() {}
      disconnect() { disconnect(); }
    });

    render(<Reveal><div data-testid="content">Content</div><button type="button">Reveal action</button></Reveal>);
    const content = screen.getByTestId("content").parentElement;
    expect(content).toHaveClass("reveal--pending");
    expect(content).not.toHaveAttribute("inert");
    expect(screen.getByRole("button", { name: "Reveal action" })).toBeInTheDocument();

    act(() => {
      callback?.([{ isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver);
    });
    await waitFor(() => expect(content).toHaveClass("reveal--visible"));
    expect(content).not.toHaveAttribute("inert");
    expect(disconnect).toHaveBeenCalledOnce();
  });

  it("reveals immediately when reduced motion is requested", () => {
    vi.stubGlobal("matchMedia", vi.fn(() => ({ matches: true })));
    render(<Reveal><div data-testid="content">Content</div></Reveal>);
    const wrapper = screen.getByTestId("content").parentElement;
    expect(wrapper).toHaveClass("reveal--visible");
    expect(wrapper).not.toHaveAttribute("inert");
  });

  it("reveals immediately when IntersectionObserver is unavailable", () => {
    delete (window as Window & { IntersectionObserver?: typeof IntersectionObserver }).IntersectionObserver;
    render(<Reveal><div data-testid="content">Content</div></Reveal>);
    expect(screen.getByTestId("content").parentElement).toHaveClass("reveal--visible");
  });
});
