"use client";

import { useEffect, useRef } from "react";

export function ReadingProgress() {
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const progress = progressRef.current;
    const bar = progress?.querySelector<HTMLElement>(".reading-progress__bar");
    if (!progress || !bar) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const root = document.documentElement;
      const scrollableHeight = Math.max(0, root.scrollHeight - window.innerHeight);
      const ratio = scrollableHeight === 0
        ? 0
        : Math.min(1, Math.max(0, window.scrollY / scrollableHeight));

      bar.style.transform = `scaleX(${ratio})`;
      progress.setAttribute("aria-valuenow", String(Math.round(ratio * 100)));
    };
    const scheduleUpdate = () => {
      if (frame !== 0) return;
      frame = window.requestAnimationFrame(update);
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frame !== 0) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      className="reading-progress"
      role="progressbar"
      aria-label="Progres membaca"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={0}
      ref={progressRef}
    >
      <div className="reading-progress__bar" />
    </div>
  );
}
