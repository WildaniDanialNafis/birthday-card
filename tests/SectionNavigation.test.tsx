import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SectionNavigation } from "@/components/SectionNavigation";

const sectionIds = ["pesan", "doa", "penutup"];

describe("SectionNavigation", () => {
  afterEach(() => {
    cleanup();
    for (const id of sectionIds) document.getElementById(id)?.remove();
    vi.unstubAllGlobals();
  });

  it("tracks the topmost section that remains visible", () => {
    let callback: IntersectionObserverCallback | undefined;
    const observeMock = vi.fn();
    const disconnectMock = vi.fn();

    vi.stubGlobal("IntersectionObserver", class {
      constructor(next: IntersectionObserverCallback) {
        callback = next;
      }

      observe() {
        observeMock();
      }

      disconnect() {
        disconnectMock();
      }
    });

    for (const id of sectionIds) {
      const section = document.createElement("section");
      section.id = id;
      document.body.append(section);
    }

    render(<SectionNavigation />);
    expect(observeMock).toHaveBeenCalledTimes(3);
    expect(screen.getByRole("link", { name: "Surat" })).not.toHaveAttribute("aria-current");

    const doa = document.getElementById("doa")!;
    const penutup = document.getElementById("penutup")!;

    act(() => {
      callback?.([
        {
          isIntersecting: true,
          target: doa,
          boundingClientRect: { top: 120 },
        } as unknown as IntersectionObserverEntry,
        {
          isIntersecting: true,
          target: penutup,
          boundingClientRect: { top: 420 },
        } as unknown as IntersectionObserverEntry,
      ], {} as IntersectionObserver);
    });

    expect(screen.getByRole("link", { name: "Doa" })).toHaveAttribute("aria-current", "location");
    expect(screen.getByRole("link", { name: "Penutup" })).not.toHaveAttribute("aria-current");

    act(() => {
      callback?.([
        {
          isIntersecting: false,
          target: doa,
          boundingClientRect: { top: 120 },
        } as unknown as IntersectionObserverEntry,
      ], {} as IntersectionObserver);
    });

    expect(screen.getByRole("link", { name: "Penutup" })).toHaveAttribute("aria-current", "location");

    cleanup();
    expect(disconnectMock).toHaveBeenCalledOnce();
  });

  it("keeps navigation usable when IntersectionObserver is unavailable", () => {
    delete (window as Window & { IntersectionObserver?: typeof IntersectionObserver }).IntersectionObserver;
    render(<SectionNavigation />);
    expect(screen.getByRole("navigation", { name: "Navigasi halaman" })).toBeInTheDocument();
    expect(screen.getAllByRole("link")).toHaveLength(3);
  });
});
