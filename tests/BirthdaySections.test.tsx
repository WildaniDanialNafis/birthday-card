import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { BirthdaySections, MusicSection } from "@/components/BirthdaySections";

const { celebrate } = vi.hoisted(() => ({ celebrate: vi.fn() }));
vi.mock("@/components/celebrate", () => ({ celebrate }));

describe("BirthdaySections candle interaction", () => {
  afterEach(() => { cleanup(); celebrate.mockReset(); Reflect.deleteProperty(navigator, "share"); Reflect.deleteProperty(navigator, "clipboard"); vi.restoreAllMocks(); });

  it("celebrates only once when the candle is blown", () => {
    render(<BirthdaySections />);
    const button = screen.getByRole("button", { name: "Tiup lilin" });

    fireEvent.click(button);
    fireEvent.click(button);

    expect(screen.getByText(/Semoga semua impian Mas tercapai/i)).toHaveAttribute("role", "status");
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

  it("shares the card URL once and locks the action while sharing", async () => {
    let finishShare: (() => void) | undefined;
    const share = vi.fn(() => new Promise<void>((resolve) => { finishShare = resolve; }));
    Object.defineProperty(navigator, "share", { configurable: true, value: share });

    render(<BirthdaySections />);
    const button = screen.getByRole("button", { name: "Bagikan kartu" });
    fireEvent.click(button);
    fireEvent.click(button);

    expect(share).toHaveBeenCalledOnce();
    expect(button).toBeDisabled();
    expect(share).toHaveBeenCalledWith({
      title: "Selamat Ulang Tahun, Mas Yusfi",
      text: "Semangat terus, Mas. Ada surat kecil dari Nafis.",
      url: window.location.href,
    });

    finishShare?.();
    await waitFor(() => expect(screen.getByText("Terima kasih sudah membagikan kartu ini.")).toBeInTheDocument());
    expect(button).toBeEnabled();
  });

  it("clears an earlier share announcement when a later share is cancelled", async () => {
    const abort = Object.assign(new Error("Share cancelled"), { name: "AbortError" });
    const share = vi.fn().mockResolvedValueOnce(undefined).mockRejectedValueOnce(abort);
    Object.defineProperty(navigator, "share", { configurable: true, value: share });

    render(<BirthdaySections />);
    const button = screen.getByRole("button", { name: "Bagikan kartu" });
    const status = screen.getByRole("status");

    fireEvent.click(button);
    await waitFor(() => expect(status).toHaveTextContent("Terima kasih sudah membagikan kartu ini."));

    fireEvent.click(button);
    await waitFor(() => expect(status).toHaveTextContent(""));
    expect(button).toBeEnabled();
  });

  it("copies the card URL when native sharing is unavailable", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });

    render(<BirthdaySections />);
    fireEvent.click(screen.getByRole("button", { name: "Bagikan kartu" }));

    await waitFor(() => expect(writeText).toHaveBeenCalledWith(window.location.href));
    expect(screen.getByText("Tautan kartu berhasil disalin.")).toBeInTheDocument();
  });

});
