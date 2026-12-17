"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { birthday } from "@/data/birthday";
import { Reveal } from "@/components/Reveal";
import { celebrate } from "@/components/celebrate";

const copy = birthday.copy;

export function MusicSection() {
  const shouldReduceMotion = useReducedMotion();
  const embedUrl = new URL(birthday.music.youtubeEmbed);
  embedUrl.searchParams.set("start", "0");
  embedUrl.searchParams.set("playsinline", "1");
  embedUrl.searchParams.set("autoplay", "1");

  return (
    <section className="music-section section-shell" aria-label={copy.music.eyebrow}>
      <Reveal className="music-section__copy" variant="slide-left">
        <span className="eyebrow">{copy.music.eyebrow}</span>
        <p className="music-section__track">{birthday.music.title}</p>
        <span className="music-section__artist">{birthday.music.artist}</span>
        <p className="music-section__note">{copy.music.note}</p>
        <div className="music-section__links">
          <a
            className="music-section__fallback"
            href={birthday.music.spotifyUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {copy.music.fallback} <span aria-hidden="true">↗</span>
          </a>
          <a
            className="music-section__youtube-link"
            href={birthday.music.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {copy.music.youtubeStartLink} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </Reveal>
      <motion.div
        className="music-section__player"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 36, scale: 0.97, filter: "blur(5px)" }}
        whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.95, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
      >
        <iframe
          title={copy.music.playerTitle}
          src={embedUrl.toString()}
          loading="eager"
          allow="autoplay; accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </motion.div>
    </section>
  );
}

export function BirthdaySections() {
  const [surpriseShown, setSurpriseShown] = useState(false);
  const celebrated = useRef(false);
  const shouldReduceMotion = useReducedMotion();

  const blowCandle = () => {
    if (celebrated.current) return;
    celebrated.current = true;
    setSurpriseShown(true);
    celebrate();

    const note = document.querySelector("#closing-note");
    note?.classList.remove("candle-glow");
    window.requestAnimationFrame(() => note?.classList.add("candle-glow"));
  };

  return (
    <>
      <section
        className="message-section section-shell"
        id="pesan"
        aria-labelledby="message-title"
      >
        <Reveal className="message-section__heading">
          <span className="eyebrow">{copy.message.eyebrow}</span>
          <h2 id="message-title">
            {copy.message.heading[0]}
            <br />
            <em>{copy.message.heading[1]}</em>
          </h2>
        </Reveal>
        <Reveal className="letter-wrap" variant="letter">
          <motion.article
            className="letter"
            aria-label={copy.message.eyebrow}
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView={shouldReduceMotion ? undefined : "visible"}
            viewport={{ once: false, amount: 0.24 }}
            variants={{
              hidden: { opacity: 0.5 },
              visible: { opacity: 1, transition: { delayChildren: 0.18, staggerChildren: 0.12 } },
            }}
          >
            <motion.div className="letter__topline" variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}>
              <span>{copy.message.date}</span>
              <span>{copy.message.recipient}</span>
            </motion.div>
            <motion.span
              className="letter__salutation"
              variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
            >{copy.message.salutation}</motion.span>
            {birthday.message.map((paragraph, index) => (
              <motion.p
                className="letter__message"
                key={`${index}-${paragraph.slice(0, 12)}`}
                variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
              >
                {paragraph}
              </motion.p>
            ))}
            <motion.div
              className="letter__signature"
              variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } }}
            >
              <span>{copy.message.signatureLead}</span>
              <strong>{copy.message.signature}</strong>
            </motion.div>
          </motion.article>
        </Reveal>
      </section>

      {birthday.photos.length > 0 && (
        <section className="gallery-section section-shell" id="album" aria-labelledby="gallery-title">
          <div className="section-heading section-heading--split">
            <Reveal>
              <div>
                <span className="eyebrow">FOTO</span>
                <h2 id="gallery-title">Foto-foto<br /><em>Mas.</em></h2>
              </div>
            </Reveal>
          </div>
          <div className="gallery-grid">
            {birthday.photos.map((photo, index) => (
              <motion.figure
                className={`gallery-item gallery-item--${index + 1}`}
                key={photo.src}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 38, rotate: index % 2 === 0 ? -2 : 2 }}
                whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                whileHover={shouldReduceMotion ? undefined : { y: -10, rotate: index % 2 === 0 ? 1 : -1, scale: 1.025 }}
                transition={{ type: "spring", stiffness: 90, damping: 18 }}
              >
                {/* The recovered Yusfi deployment contains no published gallery items. */}
                <div className="gallery-item__image-wrap">
                  <img className="gallery-item__image" src={photo.src} alt={photo.alt} />
                </div>
                {photo.caption && <figcaption className="gallery-item__caption">{photo.caption}</figcaption>}
              </motion.figure>
            ))}
          </div>
        </section>
      )}

      <section className="wishes-section section-shell" aria-labelledby="wishes-title">
        <Reveal className="wishes-section__intro">
          <span className="eyebrow">{copy.wishes.eyebrow}</span>
          <h2 id="wishes-title">
            {copy.wishes.heading[0]}
            <br />
            <em>{copy.wishes.heading[1]}</em>
          </h2>
        </Reveal>
        <div className="wish-list">
          {birthday.wishes.map((wish, index) => (
            <Reveal className={`wish-item wish-item--${index + 1}`} variant="wish" delay={index * 0.075} key={wish.title}>
              <span className="wish-item__number">{String(index + 1).padStart(2, "0")}</span>
              <div className="wish-item__content">
                <h3>{wish.title}</h3>
                <p>{wish.text}</p>
              </div>
              <span className="wish-item__mark" aria-hidden="true">↗</span>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="closing-section section-shell" aria-labelledby="closing-title">
        <Reveal className="closing-card" variant="closing">
          <motion.div
            className="closing-card__ornament"
            aria-hidden="true"
            initial={shouldReduceMotion ? false : { opacity: 0, rotate: -70, scale: 0.45 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, rotate: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ type: "spring", stiffness: 110, damping: 12, delay: 0.2 }}
          >✦</motion.div>
          <span className="eyebrow">{copy.closing.eyebrow}</span>
          <h2 id="closing-title">
            {copy.closing.heading[0]}
            <br />
            <em>{copy.closing.heading[1]}</em>
          </h2>
          <p id="closing-note">{birthday.closing}</p>
          <motion.button
            className="button button--primary closing-card__button"
            type="button"
            onClick={blowCandle}
            whileHover={shouldReduceMotion ? undefined : { y: -4, scale: 1.035 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
            transition={{ type: "spring", stiffness: 320, damping: 16 }}
          >
            {copy.closing.button}
            <motion.span
              aria-hidden="true"
              animate={shouldReduceMotion ? undefined : { rotate: [0, 18, -12, 0], scale: [1, 1.2, 1] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            >✧</motion.span>
          </motion.button>
          <AnimatePresence>
            {surpriseShown && (
              <motion.p
                className="closing-card__surprise"
                role="status"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ type: "spring", stiffness: 110, damping: 14 }}
              >{copy.closing.candleNote}</motion.p>
            )}
          </AnimatePresence>
          <div className="closing-card__signature">
            <span>{copy.closing.signatureLead}</span>
            <strong>{copy.closing.signature}</strong>
          </div>
        </Reveal>
      </section>

      <footer className="site-footer">
        <span>{copy.footer.note}</span>
        <span>{copy.footer.date}</span>
        <a href="#top">{copy.footer.backToTop}</a>
      </footer>
    </>
  );
}
