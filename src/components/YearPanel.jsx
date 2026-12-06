import { EVENTS } from "../config.js";
import { fmt } from "../lib/data.js";

export default function YearPanel({ row, birthYear }) {
  const stats = [
    ["A photo of you", fmt.dims(row)],
    ["File size", fmt.size(row.photo_size_mb)],
    ["Cost to keep one", fmt.cost(row.cost_per_photo), "accent"],
    ["$1 holds", `${fmt.int(row.photos_per_dollar)} photos`],
  ];

  return (
    <section className="panel">
      <div>
        <div className="year">{row.year}</div>
        <div className="age">Age {Math.max(0, row.year - birthYear)}</div>
      </div>
      <dl className="stats">
        {stats.map(([label, value, tone]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd className={tone}>{value}</dd>
          </div>
        ))}
      </dl>
      <p className="event">{EVENTS[row.year] ? `■ ${EVENTS[row.year]}` : ""}</p>
    </section>
  );
}
