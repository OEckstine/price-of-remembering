import { EVENTS } from "../config.js";
import { fmt } from "../lib/data.js";

export default function PhotoCard({ card, src, opacity, active, onClick }) {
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
        <img
          src={src}
          alt=""
          className="card-photo"
          style={{ width: card.w, height: card.h }}
        />
      </div>
      <div className="card-label">
        <span>
          {card.year} · {fmt.cost(card.cost_per_photo)}
        </span>
        {EVENTS[card.year] && <span className="card-event">{EVENTS[card.year]}</span>}
      </div>
    </button>
  );
}
