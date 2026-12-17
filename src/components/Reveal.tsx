import type { ReactNode } from "react";

export type RevealVariant = "fade-up" | "slide-left" | "letter" | "wish" | "closing";

type RevealProps = {
  children: ReactNode;
  className?: string;
  variant?: RevealVariant;
  delay?: number;
};

export function Reveal({
  children,
  className = "",
  variant = "fade-up",
  delay = 0,
}: RevealProps) {
  const classes = ["reveal", className].filter(Boolean).join(" ");

  return (
    <div className={classes} data-reveal={variant} data-reveal-delay={delay}>
      {children}
    </div>
  );
}
