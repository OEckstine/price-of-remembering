import { chapterAt } from "../config.js";
import { fmt } from "../lib/data.js";

export default function PhotoCard({ card, src, opacity, active, onClick }) {
  const chapter = chapterAt(card.year);
  return (
    <button
      type="button"
      className={`card${active ? " is-active" : ""}`}
      style={{ transform: `translateZ(${-card.z}px)`, opacity }}
      onClick={onClick}
      aria-label={`Go to ${card.year}`}
      tabIndex={opacity === 0 ? -1 : 0}
    >
      <div className="card-photo-box">
        <img src={src} alt="" loading="lazy" className="card-photo" style={{ width: card.w, height: card.h }} />
      </div>
      <div className="card-label">
        <span>
          {card.year} · {fmt.cost(card.cost_per_photo)}
        </span>
        {chapter && <span className="card-event">{chapter.title}</span>}
      </div>
    </button>
  );
}
