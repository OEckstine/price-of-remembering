export const CHART = {
  width: 389,
  height: 262,
  left: 44,
  right: 385,
  top: 8,
  bottom: 236,
};

export default function ChartCard({
  title,
  sub,
  rows,
  x,
  slot,
  y,
  value,
  grid,
  kind,
  hoverYear,
  format,
  onHover,
  ariaLabel,
}) {
  const { left, right, top, bottom } = CHART;
  const hoverRow =
    rows.find((r) => r.year === hoverYear) ?? rows[rows.length - 1];
  const hx = x(hoverRow.year);
  const hy = y(value(hoverRow));
  const labelRight = hx > 300;

  let path = "";
  if (kind === "line") {
    path = rows
      .map((r, i) => `${i ? "L" : "M"}${x(r.year)} ${y(value(r))}`)
      .join(" ");
  }
  if (kind === "step") {
    rows.forEach((r, i) => {
      const yy = y(value(r));
      path += i === 0 ? `M${x(r.year)} ${yy}` : ` V${yy}`;
      path += ` H${i === rows.length - 1 ? right : x(rows[i + 1].year)}`;
    });
  }

  return (
    <figure className="chart-card">
      <figcaption>
        <span className="chart-title">{title}</span>
        <span className="chart-sub">{sub}</span>
      </figcaption>
      <svg
        width={CHART.width}
        height={CHART.height}
        viewBox={`0 0 ${CHART.width} ${CHART.height}`}
        role="img"
        aria-label={ariaLabel}
      >
        {grid.map((g) => (
          <g key={g.label}>
            <line
              x1={left}
              x2={right}
              y1={y(g.v)}
              y2={y(g.v)}
              className="chart-grid"
            />
            <text
              x={left - 6}
              y={y(g.v) + 3}
              textAnchor="end"
              className="chart-tick"
            >
              {g.label}
            </text>
          </g>
        ))}
        {[1990, 2000, 2010, 2020].map((yr) => (
          <text
            key={yr}
            x={x(yr)}
            y={CHART.height - 6}
            textAnchor="middle"
            className="chart-tick"
          >
            {yr}
          </text>
        ))}
        <line
          x1={left}
          x2={right}
          y1={bottom}
          y2={bottom}
          className="chart-axis"
        />

        {kind === "bars" &&
          rows.map((r) => {
            const yy = y(value(r));
            return (
              <rect
                key={r.year}
                x={x(r.year) - slot / 2 + 1}
                y={yy}
                width={slot - 2}
                height={Math.max(1, bottom - yy)}
                rx={2}
                className={
                  r.year === hoverYear ? "chart-bar is-on" : "chart-bar"
                }
              />
            );
          })}
        {path && <path d={path} className="chart-line" />}

        <line x1={hx} x2={hx} y1={top} y2={bottom} className="chart-cross" />
        {kind !== "bars" && (
          <circle cx={hx} cy={hy} r={5} className="chart-dot" />
        )}
        <text
          x={labelRight ? hx - 8 : hx + 8}
          y={Math.max(20, hy - 10)}
          textAnchor={labelRight ? "end" : "start"}
          className="chart-value"
        >
          {format(value(hoverRow))}
        </text>

        {rows.map((r) => (
          <rect
            key={`hit-${r.year}`}
            x={x(r.year) - slot / 2}
            y={0}
            width={slot}
            height={bottom + 4}
            fill="transparent"
            className="chart-hit"
            onMouseEnter={() => onHover(r.year)}
            onClick={() => onHover(r.year)}
          />
        ))}
      </svg>
    </figure>
  );
}
