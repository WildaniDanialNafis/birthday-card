"use client";

import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { birthday } from "@/data/birthday";
import { BirthdaySections } from "@/components/BirthdaySections";

const copy = birthday.copy;

type BodyStyles = {
  overflow: string;
  position: string;
  top: string;
  left: string;
  right: string;
  width: string;
  paddingRight: string;
};

export function BirthdayExperience() {
  const [opened, setOpened] = useState(false);
  const gateRef = useRef<HTMLElement>(null);
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (opened) return;

    const body = document.body;
    const scrollY = window.scrollY;
    const saved: BodyStyles = {
      overflow: body.style.overflow,
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      width: body.style.width,
      paddingRight: body.style.paddingRight,
    };
    const scrollbarWidth = Math.max(0, window.innerWidth - document.documentElement.clientWidth);

    body.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`;

    gateRef.current?.focus({ preventScroll: true });

    return () => {
      body.style.overflow = saved.overflow;
      body.style.position = saved.position;
      body.style.top = saved.top;
      body.style.left = saved.left;
      body.style.right = saved.right;
      body.style.width = saved.width;
      body.style.paddingRight = saved.paddingRight;
      window.scrollTo({ left: 0, top: scrollY, behavior: "instant" });
    };
  }, [opened]);

  useEffect(() => {
    if (!opened) return;
    const frame = window.requestAnimationFrame(() => {
      document.getElementById("letter-title")?.focus({ preventScroll: true });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [opened]);

  const handleGateKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== "Tab") return;
    event.preventDefault();
    openButtonRef.current?.focus();
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {!opened && (
          <motion.section
            ref={gateRef}
            className="opening-screen"
            role="dialog"
            aria-modal="true"
            aria-label={copy.opening.ariaLabel}
            aria-describedby="opening-description"
            tabIndex={-1}
            onKeyDown={handleGateKeyDown}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="opening-screen__top">
              <span>SEBUAH SURAT KECIL</span>
              <span>{birthday.birthdayLabel}</span>
            </div>

            <div className="opening-screen__center">
              <p className="opening-screen__salutation">{copy.opening.greeting} {birthday.name}.</p>
              <h1 className="opening-screen__title">
                {copy.opening.title[0]}
                <br />
                <em>{copy.opening.title[1]}</em>
              </h1>
              <p className="opening-screen__description" id="opening-description">
                {copy.opening.text}
              </p>
              <motion.button
                ref={openButtonRef}
                className="text-link opening-screen__button"
                type="button"
                onClick={() => setOpened(true)}
                whileHover={shouldReduceMotion ? undefined : { x: 3 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              >
                {copy.opening.button}
                <span aria-hidden="true">↗</span>
              </motion.button>
            </div>

            <div className="opening-screen__bottom">
              <span>{copy.opening.signature}</span>
              <span>BUAT MAS YUSFI</span>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <motion.main
        className="experience mx-auto w-full max-w-[1440px] px-6 md:px-12 bg-paper text-ink"
        aria-hidden={!opened}
        inert={!opened}
        initial={false}
        animate={opened ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.2, ease: "easeOut" }}
      >
        <header className="masthead" id="top">
          <a href="#surat" className="masthead__wordmark font-display" aria-label={copy.header.ariaLabel}>
            buat <span>{birthday.name.toLowerCase()}</span>
          </a>
          <span className="masthead__meta">
            {birthday.age} {copy.hero.ageLabel} · {copy.header.date}
          </span>
        </header>

        <BirthdaySections opened={opened} />

        <footer className="page-footer">
          <span>{copy.footer.note}</span>
          <span>{copy.footer.date}</span>
          <a href="#top">{copy.footer.backToTop}</a>
        </footer>
      </motion.main>
    </>
  );
}
