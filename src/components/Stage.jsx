import { CAMERA, photoFor } from "../config.js";
import { worldTransform } from "../lib/layout.js";
import PhotoCard from "./PhotoCard.jsx";

// The 3D trail of every year's photo. Now only used for the overview near the end.
export default function Stage({ layout, birthYear, onPick }) {
  return (
    <div className="stage">
      <div
        className="world"
        style={{
          transform: worldTransform(layout, 0),
          transitionDuration: `${CAMERA.durationMs}ms`,
        }}
      >
        <div className="floor-line" style={{ height: layout.length }} aria-hidden="true" />

        {layout.cards.map((card) => (
          <PhotoCard
            key={card.year}
            card={card}
            src={photoFor(card.year)}
            opacity={card.year < birthYear ? 0.18 : 1}
            active={false}
            onClick={() => onPick(card.year)}
          />
        ))}
      </div>
    </div>
  );
}
