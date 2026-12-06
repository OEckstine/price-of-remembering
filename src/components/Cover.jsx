import { useMemo, useState } from "react";
import { COVER } from "../config.js";

export default function Cover({ onEnter }) {
  const [leaving, setLeaving] = useState(false);
  const { cols, rows, image, title, buttonLabel, dissolveMs, tileMs } = COVER;

  const tiles = useMemo(() => {
    const out = [];
    const maxD = Math.hypot((cols - 1) / 2, (rows - 1) / 2);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const d = Math.hypot(c - (cols - 1) / 2, r - (rows - 1) / 2) / maxD;
        const delay = Math.round(
          d * dissolveMs * 0.8 + Math.random() * dissolveMs * 0.2,
        );
        out.push({
          key: `${r}-${c}`,
          delay,
          pos: `${(c / (cols - 1)) * 100}% ${(r / (rows - 1)) * 100}%`,
        });
      }
    }
    return out;
  }, [cols, rows, dissolveMs]);

  const enter = () => {
    if (leaving) return;
    setLeaving(true);
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    setTimeout(onEnter, reduce ? 300 : dissolveMs + tileMs);
  };

  return (
    <section
      className={`cover${leaving ? " is-leaving" : ""}`}
      style={{ "--tile-ms": `${tileMs}ms` }}
      aria-label="Cover"
    >
      <div
        className="cover-frame"
        style={{
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
          gridTemplateRows: `repeat(${rows}, 1fr)`,
        }}
      >
        <img className="cover-img" src={image} alt="" />
        {tiles.map((t) => (
          <div
            key={t.key}
            className="cover-tile"
            style={{
              backgroundImage: `url(${image})`,
              backgroundPosition: t.pos,
              backgroundSize: `${cols * 100}% ${rows * 100}%`,
              transitionDelay: leaving ? `${t.delay}ms` : "0ms",
            }}
          />
        ))}
      </div>

      <h1 className="cover-title">{title}</h1>

      <button type="button" className="cover-enter" onClick={enter}>
        {buttonLabel}
      </button>
    </section>
  );
}
