import * as d3 from "d3";
import { CHAPTERS } from "../config.js";
import { fmt } from "../lib/data.js";


export default function CostSparkline({ rows, year }) {
  const W = 360;
  const H = 76;
  const p = 6;
  const x = d3.scaleLinear().domain(d3.extent(rows, (d) => d.year)).range([p, W - p]);
  const y = d3.scaleLog().domain(d3.extent(rows, (d) => d.cost_per_photo)).range([H - p - 8, p]);
  const line = d3
    .line()
    .x((d) => x(d.year))
    .y((d) => y(d.cost_per_photo));
  const past = rows.filter((d) => d.year <= year);
  const cur = past.at(-1) ?? rows[0];
  const first = rows[0];
  const last = rows.at(-1);

  return (
    <figure className="spark">
      <figcaption className="label">Cost to keep one photo · log scale</figcaption>
      <svg
        width={W}
        height={H}
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`Cost to keep one photo: ${fmt.cost(cur.cost_per_photo)} in ${cur.year}`}
      >
        <path d={line(rows)} className="spark-ghost" />
        <path d={line(past)} className="spark-line" />
        {CHAPTERS.map((c) => (
          <line
            key={c.year}
            x1={x(c.year)}
            x2={x(c.year)}
            y1={H - 8}
            y2={H - 3}
            className={c.year <= year ? "spark-tick is-past" : "spark-tick"}
          />
        ))}
        <circle
          r={4.5}
          className="spark-dot"
          style={{ transform: `translate(${x(cur.year)}px, ${y(cur.cost_per_photo)}px)` }}
        />
      </svg>
      <div className="spark-axis">
        <span>{first.year}</span>
        <span>{last.year}</span>
      </div>
    </figure>
  );
}
