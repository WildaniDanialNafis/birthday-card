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

    render(<Reveal><div data-testid="content">Content</div></Reveal>);
    const content = screen.getByTestId("content").parentElement;
    expect(content).toHaveClass("reveal--pending");

    act(() => {
      callback?.([{ isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver);
    });
    await waitFor(() => expect(content).toHaveClass("reveal--visible"));
    expect(disconnect).toHaveBeenCalledOnce();
  });

  it("reveals immediately when IntersectionObserver is unavailable", () => {
    delete (window as Window & { IntersectionObserver?: typeof IntersectionObserver }).IntersectionObserver;
    render(<Reveal><div data-testid="content">Content</div></Reveal>);
    expect(screen.getByTestId("content").parentElement).toHaveClass("reveal--visible");
  });
});
