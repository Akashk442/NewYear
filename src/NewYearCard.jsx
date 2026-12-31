import { useCallback, useEffect, useRef, useState } from "react";
import Background from "./components/Background.jsx";
import Confetti from "./components/Confetti.jsx";
import Fireworks from "./components/Fireworks.jsx";
import ShootingStars from "./components/ShootingStars.jsx";
import ShowControls from "./components/ShowControls.jsx";
import SparkleTrail from "./components/SparkleTrail.jsx";
import Starfield from "./components/Starfield.jsx";
import { HER_PHOTOS, TABS, US_PHOTOS } from "./data/content.js";
import { themeFor } from "./data/theme.js";
import IntroPage from "./pages/IntroPage.jsx";
import Show from "./pages/Show.jsx";
import "./styles/card.css";
import "./styles/show.css";

function photosFor(step) {
  if (step === 3) return HER_PHOTOS;
  if (step === 4) return US_PHOTOS;
  return null;
}

export default function NewYearCard() {
  const [opened, setOpened] = useState(false);
  const [step, setStep] = useState(0);
  const [next, setNext] = useState(null);
  const [opening, setOpening] = useState(false);
  const [boom, setBoom] = useState(0);
  const [confetti, setConfetti] = useState(false);
  const [paused, setPaused] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [finaleHeart, setFinaleHeart] = useState(false);
  const theme = themeFor(opened, step);
  const last = TABS.length - 1;
  const stepRef = useRef(0);
  const nextRef = useRef(null);
  const photoRef = useRef(0);
  const heartRef = useRef(false);

  useEffect(() => { stepRef.current = step; }, [step]);
  useEffect(() => { nextRef.current = next; }, [next]);
  useEffect(() => { photoRef.current = photoIndex; }, [photoIndex]);
  useEffect(() => { heartRef.current = finaleHeart; }, [finaleHeart]);

  const goTo = useCallback((upcoming, photo = 0, heart = false) => {
    nextRef.current = upcoming;
    setStep(upcoming);
    setNext(upcoming);
    setPhotoIndex(photo);
    setFinaleHeart(heart);
    setBoom((n) => n + 1);
    if (upcoming === last) setConfetti(true);
  }, [last]);

  const advance = useCallback(() => {
    if (nextRef.current !== null) return;
    const current = stepRef.current;
    const photos = photosFor(current);
    if (photos && photoRef.current < photos.length - 1) {
      setPhotoIndex((n) => n + 1);
      return;
    }
    if (current === last) {
      if (!heartRef.current) setFinaleHeart(true);
      return;
    }
    goTo(current + 1);
  }, [goTo, last]);

  const retreat = useCallback(() => {
    if (nextRef.current !== null) return;
    const current = stepRef.current;
    if (current === last && heartRef.current) {
      setFinaleHeart(false);
      return;
    }
    if (photosFor(current) && photoRef.current > 0) {
      setPhotoIndex((n) => n - 1);
      return;
    }
    if (current <= 0) return;
    const previous = current - 1;
    const prevPhotos = photosFor(previous);
    goTo(previous, prevPhotos ? prevPhotos.length - 1 : 0, false);
  }, [goTo, last]);

  const revealHeart = useCallback(() => {
    setFinaleHeart(true);
  }, []);

  useEffect(() => {
    if (next === null) return undefined;
    const done = setTimeout(() => {
      nextRef.current = null;
      setNext(null);
    }, 700);
    return () => clearTimeout(done);
  }, [next]);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.querySelector(".ny")?.scrollTo(0, 0);
  }, [step, opened, photoIndex, finaleHeart]);

  useEffect(() => {
    if (!opening) return undefined;
    const t = setTimeout(() => {
      setOpened(true);
      setBoom((n) => n + 1);
      setConfetti(true);
    }, 2100);
    return () => clearTimeout(t);
  }, [opening]);

  useEffect(() => {
    if (!confetti) return undefined;
    const t = setTimeout(() => setConfetti(false), 4200);
    return () => clearTimeout(t);
  }, [confetti]);

  const photos = photosFor(step);
  const canBack = step > 0 || photoIndex > 0 || finaleHeart;
  const canNext = !(step === last && finaleHeart);

  return (
    <div className={`ny${opened ? " show-mode" : ""}${opened && step === last ? " finale" : ""}`} style={{ background: theme.bg }}>
      <Starfield />
      <Fireworks boom={boom} quiet={opened} />
      <SparkleTrail />
      <ShootingStars />
      {!opened && <Background />}

      {confetti && <Confetti />}

      <div className="wrap show-wrap">
        {!opened ? (
          <IntroPage opening={opening} onOpen={() => setOpening(true)} />
        ) : (
          <div className="show" key={`${TABS[step]}-${photoIndex}-${finaleHeart ? "heart" : "text"}`}>
            <Show
              scene={step}
              paused={paused}
              photoIndex={photos ? Math.min(photoIndex, photos.length - 1) : 0}
              finaleHeart={finaleHeart}
              onDone={advance}
              onHeart={revealHeart}
            />
          </div>
        )}
      </div>

      {opened && (
        <ShowControls
          paused={paused}
          canBack={canBack}
          canNext={canNext}
          onBack={retreat}
          onTogglePause={() => setPaused((value) => !value)}
          onNext={advance}
        />
      )}
    </div>
  );
}
