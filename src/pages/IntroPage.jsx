import Gift from "../components/Gift.jsx";
import { HER } from "../data/content.js";

export default function IntroPage({ opening, onOpen }) {
  return (
    <div className="hello">
      <h1>Hey {HER}</h1>
      <p className="lead">Someone made a little universe for you.</p>
      <Gift opening={opening} onOpen={onOpen} />
      <button disabled={opening} onClick={onOpen}>Open your surprise</button>
    </div>
  );
}
