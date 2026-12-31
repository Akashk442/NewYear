import PhotoBlog from "../components/PhotoBlog.jsx";
import { HER_JOURNEY, HER_PHOTOS } from "../data/content.js";

export default function HerGalleryPage({ onOpen }) {
  return (
    <div className="page gallery-page">
      <p className="page-kicker">{HER_JOURNEY.kicker}</p>
      <h2>{HER_JOURNEY.title}</h2>
      <p className="page-note">{HER_JOURNEY.note}</p>
      <PhotoBlog photos={HER_PHOTOS} onOpen={onOpen} />
    </div>
  );
}
