import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SectionNavigation } from "@/components/SectionNavigation";

describe("SectionNavigation", () => {
  afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

  it("marks the section reported as visible by IntersectionObserver", () => {
    let callback: IntersectionObserverCallback | undefined;
    const observe = vi.fn();
    const disconnect = vi.fn();
    vi.stubGlobal("IntersectionObserver", class {
      constructor(next: IntersectionObserverCallback) { callback = next; }
      observe = observe;
      disconnect = disconnect;
    });
    for (const id of ["pesan", "doa", "penutup"]) {
      const section = document.createElement("section");
      section.id = id;
      document.body.append(section);
    }

    render(<SectionNavigation />);
    expect(observe).toHaveBeenCalledTimes(3);
    expect(screen.getByRole("link", { name: "Surat" })).not.toHaveAttribute("aria-current");

    const target = document.getElementById("doa")!;
    callback?.([{
      isIntersecting: true,
      target,
      boundingClientRect: { top: 120 },
    } as IntersectionObserverEntry], {} as IntersectionObserver);

    expect(screen.getByRole("link", { name: "Doa" })).toHaveAttribute("aria-current", "location");
    expect(screen.getByRole("link", { name: "Surat" })).not.toHaveAttribute("aria-current");
    cleanup();
    expect(disconnect).toHaveBeenCalledOnce();
  });

  it("keeps navigation usable when IntersectionObserver is unavailable", () => {
    delete (window as Window & { IntersectionObserver?: typeof IntersectionObserver }).IntersectionObserver;
    render(<SectionNavigation />);
    expect(screen.getByRole("navigation", { name: "Navigasi halaman" })).toBeInTheDocument();
    expect(screen.getAllByRole("link")).toHaveLength(3);
  });
});
