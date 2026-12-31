import Coverflow from "../components/Coverflow.jsx";
import { US_JOURNEY, US_PHOTOS } from "../data/content.js";

export default function UsGalleryPage({ onOpen }) {
  return (
    <div className="page gallery-page us-page">
      <p className="page-kicker">{US_JOURNEY.kicker}</p>
      <h2>{US_JOURNEY.title}</h2>
      <p className="page-note">{US_JOURNEY.note}</p>
      <Coverflow photos={US_PHOTOS} onOpen={onOpen} />
    </div>
  );
}
