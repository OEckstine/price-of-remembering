import { CAMERA } from "../config.js";
import { worldTransform, cardOpacity } from "../lib/layout.js";
import PhotoCard from "./PhotoCard.jsx";


export default function Stage({ layout, step, photos, onPick }) {
  return (
    <div className="stage">
      <div
        className="world"
        style={{
          transform: worldTransform(layout, step),
          transitionDuration: `${CAMERA.durationMs}ms`,
        }}
      >
        <div className="floor-line" style={{ height: layout.length }} aria-hidden="true" />

        {layout.cards.map((card, i) => (
          <PhotoCard
            key={card.year}
            card={card}
            src={photos[card.photo_width] ?? photos[4032]}
            opacity={cardOpacity(i, step)}
            active={i === step - 1}
            onClick={() => onPick(i)}
          />
        ))}
      </div>
    </div>
  );
}
