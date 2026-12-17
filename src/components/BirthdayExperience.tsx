"use client";

import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { birthday } from "@/data/birthday";
import { BirthdaySections, MusicSection } from "@/components/BirthdaySections";
import { celebrate } from "@/components/celebrate";

const copy = birthday.copy;

gsap.registerPlugin(ScrollTrigger, useGSAP);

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
  const pageRef = useRef<HTMLElement>(null);
  const timerRef = useRef<number | null>(null);

  useGSAP((_, contextSafe) => {
    if (!opened || !pageRef.current) return;

    const media = gsap.matchMedia();
    media.add(
      {
        isMobile: "(max-width: 680px)",
        reduceMotion: "(prefers-reduced-motion: reduce)",
      },
      ({ conditions }) => {
        if (conditions?.reduceMotion || !pageRef.current) return;

        const page = pageRef.current;
        const isMobile = Boolean(conditions?.isMobile);
        const revealElements = gsap.utils.toArray<HTMLElement>("[data-reveal]", page);

        revealElements.forEach((element) => {
          const variant = element.dataset.reveal;
          const delay = Number(element.dataset.revealDelay ?? 0);
          const from: gsap.TweenVars = {
            autoAlpha: 0,
            y: isMobile ? 20 : 32,
          };

          if (variant === "slide-left") {
            from.x = isMobile ? -18 : -30;
            from.y = 10;
          } else if (variant === "letter") {
            from.y = isMobile ? 24 : 38;
            from.rotationX = 3;
            from.transformPerspective = 900;
            from.scale = 0.985;
          } else if (variant === "wish") {
            from.x = isMobile ? 16 : 26;
            from.y = 8;
          } else if (variant === "closing") {
            from.y = isMobile ? 26 : 38;
            from.scale = 0.965;
          }

          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: element,
              start: isMobile ? "top 92%" : "top 87%",
              end: "bottom 10%",
              toggleActions: "play reverse play reverse",
              invalidateOnRefresh: true,
            },
          });

          timeline.fromTo(element, from, {
            autoAlpha: 1,
            x: 0,
            y: 0,
            rotationX: 0,
            scale: 1,
            duration: isMobile ? 0.68 : 0.86,
            delay,
            ease: "power3.out",
          });

          if (variant === "letter") {
            const letterParts = Array.from(element.querySelectorAll<HTMLElement>(".letter > *"));
            if (letterParts.length > 0) {
              timeline.fromTo(
                letterParts,
                { autoAlpha: 0, y: 13 },
                {
                  autoAlpha: 1,
                  y: 0,
                  duration: 0.52,
                  stagger: 0.065,
                  ease: "power2.out",
                },
                "-=0.34",
              );
            }
          }

          if (variant === "closing") {
            const ornament = element.querySelector<HTMLElement>(".closing-card__ornament");
            if (ornament) {
              timeline.fromTo(
                ornament,
                { rotation: -18, scale: 0.72 },
                { rotation: 0, scale: 1, duration: 0.78, ease: "back.out(1.6)" },
                "<+0.12",
              );
            }
          }
        });

        const hero = page.querySelector<HTMLElement>(".hero");
        const heroCopy = page.querySelector<HTMLElement>(".hero__copy");
        const heroVisual = page.querySelector<HTMLElement>(".hero__visual");
        if (hero && heroCopy && heroVisual) {
          const scrollTrigger = {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: 0.75,
            invalidateOnRefresh: true,
          };

          gsap.to(heroCopy, {
            yPercent: isMobile ? -3 : -7,
            opacity: isMobile ? 0.92 : 0.8,
            ease: "none",
            scrollTrigger,
          });
          gsap.to(heroVisual, {
            yPercent: isMobile ? -5 : -12,
            scale: isMobile ? 0.985 : 0.95,
            opacity: isMobile ? 0.92 : 0.78,
            ease: "none",
            scrollTrigger,
          });
        }

        const hoverCleanups: Array<() => void> = [];
        const bindHover = (
          target: HTMLElement | null,
          animated: HTMLElement | null,
          enterVars: gsap.TweenVars,
          leaveVars: gsap.TweenVars,
        ) => {
          if (!target || !animated) return;

          const animateEnter = () => {
            gsap.to(animated, { ...enterVars, overwrite: "auto" });
          };
          const animateLeave = () => {
            gsap.to(animated, { ...leaveVars, overwrite: "auto" });
          };
          const onEnter = contextSafe?.(animateEnter) ?? animateEnter;
          const onLeave = contextSafe?.(animateLeave) ?? animateLeave;

          target.addEventListener("pointerenter", onEnter);
          target.addEventListener("pointerleave", onLeave);
          hoverCleanups.push(() => {
            target.removeEventListener("pointerenter", onEnter);
            target.removeEventListener("pointerleave", onLeave);
          });
        };

        if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
          page.querySelectorAll<HTMLElement>(".wish-item").forEach((item) => {
            bindHover(
              item,
              item.querySelector<HTMLElement>(".wish-item__mark"),
              { x: 4, rotation: 45, scale: 1.08, duration: 0.28, ease: "power2.out" },
              { x: 0, rotation: 0, scale: 1, duration: 0.32, ease: "power2.out" },
            );
          });

          const candleButton = page.querySelector<HTMLElement>(".closing-card__button");
          bindHover(
            candleButton,
            candleButton?.querySelector<HTMLElement>("[aria-hidden='true']") ?? null,
            { rotation: 45, scale: 1.12, duration: 0.32, ease: "back.out(2)" },
            { rotation: 0, scale: 1, duration: 0.28, ease: "power2.out" },
          );
        }

        return () => hoverCleanups.forEach((cleanup) => cleanup());
      },
    );

    const refreshFrame = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      window.cancelAnimationFrame(refreshFrame);
      media.revert();
    };
  }, { scope: pageRef, dependencies: [opened], revertOnUpdate: true });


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

      <main ref={pageRef} className="birthday-page" aria-hidden={!opened} inert={!opened}>
        <div className="page-grain" aria-hidden="true" />
        <header className="site-topline">
          <a className="wordmark" href="#top" aria-label={copy.header.ariaLabel}>
            {copy.header.brand} <span>{birthday.name.toLowerCase()}.</span>
          </a>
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
