import PhotoDrop from "./PhotoDrop.jsx";

export default function Controls({
  step,
  total,
  go,
  firstYear,
  lastYear,
  photoName,
  onPhoto,
  onResetPhoto,
}) {
  return (
    <nav className="controls" aria-label="Walkthrough controls">
      <PhotoDrop variant="small" photoName={photoName} onPhoto={onPhoto} />
      {onResetPhoto && (
        <button type="button" className="link" onClick={onResetPhoto}>
          Use stand-in
        </button>
      )}
      <button type="button" className="btn" onClick={() => go(0)}>
        Overview
      </button>
      <button
        type="button"
        className="btn"
        onClick={() => go(step - 1)}
        aria-label="Previous year"
      >
        ← Prev
      </button>
      <button
        type="button"
        className="btn btn-dark"
        onClick={() => go(step + 1)}
        aria-label="Next year"
      >
        {step === 0 ? "Step in →" : step === total ? "Summary →" : "Next →"}
      </button>
      <label className="slider">
        <span>{firstYear}</span>
        <input
          type="range"
          min={0}
          max={total}
          step={1}
          value={step}
          onChange={(e) => go(+e.target.value)}
          aria-label="Walkthrough position"
        />
        <span>{lastYear}</span>
      </label>
    </nav>
  );
}
