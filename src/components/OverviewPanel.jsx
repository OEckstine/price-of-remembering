import PhotoDrop from "./PhotoDrop.jsx";

export default function OverviewPanel({
  birthYear,
  onBirthYear,
  firstYear,
  lastYear,
  photoName,
  onPhoto,
}) {
  return (
    <section className="panel">
      <h1 className="title">Say cheese.</h1>
      <p className="lede">
        One photo of you for every year since {firstYear}. What did it look
        like, and what did it cost to keep?
      </p>
      <p className="note">
        Photo size: that year's camera resolution (log scale).
        <br />
        Gap between photos: the cost to keep one (log scale).
      </p>

      <label className="birth">
        <span className="label">Birth year</span>
        <input
          type="number"
          min={firstYear}
          max={lastYear}
          value={birthYear}
          onChange={(e) =>
            onBirthYear(
              Math.min(
                lastYear,
                Math.max(firstYear, +e.target.value || firstYear),
              ),
            )
          }
        />
      </label>

      <PhotoDrop variant="large" photoName={photoName} onPhoto={onPhoto} />
    </section>
  );
}
