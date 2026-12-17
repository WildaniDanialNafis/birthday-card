"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

export type RevealVariant = "fade-up" | "slide-left" | "letter" | "wish" | "closing";

type RevealProps = {
  children: ReactNode;
  className?: string;
  variant?: RevealVariant;
  delay?: number;
};

const variants = {
  "fade-up": {
    hidden: { opacity: 0, y: 42, filter: "blur(5px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)" },
  },
  "slide-left": {
    hidden: { opacity: 0, x: -54, y: 12, filter: "blur(5px)" },
    visible: { opacity: 1, x: 0, y: 0, filter: "blur(0px)" },
  },
  letter: {
    hidden: { opacity: 0, y: 54, rotateX: 9, scale: 0.965, filter: "blur(6px)" },
    visible: { opacity: 1, y: 0, rotateX: 0, scale: 1, filter: "blur(0px)" },
  },
  wish: {
    hidden: { opacity: 0, x: 64, y: 12, filter: "blur(4px)" },
    visible: { opacity: 1, x: 0, y: 0, filter: "blur(0px)" },
  },
  closing: {
    hidden: { opacity: 0, y: 58, scale: 0.92, filter: "blur(7px)" },
    visible: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" },
  },
} as const;

const transitions = {
  "fade-up": { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  "slide-left": { duration: 1.05, ease: [0.22, 1, 0.36, 1] },
  letter: { type: "spring", stiffness: 72, damping: 18, mass: 1.1 },
  wish: { type: "spring", stiffness: 92, damping: 19, mass: 0.9 },
  closing: { duration: 1.1, ease: [0.16, 1, 0.3, 1] },
} as const;

export function Reveal({
  children,
  className = "",
  variant = "fade-up",
  delay = 0,
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={["reveal", className].filter(Boolean).join(" ")}
      variants={variants[variant]}
      initial={shouldReduceMotion ? false : "hidden"}
      whileInView={shouldReduceMotion ? undefined : "visible"}
      viewport={{ once: false, amount: 0.16, margin: "0px 0px -7% 0px" }}
      transition={{ ...transitions[variant], delay }}
      whileHover={
        shouldReduceMotion || variant !== "wish"
          ? undefined
          : { x: 5, transition: { type: "spring", stiffness: 280, damping: 18 } }
      }
      whileTap={shouldReduceMotion || variant !== "wish" ? undefined : { scale: 0.992 }}
    >
      {children}
    </motion.div>
  );
}
