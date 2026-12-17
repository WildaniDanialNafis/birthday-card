"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
};

export function Reveal({ children, className = "" }: RevealProps) {
  const elementRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    let reducedMotion = motionPreference.matches;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!reducedMotion) {
          setVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" },
    );

    const syncMotionPreference = () => {
      reducedMotion = motionPreference.matches;

      if (reducedMotion) {
        observer.disconnect();
        setVisible(true);
        return;
      }

      setVisible(false);
      observer.observe(element);
    };

    syncMotionPreference();
    motionPreference.addEventListener("change", syncMotionPreference);

    return () => {
      motionPreference.removeEventListener("change", syncMotionPreference);
      observer.disconnect();
    };
  }, []);

  const classes = [
    "reveal",
    visible ? "reveal--visible" : "reveal--pending",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div ref={elementRef} className={classes}>
      {children}
    </div>
  );
}
