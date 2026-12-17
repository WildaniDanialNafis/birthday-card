"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { birthday } from "@/data/birthday";

const copy = birthday.copy;

type BirthdaySectionsProps = {
  opened: boolean;
};

export function BirthdaySections({ opened }: BirthdaySectionsProps) {
  const [candleBlown, setCandleBlown] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const embedUrl = new URL(birthday.music.youtubeEmbed);
  embedUrl.searchParams.set("playsinline", "1");
  embedUrl.searchParams.set("autoplay", "1");
  embedUrl.searchParams.set("mute", "1");
  embedUrl.searchParams.set("controls", "1");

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
            <span className="music-note__status" role="status">
              {opened ? "Diputar otomatis · suara dapat diaktifkan di pemutar" : "Musik dimulai saat surat dibuka"}
            </span>
          </div>
          <div className="music-note__actions">
            <a href={birthday.music.youtubeUrl} target="_blank" rel="noopener noreferrer">
              Buka di YouTube <span aria-hidden="true">↗</span>
            </a>
            <a href={birthday.music.spotifyUrl} target="_blank" rel="noopener noreferrer">
              Spotify <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        {opened && (
          <div className="music-player" aria-label="Pemutar musik YouTube">
            <iframe
              title={copy.music.playerTitle}
              src={embedUrl.toString()}
              allow="autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        )}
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
