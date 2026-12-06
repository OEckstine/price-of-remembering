# The Price of Remembering

React + Vite + D3. One photo of you per year, laid out as a stream in 3D space.
Start on the overview, step in, and move through the years one photo at a time.

## Run it

```
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

Controls: scroll wheel or arrow keys step through years, Esc returns to the overview,
click any photo to jump to it.

## Build for GitHub Pages

```
npm run build
```

Upload the `dist/` folder. `base: "./"` in `vite.config.js` keeps paths relative.

## Update the data

In Google Sheets, copy columns A:K of the story tab to a new tab, then
File → Download → CSV. Save it as `public/data/story.csv`. Column names must match:

year, usd_per_gb, photo_size_mb, photo_width, photo_height, megapixels,
cost_per_photo, photos_per_dollar, video_mb, archive_gb, childhood_cost

## Swap the stand-in photo

Either drop a photo in while the site runs (it stays in the browser), or replace the
five files in `public/photos/` with your own versions at each resolution
(`standin-376.png` … `standin-4032.png`).

## Where things live

| File | What it does |
|---|---|
| `src/config.js` | **Start here.** Resolution tiers, events, gaps, card sizes, camera angles, timing |
| `src/App.jsx` | Loads data, holds state (step, birth year, photos), places the pieces |
| `src/lib/data.js` | CSV loading and number formats |
| `src/lib/layout.js` | Year → 3D depth and card size; camera transform for each step; card fade |
| `src/lib/fakeResolution.js` | Turns a dropped photo into one image per camera resolution |
| `src/hooks/useStepControls.js` | Scroll wheel and arrow keys |
| `src/components/Stage.jsx` | The 3D room: perspective, world transform, all cards |
| `src/components/PhotoCard.jsx` | One year: photo + label |
| `src/components/OverviewPanel.jsx` | Left panel on the overview: title, birth year, photo drop |
| `src/components/YearPanel.jsx` | Left panel for the year in focus |
| `src/components/ResolutionList.jsx` | Right-hand list of camera resolutions |
| `src/components/Controls.jsx` | Bottom bar: photo, overview, prev/next, slider |
| `src/components/PhotoDrop.jsx` | Drag-and-drop / file picker |
| `src/components/Header.jsx` | Top line |
| `src/styles.css` | All styling; colours and fonts are variables at the top |

## How the 3D works

The camera never moves. `.world` holds every card at `translateZ(-depth)`, and
`worldTransform()` in `layout.js` transforms the whole world:

- Overview: scaled down to 0.1 and turned (`rotateX(-26deg) rotateY(-58deg)`).
- Step k: full size, a slight angle, pushed forward so card k sits in front.

Both transforms use the same functions in the same order, so the CSS transition can
animate smoothly between them. Change the angles in `CAMERA` in `config.js`.

Encodings: the gap after each year is the cost to keep one photo (log scale);
card size is that year's camera resolution (log scale).
