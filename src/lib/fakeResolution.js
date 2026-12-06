import { TIERS } from "../config.js";

const OUT_W = 960;
const OUT_H = 720;

// Loads a File into an <img>.
export function loadImage(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = reject;
    img.src = url;
  });
}

// Returns { 376: dataURL, 640: dataURL, ... } — the photo as each camera would have taken it.
export function fakeResolution(img, tiers = TIERS) {
  const out = {};
  tiers.forEach((tier) => {
    out[tier.width] = renderTier(img, tier);
  });
  return out;
}

function renderTier(img, { blocks, grayscale, levels }) {
  // 1. shrink (crop to 4:3) into a tiny canvas
  const bw = blocks || OUT_W;
  const bh = blocks ? Math.round(blocks * 0.75) : OUT_H;
  const small = document.createElement("canvas");
  small.width = bw;
  small.height = bh;
  const sx = small.getContext("2d");
  const r = Math.max(bw / img.width, bh / img.height);
  const sw = bw / r;
  const sh = bh / r;
  sx.imageSmoothingEnabled = true;
  sx.imageSmoothingQuality = "high";
  sx.drawImage(img, (img.width - sw) / 2, (img.height - sh) / 2, sw, sh, 0, 0, bw, bh);

  // 2. grayscale and colour reduction
  if (grayscale || levels) {
    const data = sx.getImageData(0, 0, bw, bh);
    const p = data.data;
    const step = levels ? 255 / (levels - 1) : 0;
    for (let i = 0; i < p.length; i += 4) {
      if (grayscale) {
        const g = 0.299 * p[i] + 0.587 * p[i + 1] + 0.114 * p[i + 2];
        p[i] = p[i + 1] = p[i + 2] = g;
      }
      if (step) {
        for (let c = 0; c < 3; c++) p[i + c] = Math.round(p[i + c] / step) * step;
      }
    }
    sx.putImageData(data, 0, 0);
  }

  if (!blocks) return small.toDataURL("image/jpeg", 0.9);

  // 3. scale back up with smoothing off = hard pixel blocks
  const big = document.createElement("canvas");
  big.width = OUT_W;
  big.height = OUT_H;
  const bx = big.getContext("2d");
  bx.imageSmoothingEnabled = false;
  bx.drawImage(small, 0, 0, OUT_W, OUT_H);
  return big.toDataURL("image/png");
}
