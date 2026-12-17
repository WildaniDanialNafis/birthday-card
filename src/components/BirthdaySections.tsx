"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { birthday } from "@/data/birthday";

const copy = birthday.copy;

export function BirthdaySections() {
  const [musicOpen, setMusicOpen] = useState(false);
  const [candleBlown, setCandleBlown] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const embedUrl = new URL(birthday.music.youtubeEmbed);
  embedUrl.searchParams.set("playsinline", "1");
  embedUrl.searchParams.delete("autoplay");

  return (
    <>
      <section className="letter-section" id="surat" aria-labelledby="letter-title">
        <div className="section-index">
          <span>02</span>
          <span className="section-index__line" />
          <span>{copy.message.eyebrow}</span>
        </div>

        <div className="letter-section__layout">
          <div className="letter-section__heading">
            <p className="eyebrow">DARI NAFIS, UNTUK MAS</p>
            <h2 id="letter-title">
              {copy.message.heading[0]}
              <br />
              <em>{copy.message.heading[1]}</em>
            </h2>
            <p className="letter-section__aside">{copy.message.date}</p>
          </div>

          <motion.article
            className="letter"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            aria-label={copy.message.eyebrow}
          >
            <div className="letter__topline">
              <span>{copy.message.recipient}</span>
              <span>{copy.message.date}</span>
            </div>

            <p className="letter__salutation">{copy.message.salutation}</p>

            <div className="letter__body">
              {birthday.message.map((paragraph, index) => (
                <p key={`${index}-${paragraph.slice(0, 12)}`}>{paragraph}</p>
              ))}
            </div>

            <div className="letter__signature">
              <span>{copy.message.signatureLead}</span>
              <strong>{copy.message.signature}</strong>
            </div>

            <div className="letter__seal" aria-hidden="true">N.</div>
          </motion.article>
        </div>

        <div className="music-note">
          <div className="music-note__copy">
            <span className="eyebrow">{copy.music.eyebrow}</span>
            <p className="music-note__title">{birthday.music.title}</p>
            <span className="music-note__artist">{birthday.music.artist}</span>
          </div>
          <div className="music-note__actions">
            <button
              className="text-link"
              type="button"
              aria-expanded={musicOpen}
              aria-controls="music-player"
              onClick={() => setMusicOpen((current) => !current)}
            >
              {musicOpen ? "Tutup pemutar" : "Dengarkan lagu"}
              <span aria-hidden="true">{musicOpen ? "−" : "↗"}</span>
            </button>
            <a href={birthday.music.youtubeUrl} target="_blank" rel="noopener noreferrer">
              YouTube
            </a>
            <a href={birthday.music.spotifyUrl} target="_blank" rel="noopener noreferrer">
              Spotify
            </a>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {musicOpen && (
            <motion.div
              id="music-player"
              className="music-player"
              initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.35 }}
            >
              <iframe
                title={copy.music.playerTitle}
                src={embedUrl.toString()}
                loading="lazy"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <section className="wishes-section" aria-labelledby="wishes-title">
        <div className="section-index">
          <span>03</span>
          <span className="section-index__line" />
          <span>{copy.wishes.eyebrow}</span>
        </div>

        <div className="wishes-section__layout">
          <div className="wishes-section__heading">
            <p className="eyebrow">YANG SAYA DOAKAN</p>
            <h2 id="wishes-title">
              {copy.wishes.heading[0]}
              <br />
              <em>{copy.wishes.heading[1]}</em>
            </h2>
          </div>

          <ol className="wish-list">
            {birthday.wishes.map((wish, index) => (
              <motion.li
                className="wish"
                key={wish.title}
                initial={shouldReduceMotion ? false : { opacity: 0, x: 16 }}
                whileInView={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.55, delay: index * 0.07 }}
              >
                <span className="wish__number">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{wish.title}</h3>
                  <p>{wish.text}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      <section className="closing-section" id="penutup" aria-labelledby="closing-title">
        <div className="closing-section__rule" />
        <div className="closing-section__content">
          <p className="eyebrow">{copy.closing.eyebrow}</p>
          <h2 id="closing-title">
            {copy.closing.heading[0]}
            <br />
            <em>{copy.closing.heading[1]}</em>
          </h2>
          <p className="closing-section__message">{birthday.closing}</p>

          <div className={`candle-scene${candleBlown ? " candle-scene--blown" : ""}`} aria-hidden="true">
            <span className="candle-scene__flame" />
            <span className="candle-scene__wick" />
            <span className="candle-scene__body" />
            <span className="candle-scene__base" />
          </div>

          <motion.button
            className="candle-button"
            type="button"
            onClick={() => setCandleBlown(true)}
            disabled={candleBlown}
            whileHover={shouldReduceMotion || candleBlown ? undefined : { y: -2 }}
            whileTap={shouldReduceMotion || candleBlown ? undefined : { scale: 0.98 }}
          >
            {candleBlown ? "Lilin sudah ditiup" : copy.closing.button}
            <span aria-hidden="true">{candleBlown ? "✓" : "↗"}</span>
          </motion.button>

          {candleBlown && (
            <motion.p
              className="candle-note"
              role="status"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.45 }}
            >
              {copy.closing.candleNote}
            </motion.p>
          )}

          <div className="closing-signature">
            <span>{copy.closing.signatureLead}</span>
            <strong>{copy.closing.signature}</strong>
          </div>
        </div>
      </section>
    </>
  );
}
