import { useEffect, useState } from "react";

function pageCanScroll() {
  const root = document.documentElement;
  const card = document.querySelector(".ny");
  const windowScroll = root.scrollHeight > window.innerHeight + 12;
  const cardScroll = card ? card.scrollHeight > card.clientHeight + 12 : false;
  return windowScroll || cardScroll;
}

function scrolledDown() {
  const card = document.querySelector(".ny");
  return window.scrollY > 16 || (card ? card.scrollTop > 16 : false);
}

function ScrollHintForPage() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const measure = () => {
      setVisible(!scrolledDown() && pageCanScroll());
    };

    const start = window.setTimeout(measure, 450);
    const late = window.setTimeout(measure, 1200);
    window.addEventListener("resize", measure);

    const onScroll = () => {
      window.setTimeout(() => {
        if (scrolledDown()) setVisible(false);
      }, 40);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onScroll, { passive: true });
    const card = document.querySelector(".ny");
    card?.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.clearTimeout(start);
      window.clearTimeout(late);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onScroll);
      card?.removeEventListener("scroll", onScroll);
    };
  }, []);

  if (!visible) return null;

  const scrollDown = () => {
    const card = document.querySelector(".ny");
    const distance = Math.round(window.innerHeight * 0.72);
    if (card && card.scrollHeight > card.clientHeight + 12) {
      card.scrollBy({ top: distance, behavior: "smooth" });
    } else {
      window.scrollBy({ top: distance, behavior: "smooth" });
    }
    setVisible(false);
  };

  return (
    <button type="button" className="scroll-hint" onClick={scrollDown}>
      <span>Scroll down</span>
      <i aria-hidden="true">↓</i>
    </button>
  );
}

export default function ScrollHint({ pageKey }) {
  return <ScrollHintForPage key={pageKey} />;
}
