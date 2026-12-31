import { FINAL_NOTE, ME } from "../data/content.js";

export default function LastPage({ reply, onCelebrate }) {
  return (
    <div className="page last-page">
      <p className="page-kicker">Before the year turns</p>
      <h2>One last thing</h2>
      <div className="coffee" aria-hidden="true">
        <i className="steam" /><i className="steam" /><i className="steam" />
        ☕
      </div>
      <p>{FINAL_NOTE}</p>
      <div className="choices">
        <button onClick={() => onCelebrate("Yay! Text me and pick the day ☕")}>Yes, coffee</button>
        <button onClick={() => onCelebrate("Deal. Friendship and good memories it is 🤍")}>
          Let's just make memories
        </button>
      </div>
      <p className="reply" aria-live="polite">{reply}</p>
      <p className="sign">With warmth, {ME}</p>
    </div>
  );
}
