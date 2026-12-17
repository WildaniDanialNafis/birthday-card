import { afterEach, describe, expect, it, vi } from "vitest";
import { celebrate } from "@/components/celebrate";

function mockCanvas() {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    setTransform: vi.fn(), clearRect: vi.fn(), save: vi.fn(), translate: vi.fn(),
    rotate: vi.fn(), fillRect: vi.fn(), restore: vi.fn(), fillStyle: "",
  } as unknown as CanvasRenderingContext2D);
}

describe("celebrate", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    document.querySelectorAll("canvas").forEach((canvas) => canvas.remove());
  });

  it("does not create celebration effects under reduced motion", () => {
    vi.stubGlobal("matchMedia", vi.fn().mockReturnValue({ matches: true }));
    const frame = vi.spyOn(window, "requestAnimationFrame");

    celebrate();

    expect(document.querySelector("canvas")).not.toBeInTheDocument();
    expect(frame).not.toHaveBeenCalled();
  });

  it("creates and cleans up the celebration canvas lifecycle", () => {
    vi.stubGlobal("matchMedia", vi.fn().mockReturnValue({ matches: false }));
    vi.spyOn(performance, "now").mockReturnValue(0);
    mockCanvas();
    const frames: FrameRequestCallback[] = [];
    vi.spyOn(window, "requestAnimationFrame").mockImplementation((callback) => {
      frames.push(callback);
      return frames.length;
    });

    celebrate();
    expect(document.querySelector("canvas")).toBeInTheDocument();
    let now = 0;
    while (frames.length > 0 && now < 2000) {
      const frame = frames.shift();
      now += 500;
      frame?.(now);
    }
    expect(document.querySelector("canvas")).not.toBeInTheDocument();
  });
});
