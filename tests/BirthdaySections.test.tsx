import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { BirthdaySections, MusicSection } from "@/components/BirthdaySections";

const { celebrate } = vi.hoisted(() => ({ celebrate: vi.fn() }));
vi.mock("@/components/celebrate", () => ({ celebrate }));

describe("BirthdaySections candle interaction", () => {
  afterEach(() => { cleanup(); celebrate.mockReset(); vi.restoreAllMocks(); });

  it("celebrates only once when the candle is blown", () => {
    render(<BirthdaySections />);
    const button = screen.getByRole("button", { name: "Tiup lilin" });

    fireEvent.click(button);
    fireEvent.click(button);

    expect(screen.getByRole("status")).toHaveTextContent(/impian/i);
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-pressed", "true");
    expect(celebrate).toHaveBeenCalledOnce();
  });
  it("keeps music playback user-initiated and defers the embedded player", () => {
    render(<MusicSection />);
    const player = screen.getByTitle("Lagu untuk Mas");

    expect(player).toHaveAttribute("loading", "lazy");
    expect(player.getAttribute("src")).toContain("autoplay=0");
  });

});
