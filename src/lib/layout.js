import * as d3 from "d3";
import { LAYOUT, CAMERA } from "../config.js";

// Turns the rows into 3D positions and card sizes.
// Gap after each year = cost to keep a photo (log). Card size = resolution (log).
export function buildLayout(rows) {
  const gapScale = d3
    .scaleLog()
    .domain(d3.extent(rows, (d) => d.cost_per_photo))
    .range([LAYOUT.minGap, LAYOUT.minGap + LAYOUT.extraGap]);

  const widthScale = d3
    .scaleLog()
    .domain(d3.extent(rows, (d) => d.photo_width))
    .range([LAYOUT.minCardWidth, LAYOUT.maxCardWidth]);

  let z = 0;
  const cards = rows.map((d, i) => {
    if (i > 0) z += gapScale(rows[i - 1].cost_per_photo);
    const w = widthScale(d.photo_width);
    return { ...d, z, w, h: w * 0.75 };
  });

  return { cards, length: z };
}

// step 0 = overview, step k = card k-1 in focus.
export function worldTransform(layout, step) {
  const p = LAYOUT.perspective;
  if (step === 0) {
    // centre the stream, turn it, then push it back so it all fits
    const c = { ...CAMERA.overview, scale: CAMERA.overview.span / Math.max(1, layout.length) };
    return t(c, c.x, c.y, c.z, 0, layout.length / 2);
  }
  const card = layout.cards[step - 1];
  // Pull low-res cards closer so every card in focus shows at focusWidth.
  // Something at depth d appears p / (p - d) times bigger.
  const d = p - (p * card.w) / LAYOUT.focusWidth;
  const shrink = (p - d) / p; // keeps the on-screen offset the same at any depth
  const c = CAMERA.step;
  // photos sit at the bottom of a 360px box whose top is 220px above the card's origin
  const photoCentreY = 140 - card.h / 2;
  return t(c, c.x * shrink, c.y * shrink, d, -photoCentreY, card.z);
}

// Read right to left: move the target card to the centre, turn the world
// around it, scale, then place it on screen at (x, y) and depth `near`.
function t(c, x, y, near, centreY, depth) {
  return (
    `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${near.toFixed(1)}px) scale3d(${c.scale.toFixed(4)}, ${c.scale.toFixed(4)}, ${c.scale.toFixed(4)}) ` +
    `rotateX(${c.tiltX}deg) rotateY(${c.turnY}deg) ` +
    `translate3d(0px, ${centreY.toFixed(1)}px, ${depth.toFixed(1)}px)`
  );
}

// Passed cards vanish, upcoming ones fade with distance.
export function cardOpacity(index, step) {
  if (step === 0) return 1;
  const k = step - 1;
  if (index < k) return 0;
  if (index === k) return 1;
  return Math.max(0.2, 1 - (index - k) * 0.09);
}
