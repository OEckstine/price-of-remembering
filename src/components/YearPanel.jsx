import { chapterAt } from "../config.js";
import { fmt } from "../lib/data.js";
import CostSparkline from "./CostSparkline.jsx";

export default function YearPanel({ row, rows }) {
  const chapter = chapterAt(row.year);
  const stats = [
    ["A photo of you", fmt.dims(row)],
    ["File size", fmt.size(row.photo_size_mb)],
    ["Cost to keep one", fmt.cost(row.cost_per_photo), "accent"],
    ["$1 keeps", `${fmt.int(row.photos_per_dollar)} photos`],
  ];

  return (
    <section className="panel story-panel" aria-live="polite">
      <div className="year">{row.year}</div>

      {chapter ? (
        <div className="chapter">
          <h2>{chapter.title}</h2>
          <p>{chapter.body}</p>
          {chapter.reporting && (
            <p className="reporting">
              <span className="label">To report</span> {chapter.reporting}
            </p>
          )}
          {chapter.sources?.length > 0 && (
            <ul className="sources">
              <li className="label">Sources</li>
              {chapter.sources.map((src) => (
                <li key={src.url}>
                  <a href={src.url} target="_blank" rel="noreferrer">
                    {src.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : (
        <p className="between">Between chapters. Use Next to continue the story.</p>
      )}

      <dl className="stats">
        {stats.map(([label, value, tone]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd className={tone}>{value}</dd>
          </div>
        ))}
      </dl>

      <CostSparkline rows={rows} year={row.year} />
    </section>
  );
}
