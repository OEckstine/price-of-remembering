// Turns one source photo into one file per camera era, at that era's exact
// resolution, then caps the JPEG at that era's file size from the data.
// Run: node scripts/make-era-photos.mjs
//
// "Character" settings are approximations of each camera's look (soft lenses,
// sensor noise, weaker compression). Check them against real sample photos
// from each camera and adjust.
import sharp from "sharp";

const SRC = "photos-src/source.png"; // swap for your highest-resolution original

// kb = photo_size_mb × 1024 from the sheet; maxQ = how good that era's JPEG could get
const ERAS = [
  { year: 1990, width: 376, height: 240, kb: 31, gray: true, blur: 0.7, noise: 10, contrast: 0.8, maxQ: 80 }, // Dycam Model 1
  { year: 1995, width: 640, height: 480, kb: 128, blur: 0.8, noise: 7, saturation: 0.8, maxQ: 60 }, // QuickTake 100
  { year: 2000, width: 1600, height: 1200, kb: 778, blur: 0.6, noise: 5, maxQ: 75 }, // Coolpix 950
  { year: 2005, width: 2592, height: 1944, kb: 1546, blur: 0.4, noise: 4, maxQ: 85 }, // Canon SD400
  { year: 2010, width: 2592, height: 1936, kb: 1434, blur: 0.4, noise: 6, maxQ: 85 }, // iPhone 4
  { year: 2015, width: 4032, height: 3024, kb: 3072, noise: 2, maxQ: 92 }, // 12 MP phone
];

// deterministic pseudo-random noise so re-runs give the same files
function addNoise({ data, info }, amount) {
  let seed = 7;
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) - 0.5;
  for (let i = 0; i < data.length; i += info.channels) {
    const n = (rand() + rand() + rand()) * amount * 1.4; // roughly gaussian
    for (let c = 0; c < Math.min(3, info.channels); c++) {
      data[i + c] = Math.max(0, Math.min(255, data[i + c] + n));
    }
  }
  return sharp(data, { raw: info });
}

async function base(e) {
  let img = sharp(SRC).resize(e.width, e.height, { fit: "cover", position: "attention" });
  if (e.gray) img = img.grayscale();
  if (e.saturation) img = img.modulate({ saturation: e.saturation });
  if (e.contrast) img = img.linear(e.contrast, 128 * (1 - e.contrast));
  if (e.blur) img = img.blur(e.blur);
  const raw = await img.raw().toBuffer({ resolveWithObject: true });
  return e.noise ? addNoise(raw, e.noise) : sharp(raw.data, { raw: raw.info });
}

for (const e of ERAS) {
  const raw = await (await base(e)).png().toBuffer(); // render once, encode many times
  let lo = 5;
  let hi = e.maxQ;
  let best = null;
  while (lo <= hi) {
    const q = Math.round((lo + hi) / 2);
    const buf = await sharp(raw).jpeg({ quality: q, mozjpeg: true, chromaSubsampling: "4:2:0" }).toBuffer();
    if (buf.length <= e.kb * 1024) {
      best = { q, buf };
      lo = q + 1;
    } else hi = q - 1;
  }
  if (!best) {
    console.warn(`${e.year}: can't get under ${e.kb} KB`);
    continue;
  }
  await sharp(best.buf).toFile(`public/photos/era-${e.year}.jpg`);
  console.log(`${e.year}: ${e.width}x${e.height}, quality ${best.q}, ${Math.round(best.buf.length / 1024)} KB (target ${e.kb} KB)`);
}
