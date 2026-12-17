export function celebrate() {
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const canvas = document.createElement("canvas");
  canvas.className = "confetti-canvas";
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);

  const context = canvas.getContext("2d");
  if (!context) {
    canvas.remove();
    return;
  }

  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  const resize = () => {
    canvas.width = Math.floor(window.innerWidth * pixelRatio);
    canvas.height = Math.floor(window.innerHeight * pixelRatio);
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  };
  resize();

  const accent = getComputedStyle(document.documentElement)
    .getPropertyValue("--color-rose")
    .trim() || "#f09b4c";
  const colors = [accent, "#f2ece4", "#c9a06c", "#888888"];
  const particles = Array.from({ length: window.innerWidth < 680 ? 48 : 68 }, () => ({
    x: window.innerWidth * (0.18 + Math.random() * 0.64),
    y: -20 - Math.random() * window.innerHeight * 0.25,
    vx: (Math.random() - 0.5) * 5.8,
    vy: 2.2 + Math.random() * 4.3,
    rotation: Math.random() * Math.PI,
    spin: (Math.random() - 0.5) * 0.18,
    width: 4 + Math.random() * 5,
    height: 7 + Math.random() * 8,
    color: colors[Math.floor(Math.random() * colors.length)],
    opacity: 1,
  }));

  const startedAt = performance.now();
  let frame = 0;
  const draw = (now: number) => {
    const elapsed = now - startedAt;
    context.clearRect(0, 0, window.innerWidth, window.innerHeight);

    for (const particle of particles) {
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.vy += 0.055;
      particle.rotation += particle.spin;
      particle.opacity = Math.max(0, 1 - Math.max(0, elapsed - 1050) / 850);

      context.save();
      context.translate(particle.x, particle.y);
      context.rotate(particle.rotation);
      context.globalAlpha = particle.opacity;
      context.fillStyle = particle.color;
      context.fillRect(
        -particle.width / 2,
        -particle.height / 2,
        particle.width,
        particle.height,
      );
      context.restore();
    }

    if (elapsed < 1900) {
      frame = window.requestAnimationFrame(draw);
    } else {
      window.cancelAnimationFrame(frame);
      canvas.remove();
    }
  };

  window.addEventListener("resize", resize, { passive: true });
  frame = window.requestAnimationFrame(draw);
  window.setTimeout(() => window.removeEventListener("resize", resize), 2100);
}
