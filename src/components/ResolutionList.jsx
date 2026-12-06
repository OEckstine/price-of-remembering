import { TIERS } from "../config.js";

export default function ResolutionList({ rows, activeWidth }) {
  return (
    <aside className="res-list" aria-label="Camera resolutions">
      <span className="label">Photo width</span>
      {TIERS.map((t) => {
        const n = rows.filter((r) => r.photo_width === t.width).length;
        const state = activeWidth == null ? "" : activeWidth === t.width ? "is-on" : "is-off";
        return (
          <span key={t.width} className={state}>
            {t.width} px <sup>{n}</sup>
          </span>
        );
      })}
    </aside>
  );
}
