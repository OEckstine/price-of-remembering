export default function OverviewPanel({ birthYear, onBirthYear, firstYear, lastYear, count }) {
  return (
    <section className="panel">
      <h1 className="title">{count} photos of you.</h1>
      <p className="lede">
        One for every year since {firstYear}: sharper almost every time, and cheaper to keep almost every year.
      </p>
      <p className="note">
        Photo size: that year's camera resolution (log scale).
        <br />
        Gap between photos: the cost to keep one (log scale).
        <br />
        Click any photo to go back to that year.
      </p>

      <label className="birth">
        <span className="label">Your birth year</span>
        <input
          type="number"
          min={firstYear}
          max={lastYear}
          value={birthYear}
          onChange={(e) => onBirthYear(Math.min(lastYear, Math.max(firstYear, +e.target.value || firstYear)))}
        />
      </label>
      <p className="note">Photos from before you were born fade out.</p>
    </section>
  );
}
