export default function Controls({ mode, year, isLastChapter, next, prev, onYear, firstYear, lastYear }) {
  const nextLabel =
    mode === "story" ? (isLastChapter ? "Your photos →" : "Next chapter →") : mode === "overview" ? "In numbers →" : null;
  const atStart = mode === "story" && year === firstYear;

  return (
    <nav className="controls" aria-label="Story controls">
      <button type="button" className="btn" onClick={prev} disabled={atStart} aria-label="Previous">
        ← Prev
      </button>
      {nextLabel && (
        <button type="button" className="btn btn-dark" onClick={next}>
          {nextLabel}
        </button>
      )}
      <label className="slider">
        <span>{firstYear}</span>
        <input
          type="range"
          min={firstYear}
          max={lastYear}
          step={1}
          value={year}
          onChange={(e) => onYear(+e.target.value)}
          aria-label="Year"
        />
        <span>{lastYear}</span>
      </label>
    </nav>
  );
}
