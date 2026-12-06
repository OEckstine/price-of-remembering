export const NOW = 2025;
export const DEFAULT_BIRTH_YEAR = 1990;

const base = import.meta.env.BASE_URL;
export const STAND_IN_PHOTOS = {
  376: `${base}photos/standin-376.png`,
  640: `${base}photos/standin-640.png`,
  1600: `${base}photos/standin-1600.png`,
  2592: `${base}photos/standin-2592.png`,
  4032: `${base}photos/standin-4032.png`,
};

export const TIERS = [
  { width: 376, blocks: 24, grayscale: true, levels: 16 },
  { width: 640, blocks: 42, grayscale: false, levels: 4 },
  { width: 1600, blocks: 96, grayscale: false, levels: 0 },
  { width: 2592, blocks: 170, grayscale: false, levels: 0 },
  { width: 4032, blocks: 0, grayscale: false, levels: 0 },
];

export const EVENTS = {
  1995: "Sharper camera: a dollar holds fewer photos",
  2000: "Sharper camera: a dollar holds fewer photos",
  2005: "Video arrives",
  2015: "12 MP phones: fewer photos per dollar again",
  2017: "Phones start compressing video (HEVC)",
  2023: "The cheapest year to remember",
};

export const LAYOUT = {
  minGap: 170,
  extraGap: 560,
  minCardWidth: 240,
  maxCardWidth: 480,
  focusWidth: 460,
  perspective: 1400,
};

export const CAMERA = {
  overview: { x: 270, y: 10, z: -600, span: 1450, tiltX: -24, turnY: -58 },
  step: { x: 230, y: -20, scale: 1, tiltX: -5, turnY: -16 },
  durationMs: 1100,
};

export const WHEEL_COOLDOWN_MS = 650;

export const COVER = {
  image: `${base}cover.png`,
  title: "The Price of Remembering",
  buttonLabel: "Enter the story →",
  cols: 16,
  rows: 12,
  dissolveMs: 900,
  tileMs: 600,
};
