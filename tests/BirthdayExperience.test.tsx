import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { act } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { BirthdayExperience } from "@/components/BirthdayExperience";

vi.mock("@/components/celebrate", () => ({ celebrate: vi.fn() }));

function setReducedMotion(reduced: boolean) {
  vi.stubGlobal("matchMedia", vi.fn().mockImplementation((query: string) => ({
    matches: reduced && query === "(prefers-reduced-motion: reduce)",
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  })));
}

describe("BirthdayExperience opening gate", () => {
  beforeEach(() => {
    vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("keeps the experience inert until the gate is opened and then focuses the hero", async () => {
    vi.useFakeTimers();
    setReducedMotion(false);
    vi.spyOn(window, "requestAnimationFrame").mockImplementation((callback) => {
      callback(0);
      return 1;
    });
    document.documentElement.dataset.inputMode = "keyboard";
    render(<BirthdayExperience />);

    const gate = screen.getByRole("dialog");
    expect(document.documentElement.dataset.inputMode).toBe("pointer");
    const openButton = screen.getByRole("button", { name: "Buka" });
    expect(gate).toHaveFocus();
    expect(gate).toHaveAttribute("aria-modal", "true");
    expect(gate).toHaveAttribute("aria-describedby", "opening-description");
    expect(document.querySelector("main")).toHaveAttribute("aria-hidden", "true");

    fireEvent.click(openButton);
    expect(openButton).toBeDisabled();
    expect(document.querySelector("main")).toHaveAttribute("aria-hidden", "true");
    await act(async () => {
      vi.advanceTimersByTime(420);
      await Promise.resolve();
    });

    expect(document.querySelector("main")).toHaveAttribute("aria-hidden", "false");
    expect(document.querySelector("#hero-title")).toHaveFocus();
    expect(screen.getByRole("link", { name: "Lewati ke konten utama" })).toHaveAttribute("href", "#top");
    expect(document.documentElement.dataset.inputMode).toBe("keyboard");
  });

  it("wraps keyboard focus within the closed opening gate", () => {
    setReducedMotion(true);
    render(<BirthdayExperience />);
    const openButton = screen.getByRole("button", { name: "Buka" });
    openButton.focus();

    fireEvent.keyDown(window, { key: "Tab" });
    expect(openButton).toHaveFocus();
  });

  it("opens immediately when reduced motion is requested", () => {
    vi.useFakeTimers();
    setReducedMotion(true);
    render(<BirthdayExperience />);

    fireEvent.click(screen.getByRole("button", { name: "Buka" }));
    act(() => { vi.advanceTimersByTime(0); });

    expect(document.querySelector("main")).toHaveAttribute("aria-hidden", "false");
  });
});
