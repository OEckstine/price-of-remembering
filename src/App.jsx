import { useCallback, useEffect, useMemo, useState } from "react";
import { loadStory } from "./lib/data.js";
import { buildLayout } from "./lib/layout.js";
import { CHAPTERS, DEFAULT_BIRTH_YEAR } from "./config.js";
import { useStepControls } from "./hooks/useStepControls.js";
import Header from "./components/Header.jsx";
import Stage from "./components/Stage.jsx";
import StoryView from "./components/StoryView.jsx";
import OverviewPanel from "./components/OverviewPanel.jsx";
import Controls from "./components/Controls.jsx";
import Summary from "./components/summary.jsx";

const STOPS = CHAPTERS.map((c) => c.year);

// The piece opens on the 1990 photo and moves chapter by chapter:
// story (each chapter year) → overview (all photos) → summary (in numbers).
export default function App() {
  const [rows, setRows] = useState([]);
  const [mode, setMode] = useState("story"); // "story" | "overview" | "summary"
  const [year, setYear] = useState(STOPS[0]);
  const [birthYear, setBirthYear] = useState(DEFAULT_BIRTH_YEAR);

  useEffect(() => {
    loadStory().then(setRows);
  }, []);

  const layout = useMemo(() => buildLayout(rows), [rows]);

  const next = useCallback(() => {
    if (mode === "story") {
      const n = STOPS.find((y) => y > year);
      if (n) setYear(n);
      else setMode("overview");
    } else if (mode === "overview") setMode("summary");
  }, [mode, year]);

  const prev = useCallback(() => {
    if (mode === "summary") return setMode("overview");
    if (mode === "overview") return setMode("story");
    const p = [...STOPS].reverse().find((y) => y < year);
    if (p) setYear(p);
  }, [mode, year]);

  const goToYear = useCallback((y) => {
    setYear(y);
    setMode("story");
  }, []);

  useStepControls(next, prev, mode !== "summary");

  if (!rows.length) return <main className="app loading">Loading…</main>;

  const firstYear = rows[0].year;
  const lastYear = rows[rows.length - 1].year;
  const row = rows.find((r) => r.year === year) ?? rows[0];

  return (
    <main className={`app mode-${mode}`}>
      {mode === "story" && <StoryView row={row} rows={rows} />}

      {mode === "overview" && (
        <>
          <Stage layout={layout} birthYear={birthYear} onPick={goToYear} />
          <OverviewPanel
            birthYear={birthYear}
            onBirthYear={setBirthYear}
            firstYear={firstYear}
            lastYear={lastYear}
            count={rows.length}
          />
        </>
      )}

      <Header mode={mode} year={year} />

      {mode === "summary" && (
        <Summary
          rows={rows}
          birthYear={birthYear}
          onBack={() => setMode("overview")}
          onRestart={() => goToYear(STOPS[0])}
        />
      )}

      {mode !== "summary" && (
        <Controls
          mode={mode}
          year={year}
          isLastChapter={year >= STOPS[STOPS.length - 1]}
          next={next}
          prev={prev}
          onYear={goToYear}
          firstYear={firstYear}
          lastYear={lastYear}
        />
      )}
    </main>
  );
}
