import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { BirthdaySections, MusicSection } from "@/components/BirthdaySections";

const { celebrate } = vi.hoisted(() => ({ celebrate: vi.fn() }));
vi.mock("@/components/celebrate", () => ({ celebrate }));

describe("BirthdaySections candle interaction", () => {
  afterEach(() => { cleanup(); celebrate.mockReset(); Reflect.deleteProperty(navigator, "share"); vi.restoreAllMocks(); });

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

  it("shares the card URL through the native share sheet", async () => {
    const share = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "share", { configurable: true, value: share });

    render(<BirthdaySections />);
    fireEvent.click(screen.getByRole("button", { name: "Bagikan kartu" }));

    await waitFor(() => expect(share).toHaveBeenCalledWith({
      title: "Selamat Ulang Tahun, Mas Yusfi",
      text: "Semangat terus, Mas. Ada surat kecil dari Nafis.",
      url: window.location.href,
    }));
    expect(screen.getByText("Terima kasih sudah membagikan kartu ini.")).toBeInTheDocument();
  });

});
