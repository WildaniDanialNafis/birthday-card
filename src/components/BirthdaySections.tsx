"use client";

import { useRef, useState } from "react";
import { birthday } from "@/data/birthday";
import { Reveal } from "@/components/Reveal";
import { celebrate } from "@/components/celebrate";

const copy = birthday.copy;

export function MusicSection() {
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
      <div className="music-section__player">
        <iframe
          title={copy.music.playerTitle}
          src={embedUrl.toString()}
          loading="eager"
          allow="autoplay; accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    </section>
  );
}

export function BirthdaySections() {
  const [surpriseShown, setSurpriseShown] = useState(false);
  const celebrated = useRef(false);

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
          <article className="letter" aria-label={copy.message.eyebrow}>
            <div className="letter__topline">
              <span>{copy.message.date}</span>
              <span>{copy.message.recipient}</span>
            </div>
            <span className="letter__salutation">{copy.message.salutation}</span>
            {birthday.message.map((paragraph, index) => (
              <p className="letter__message" key={`${index}-${paragraph.slice(0, 12)}`}>
                {paragraph}
              </p>
            ))}
            <div className="letter__signature">
              <span>{copy.message.signatureLead}</span>
              <strong>{copy.message.signature}</strong>
            </div>
          </article>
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
              <figure className={`gallery-item gallery-item--${index + 1}`} key={photo.src}>
                {/* The recovered Yusfi deployment contains no published gallery items. */}
                <div className="gallery-item__image-wrap">
                  <img className="gallery-item__image" src={photo.src} alt={photo.alt} />
                </div>
                {photo.caption && <figcaption className="gallery-item__caption">{photo.caption}</figcaption>}
              </figure>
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
          <div className="closing-card__ornament" aria-hidden="true">✦</div>
          <span className="eyebrow">{copy.closing.eyebrow}</span>
          <h2 id="closing-title">
            {copy.closing.heading[0]}
            <br />
            <em>{copy.closing.heading[1]}</em>
          </h2>
          <p id="closing-note">{birthday.closing}</p>
          <button className="button button--primary closing-card__button" type="button" onClick={blowCandle}>
            {copy.closing.button} <span aria-hidden="true">✧</span>
          </button>
          {surpriseShown && (
            <p className="closing-card__surprise" role="status">{copy.closing.candleNote}</p>
          )}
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
