import { useEffect, useRef, useState } from "react";
import {
  FINAL_NOTE,
  FINALE_PHOTO,
  HER,
  HER_PHOTOS,
  ME,
  REASONS,
  SHOW,
  US_PHOTOS,
  WISHES,
  YEAR,
} from "../data/content.js";

function useHold(ms, onDone, active = true) {
  const remain = useRef(ms);
  const started = useRef(0);

  useEffect(() => {
    remain.current = ms;
  }, [ms]);

  useEffect(() => {
    if (!active) return undefined;
    started.current = Date.now();
    const t = setTimeout(onDone, remain.current);
    return () => {
      clearTimeout(t);
      remain.current = Math.max(120, remain.current - (Date.now() - started.current));
    };
  }, [active, ms, onDone]);
}

function ShowPhoto({ src, note, pos }) {
  const [missing, setMissing] = useState(false);
  if (missing) return <div className="show-ph">A kept moment</div>;
  return <img src={src} alt={note} style={pos ? { objectPosition: pos } : undefined} onError={() => setMissing(true)} />;
}

function Lantern({ small = false }) {
  return (
    <div className={`show-lantern${small ? " small" : ""}`} aria-hidden="true">
      <i className="show-lantern-loop" />
      <i className="show-lantern-cap" />
      <span className="show-lantern-body"><i /></span>
      <i className="show-lantern-base" />
    </div>
  );
}

function HelloScene({ paused, onDone }) {
  useHold(6400, onDone, !paused);
  return (
    <div className="show-scene">
      <p className="show-kicker">{SHOW.helloKicker}</p>
      <h1>Happy New Year,</h1>
      <p className="show-name">{HER}</p>
      <p className="show-line delay-1">{SHOW.helloLine}</p>
    </div>
  );
}

function SurpriseScene({ paused, onDone }) {
  useHold(5200, onDone, !paused);
  return (
    <div className="show-scene">
      <p className="show-kicker">{SHOW.surpriseKicker}</p>
      <Lantern />
      <p className="show-line delay-1">{SHOW.surpriseNote}</p>
    </div>
  );
}

function NoteScene({ paused, onDone }) {
  useHold(16800, onDone, !paused);
  return (
    <div className="show-scene show-note">
      <Lantern small />
      <h2>{SHOW.noteKicker}</h2>
      <div className="show-letter">
        {SHOW.noteLines.map((line, i) => (
          <p
            key={line.text}
            className={line.close ? "close" : undefined}
            style={{ animationDelay: `${0.28 + i * 1.15}s` }}
          >
            {line.text}
            {line.em && <em>{line.em}</em>}
          </p>
        ))}
        <p className="show-sign" style={{ animationDelay: "6.1s" }}>{SHOW.noteSign}</p>
      </div>
    </div>
  );
}

function MemoryScene({ photos, index, kicker, title, hold, paused, showQuote, onDone }) {
  const photo = photos[index];

  useHold(hold, onDone, !paused);

  return (
    <div className="show-scene">
      <p className="show-kicker">{kicker}</p>
      <h2>{title}</h2>
      <figure className={`show-pola${photo.wide ? " wide" : ""}`} key={photo.src}>
        <ShowPhoto src={photo.src} note={photo.note} pos={photo.pos} />
        <figcaption>{photo.note}</figcaption>
      </figure>
      {showQuote && photo.quote && <p className="show-quote">{photo.quote}</p>}
    </div>
  );
}

function AppreciateScene({ paused, onDone }) {
  useHold(7800, onDone, !paused);
  return (
    <div className="show-scene">
      <p className="show-kicker">{SHOW.appreciateKicker}</p>
      <h2>{SHOW.appreciateTitle}</h2>
      <div className="show-reasons">
        {REASONS.map((reason, i) => (
          <article key={reason.title} style={{ animationDelay: `${0.25 + i * 0.7}s` }}>
            <h3>{reason.title}</h3>
            <p>{reason.text}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

function WishScene({ paused, onDone }) {
  useHold(9000, onDone, !paused);
  return (
    <div className="show-scene">
      <p className="show-kicker">{SHOW.wishKicker}</p>
      <h2>{SHOW.wishTitle}</h2>
      <div className="show-wishes">
        {WISHES.map((wish, i) => (
          <p key={wish} style={{ animationDelay: `${0.3 + i * 1.1}s` }}>{wish}</p>
        ))}
      </div>
    </div>
  );
}

function HeartFinale() {
  return (
    <div className="show-scene show-finale show-heart-end">
      <svg className="heart-clip" aria-hidden="true">
        <defs>
          <clipPath id="heartClip" clipPathUnits="objectBoundingBox">
            <path d="M0.5,0.92 C0.18,0.72 0.02,0.52 0.08,0.32 C0.14,0.14 0.34,0.12 0.5,0.30 C0.66,0.12 0.86,0.14 0.92,0.32 C0.98,0.52 0.82,0.72 0.5,0.92 Z" />
          </clipPath>
        </defs>
      </svg>
      <div className="heart-stage">
        <i className="heart-spark s1" />
        <i className="heart-spark s2" />
        <i className="heart-spark s3" />
        <i className="heart-spark s4" />
        <div className="heart-cover">
          <img src={FINALE_PHOTO.src} alt={FINALE_PHOTO.note} />
          <span className="heart-veil" />
        </div>
        <svg className="heart-outline" viewBox="0 0 100 100" aria-hidden="true">
          <path d="M50,90 C20,70 4,50 10,32 C16,14 34,12 50,30 C66,12 84,14 90,32 C96,50 80,70 50,90 Z" />
        </svg>
      </div>
      <p className="show-kicker">{SHOW.finaleHeart}</p>
      <h1>Happy New Year,</h1>
      <p className="show-name">{HER}</p>
      <p className="show-line">Walking into {YEAR} with you is the best part.</p>
      <p className="show-note-final">{FINAL_NOTE}</p>
      <p className="show-sign">With warmth, {ME}</p>
    </div>
  );
}

function FinaleScene({ paused, heart, onHeart }) {
  useHold(5400, onHeart, !paused && !heart);

  if (heart) return <HeartFinale />;

  return (
    <div className="show-scene show-finale">
      <p className="show-line">{SHOW.finaleLead}</p>
      <p className="show-line delay-1">{SHOW.finaleClose}</p>
      <h1 className="delay-2">Happy New Year,</h1>
      <p className="show-name delay-2">{HER}</p>
      <p className="show-line delay-2">Walking into {YEAR} with you is the best part.</p>
      <p className="show-note-final delay-3">{FINAL_NOTE}</p>
      <p className="show-sign delay-3">With warmth, {ME}</p>
    </div>
  );
}

export default function Show({ scene, paused, photoIndex, finaleHeart, onDone, onHeart }) {
  if (scene === 0) return <HelloScene paused={paused} onDone={onDone} />;
  if (scene === 1) return <SurpriseScene paused={paused} onDone={onDone} />;
  if (scene === 2) return <NoteScene paused={paused} onDone={onDone} />;
  if (scene === 3) {
    return (
      <MemoryScene
        photos={HER_PHOTOS}
        index={photoIndex}
        kicker={SHOW.beautyKicker}
        title={SHOW.beautyTitle}
        hold={2500}
        paused={paused}
        showQuote
        onDone={onDone}
      />
    );
  }
  if (scene === 4) {
    return (
      <MemoryScene
        photos={US_PHOTOS}
        index={photoIndex}
        kicker={SHOW.yearKicker}
        title={SHOW.yearTitle}
        hold={2600}
        paused={paused}
        onDone={onDone}
      />
    );
  }
  if (scene === 5) return <AppreciateScene paused={paused} onDone={onDone} />;
  if (scene === 6) return <WishScene paused={paused} onDone={onDone} />;
  return <FinaleScene paused={paused} heart={finaleHeart} onHeart={onHeart} />;
}
