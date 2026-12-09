import { useEffect, useState } from "react";

// Shows a photo at its real pixel size: 1 image pixel = 1 screen pixel when it
// fits, scaled down (and labelled) when it doesn't. Small photos can zoom in
// with hard pixel edges so readers can see the actual pixels.
export default function TruePhoto({ src, row, camera, maxW, maxH }) {
  const w = row.photo_width;
  const h = row.photo_height;
  const fit = Math.min(1, maxW / w, maxH / h);
  const maxZoom = Math.floor(Math.min(maxW / w, maxH / h));
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => setZoomed(false), [w, h]); // reset when the camera changes

  const scale = zoomed && maxZoom >= 2 ? maxZoom : fit;
  const pct = Math.round(scale * 100);

  return (
    <figure className="true-photo">
      <div className="true-photo-frame" style={{ width: maxW }}>
        <img
          key={src}
          className="photo-fade"
          src={src}
          alt={`A re-creation of a photo taken with a ${camera}`}
          width={Math.round(w * scale)}
          height={Math.round(h * scale)}
          style={{ imageRendering: scale > 1 ? "pixelated" : "auto" }}
        />
      </div>
      <figcaption className="true-photo-cap">
        <span>
          {camera} · {w} × {h} px · shown at {pct}%
          {fit < 1 && " (too big for your screen)"}
        </span>
        {maxZoom >= 2 && (
          <button type="button" className="link" onClick={() => setZoomed(!zoomed)}>
            {zoomed ? "Back to actual size" : "Zoom in to see the pixels"}
          </button>
        )}
      </figcaption>
    </figure>
  );
}
