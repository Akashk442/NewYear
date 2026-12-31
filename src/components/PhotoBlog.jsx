export default function PhotoBlog({ photos, onOpen }) {
  return (
    <div className="her-blog">
      {photos.map((photo, index) => (
        <button
          key={photo.src}
          type="button"
          className="her-post"
          onClick={() => onOpen(photo)}
          aria-label={`Open story: ${photo.note}`}
        >
          <img src={photo.src} alt={photo.note} />
          <span className="her-post-copy">
            <span className="her-post-step">
              {String(index + 1).padStart(2, "0")} · {photo.step}
            </span>
            <span className="her-post-title">{photo.note}</span>
            <span className="her-post-open">Open this moment</span>
          </span>
        </button>
      ))}
    </div>
  );
}
