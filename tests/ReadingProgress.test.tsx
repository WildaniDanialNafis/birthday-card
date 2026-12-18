import { cleanup, render, screen } from "@testing-library/react";
import { act } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ReadingProgress } from "@/components/ReadingProgress";

describe("ReadingProgress", () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("updates the accessible percentage as the page is scrolled", () => {
    Object.defineProperty(document.documentElement, "scrollHeight", {
      configurable: true,
      value: 1500,
    });
    Object.defineProperty(window, "innerHeight", {
      configurable: true,
      value: 500,
    });
    Object.defineProperty(window, "scrollY", {
      configurable: true,
      value: 500,
    });
    vi.spyOn(window, "requestAnimationFrame").mockImplementation((callback) => {
      callback(0);
      return 1;
    });

    render(<ReadingProgress />);
    const progress = screen.getByRole("progressbar", { name: "Progres membaca" });

    act(() => {
      window.dispatchEvent(new Event("scroll"));
    });

    expect(progress).toHaveAttribute("aria-valuenow", "50");
    expect(progress.querySelector(".reading-progress__bar")).toHaveStyle({
      transform: "scaleX(0.5)",
    });
  });

  it("removes listeners and cancels a pending animation frame on unmount", () => {
    const cancel = vi.spyOn(window, "cancelAnimationFrame");
    let scheduled: FrameRequestCallback | undefined;
    vi.spyOn(window, "requestAnimationFrame").mockImplementation((callback) => {
      scheduled = callback;
      return 42;
    });

    const { unmount } = render(<ReadingProgress />);
    window.dispatchEvent(new Event("scroll"));
    unmount();

    expect(cancel).toHaveBeenCalledWith(42);
    expect(scheduled).toBeDefined();
  });
});
