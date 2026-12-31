export default function ShowControls({
  paused,
  canBack,
  canNext,
  onBack,
  onTogglePause,
  onNext,
}) {
  return (
    <div className="show-controls" role="group" aria-label="Show controls">
      <button
        type="button"
        className="show-ctrl"
        onClick={onBack}
        disabled={!canBack}
        aria-label="Back"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M14.5 5.5 8 12l6.5 6.5" />
        </svg>
      </button>
      <button
        type="button"
        className="show-ctrl play"
        onClick={onTogglePause}
        aria-label={paused ? "Play" : "Pause"}
      >
        {paused ? (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8 6.5v11l9-5.5-9-5.5Z" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8 6.5h2.6v11H8zm5.4 0H16v11h-2.6z" />
          </svg>
        )}
      </button>
      <button
        type="button"
        className="show-ctrl"
        onClick={onNext}
        disabled={!canNext}
        aria-label="Next"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9.5 5.5 16 12l-6.5 6.5" />
        </svg>
      </button>
    </div>
  );
}
