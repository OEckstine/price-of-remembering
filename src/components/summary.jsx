import { useState } from "react";
import * as d3 from "d3";
import { fmt } from "../lib/data.js";
import ChartCard, { CHART } from "./Chartcard.jsx";

export default function Summary({ rows, birthYear, onBack, onRestart }) {
  const [hoverYear, setHoverYear] = useState(2023);

  const then = rows.find((r) => r.year === birthYear) ?? rows[0];
  const now = rows[rows.length - 1];
  const hover = rows.find((r) => r.year === hoverYear) ?? now;

  const times = (a, b) => `${fmt.int(a / b)}×`;
  const gb = (v) =>
    v < 1 ? `${Math.round(v * 1024)} MB` : `${v.toFixed(1)} GB`;

  const { left, right, top, bottom } = CHART;
  const slot = (right - left) / rows.length;
  const x = (year) => left + (year - rows[0].year + 0.5) * slot;

  const yCost = d3.scaleLog().domain([2.5e-5, 0.12]).range([bottom, top]);
  const yMp = d3.scaleLinear().domain([0, 14]).range([bottom, top]);
  const yPpd = d3.scaleLinear().domain([0, 30000]).range([bottom, top]);

  const kpis = [
    {
      label: "Cost to keep one photo",
      now: fmt.cost(now.cost_per_photo),
      then: `was ${fmt.cost(then.cost_per_photo)} in ${then.year}`,
      change: `${times(then.cost_per_photo, now.cost_per_photo)} cheaper`,
    },
    {
      label: "Photos $1 keeps",
      now: fmt.int(now.photos_per_dollar),
      then: `was ${fmt.int(then.photos_per_dollar)} in ${then.year}`,
      change: `${times(now.photos_per_dollar, then.photos_per_dollar)} more`,
    },
    {
      label: "Detail in one photo",
      now: `${now.megapixels.toFixed(1)} MP`,
      then: `was ${then.megapixels.toFixed(2)} MP in ${then.year}`,
      change: `${times(now.megapixels, then.megapixels)} sharper`,
    },
    {
      label: "Childhood archive",
      now: gb(now.archive_gb),
      then: `was ${gb(then.archive_gb)} in ${then.year}`,
      change: `$${then.childhood_cost.toFixed(2)} → $${now.childhood_cost.toFixed(2)} to keep`,
    },
  ];

  const shared = { rows, x, slot, hoverYear, onHover: setHoverYear };

  return (
    <section className="summary">
      <header className="summary-head">
        <span>The Price of Remembering</span>
        <span className="muted">07 / Summary</span>
        <span className="muted">
          {then.year} → {now.year}
        </span>
      </header>

      <div className="summary-title-row">
        <h1 className="summary-title">
          What {now.year - then.year + 1} years of remembering cost
        </h1>
        <p className="note">
          Photos got {times(now.megapixels, then.megapixels)} sharper and{" "}
          {times(then.cost_per_photo, now.cost_per_photo)} cheaper to keep.
          Hover any year in a chart to compare.
        </p>
      </div>

      <div className="kpis">
        {kpis.map((k) => (
          <div className="kpi" key={k.label}>
            <span className="label">{k.label}</span>
            <span className="kpi-now">{k.now}</span>
            <span className="kpi-then">{k.then}</span>
            <span className="kpi-chip">{k.change}</span>
          </div>
        ))}
      </div>

      <div className="charts">
        <ChartCard
          {...shared}
          title="Cost to keep one photo"
          sub="Log scale, US dollars per photo"
          ariaLabel={`Cost to keep one photo fell from ${fmt.cost(rows[0].cost_per_photo)} to ${fmt.cost(now.cost_per_photo)}`}
          kind="line"
          y={yCost}
          value={(r) => r.cost_per_photo}
          format={fmt.cost}
          grid={[
            { v: 0.1, label: "10¢" },
            { v: 0.01, label: "1¢" },
            { v: 0.001, label: "0.1¢" },
            { v: 0.0001, label: "0.01¢" },
          ]}
        />
        <ChartCard
          {...shared}
          title="Resolution of a photo"
          sub="Megapixels, typical camera of the year"
          ariaLabel={`Resolution rose from ${rows[0].megapixels} to ${now.megapixels} megapixels`}
          kind="step"
          y={yMp}
          value={(r) => r.megapixels}
          format={(v) => `${v.toFixed(2)} MP`}
          grid={[0, 4, 8, 12].map((v) => ({ v, label: `${v} MP` }))}
        />
        <ChartCard
          {...shared}
          title="Photos $1 can keep"
          sub="Number of photos"
          ariaLabel={`Photos one dollar can keep rose from ${fmt.int(rows[0].photos_per_dollar)} to ${fmt.int(now.photos_per_dollar)}`}
          kind="bars"
          y={yPpd}
          value={(r) => r.photos_per_dollar}
          format={fmt.int}
          grid={[0, 10000, 20000, 30000].map((v) => ({
            v,
            label: v ? `${v / 1000}k` : "0",
          }))}
        />
      </div>

      <div className="inspector" aria-live="polite">
        <div className="inspector-year">{hover.year}</div>
        {[
          ["Age", Math.max(0, hover.year - birthYear)],
          ["A photo of you", fmt.dims(hover)],
          ["Cost to keep one", fmt.cost(hover.cost_per_photo)],
          ["$1 keeps", `${fmt.int(hover.photos_per_dollar)} photos`],
          [
            "Childhood archive",
            `${gb(hover.archive_gb)} · $${hover.childhood_cost.toFixed(2)}`,
          ],
        ].map(([label, value]) => (
          <div key={label}>
            <span className="label">{label}</span>
            <span className="inspector-value">{value}</span>
          </div>
        ))}
      </div>

      <nav className="summary-nav">
        <button type="button" className="btn" onClick={onBack}>
          ← Back to {now.year}
        </button>
        <button type="button" className="btn btn-dark" onClick={onRestart}>
          Start over
        </button>
      </nav>
    </section>
  );
}
