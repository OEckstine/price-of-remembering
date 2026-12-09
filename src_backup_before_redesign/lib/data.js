import * as d3 from "d3";
import { NOW } from "../config.js";


export async function loadStory() {
  const rows = await d3.csv(`${import.meta.env.BASE_URL}data/story.csv`, d3.autoType);
  return rows.filter(
    (d) => Number.isFinite(d.year) && Number.isFinite(d.cost_per_photo) && d.year <= NOW
  );
}

export const fmt = {
  cost: (n) => (n >= 0.01 ? `${(n * 100).toFixed(2)}¢` : `${(n * 100).toFixed(4)}¢`),
  size: (mb) => (mb < 1 ? `${Math.round(mb * 1024)} KB` : `${mb.toFixed(1)} MB`),
  int: (n) => Math.round(n).toLocaleString("en-US"),
  dims: (d) => `${d.photo_width} × ${d.photo_height}`,
};
