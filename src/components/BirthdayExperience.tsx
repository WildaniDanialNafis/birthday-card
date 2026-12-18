"use client";

import { useEffect, useRef, useState } from "react";
import { birthday } from "@/data/birthday";
import { BirthdaySections, MusicSection } from "@/components/BirthdaySections";
import { celebrate } from "@/components/celebrate";
import { SectionNavigation } from "@/components/SectionNavigation";
import { ReadingProgress } from "@/components/ReadingProgress";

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
  const [closing, setClosing] = useState(false);
  const gateRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);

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
    if (opened) {
      const frame = window.requestAnimationFrame(() => {
        document.getElementById("hero-title")?.focus({ preventScroll: true });
      });
      return () => window.cancelAnimationFrame(frame);
    }

    const gate = gateRef.current;
    if (!gate) return;
    gate.focus({ preventScroll: true });

    const root = document.documentElement;
    const previousInputMode = root.dataset.inputMode;
    root.dataset.inputMode = "pointer";
    const onTabMode = (event: KeyboardEvent) => {
      if (event.key === "Tab") root.dataset.inputMode = "keyboard";
    };
    const onPointerMode = () => {
      root.dataset.inputMode = "pointer";
    };
    const onTrapFocus = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const currentGate = gateRef.current;
      if (!currentGate) return;
      const focusable = currentGate.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }
      const first = focusable.item(0);
      const last = focusable.item(focusable.length - 1);
      const active = document.activeElement;
      if (active === currentGate) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (!currentGate.contains(active) || (event.shiftKey && active === first)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onTabMode);
    window.addEventListener("keydown", onTrapFocus);
    window.addEventListener("pointerdown", onPointerMode, { passive: true });
    return () => {
      window.removeEventListener("keydown", onTabMode);
      window.removeEventListener("keydown", onTrapFocus);
      window.removeEventListener("pointerdown", onPointerMode);
      if (previousInputMode === undefined) {
        delete root.dataset.inputMode;
      } else {
        root.dataset.inputMode = previousInputMode;
      }
    };
  }, [opened]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const openGift = () => {
    if (closing || timerRef.current !== null) return;
    setClosing(true);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setOpened(true);
      celebrate();
    }, reducedMotion ? 0 : 420);
  };

  return (
    <>
      {!opened && (
        <div
          className={`opening-gate${closing ? " opening-gate--closing" : ""}`}
          role="dialog"
          aria-modal="true"
          aria-label={copy.opening.ariaLabel}
          aria-describedby="opening-description"
          tabIndex={-1}
          ref={gateRef}
        >
          <div className="opening-gate__frame" aria-hidden="true" />
          <span className="opening-gate__spark opening-gate__spark--one" aria-hidden="true">✶</span>
          <span className="opening-gate__spark opening-gate__spark--two" aria-hidden="true">✦</span>
          <div className="opening-gate__content">
            <div className="opening-gate__copy-column">
              <span className="eyebrow">{copy.opening.eyebrow}</span>
              <p className="opening-gate__hello">{copy.opening.greeting} {birthday.name}.</p>
              <h1>
                {copy.opening.title[0]}
                <br />
                <em>{copy.opening.title[1]}</em>
              </h1>
              <p className="opening-gate__copy" id="opening-description">{copy.opening.text}</p>
              <button
                className="button button--primary opening-gate__button"
                type="button"
                onClick={openGift}
                disabled={closing}
              >
                {copy.opening.button} <span aria-hidden="true">↗</span>
              </button>
              <span className="opening-gate__signature">{copy.opening.signature}</span>
            </div>
          </div>
          <span className="opening-gate__bottom">{birthday.birthdayLabel.replaceAll(" ", " · ")}</span>
        </div>
      )}

      <main className="birthday-page" aria-hidden={!opened} inert={!opened}>
        <ReadingProgress />
        <a className="skip-link" href="#top">Lewati ke konten utama</a>
        <div className="page-grain" aria-hidden="true" />
        <header className="site-topline">
          <a className="wordmark" href="#top" aria-label={copy.header.ariaLabel}>
            {copy.header.brand} <span>{birthday.name.toLowerCase()}.</span>
          </a>
          <SectionNavigation />
          <span className="site-topline__date">{copy.header.date}</span>
        </header>

        <section className="hero section-shell" id="top" aria-labelledby="hero-title">
          <div className="hero__copy">
            <span className="eyebrow hero__eyebrow">{copy.hero.eyebrow}</span>
            <p className="hero__intro">{birthday.petName},</p>
            <h1 id="hero-title" tabIndex={-1}>
              {copy.hero.headingLead}
              <br />
              <em>{copy.hero.headingSuffix} {birthday.name}.</em>
            </h1>
            <p className="hero__subcopy">{copy.hero.description}</p>
            <div className="hero__actions">
              <a className="button button--primary" href="#pesan">
                {copy.hero.button} <span aria-hidden="true">↓</span>
              </a>
              <span className="hero__age">
                <strong>{birthday.age}</strong>
                <span>{copy.hero.ageLabel}</span>
              </span>
            </div>
            <span className="hero__script">{copy.hero.script}</span>
          </div>

          <div className="hero__visual">
            <div className="hero__photo-backdrop" aria-hidden="true" />
            <figure className="hero__card">
              <span className="hero__card-age">{birthday.age}</span>
              <span className="hero__card-label">{copy.hero.ageLabel}</span>
              <span className="hero__card-name">{birthday.fullName}</span>
              <span className="hero__card-date">{copy.hero.eyebrow}</span>
            </figure>
            <span className="hero__flower hero__flower--one" aria-hidden="true">✦</span>
            <span className="hero__flower hero__flower--two" aria-hidden="true">✶</span>
          </div>

          <a href="#pesan" className="scroll-cue">
            <span aria-hidden="true" />
            {copy.hero.scroll}
          </a>
        </section>

        {opened && <MusicSection />}
        {opened && <BirthdaySections />}
      </main>
    </>
  );
}
