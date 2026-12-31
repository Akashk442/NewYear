import { useState } from "react";

export default function Photo({ src, note, delay, anim, onOpen, still = false }) {
  const [missing, setMissing] = useState(false);
  return (
    <figure
      className={`pola${still ? " still" : ` anim-${anim}`}`}
      style={{ margin: 0, animationDelay: still ? undefined : `${delay}s, ${delay + 0.9}s` }}
      onClick={() => !missing && onOpen({ src, note })}
    >
      {missing ? <div className="ph">📷</div> :
        <img src={src} alt={note} onError={() => setMissing(true)} />}
      <figcaption>{note}</figcaption>
    </figure>
  );
}
