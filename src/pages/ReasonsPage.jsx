import { REASONS } from "../data/content.js";

export default function ReasonsPage() {
  return (
    <div className="page reasons-page">
      <p className="page-kicker">A few true things</p>
      <h2>Why you're special</h2>
      <p className="page-note">Not a list to rush through. Just things that stay with me.</p>
      <div className="reason-grid">
        {REASONS.map((reason, i) => (
          <article className={`reason-card tone-${reason.tone}`} key={reason.title} style={{ animationDelay: `${i * 0.1}s` }}>
            <span className="reason-orb" aria-hidden="true">{reason.icon}</span>
            <div>
              <h3>{reason.title}</h3>
              <p>{reason.text}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
