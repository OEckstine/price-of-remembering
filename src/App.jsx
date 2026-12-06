import { useCallback, useEffect, useMemo, useState } from "react";
import { loadStory } from "./lib/data.js";
import { buildLayout } from "./lib/layout.js";
import { STAND_IN_PHOTOS, DEFAULT_BIRTH_YEAR } from "./config.js";
import { useStepControls } from "./hooks/useStepControls.js";
import Cover from "./components/Cover.jsx";
import Header from "./components/Header.jsx";
import Stage from "./components/Stage.jsx";
import OverviewPanel from "./components/OverviewPanel.jsx";
import YearPanel from "./components/YearPanel.jsx";
import ResolutionList from "./components/ResolutionList.jsx";
import Controls from "./components/Controls.jsx";
import Summary from "./components/summary.jsx";

export default function App() {
  const [rows, setRows] = useState([]);
  const [step, setStep] = useState(0);
  const [birthYear, setBirthYear] = useState(DEFAULT_BIRTH_YEAR);
  const [entered, setEntered] = useState(false); // false = cover is showing

  useEffect(() => {
    loadStory().then(setRows);
  }, []);

  const layout = useMemo(() => buildLayout(rows), [rows]);
  const total = rows.length;
  const photos = STAND_IN_PHOTOS;
  const showSummary = step > total;
  const row = step > 0 && !showSummary ? rows[step - 1] : null;

  const go = useCallback(
    (s) => setStep(Math.max(0, Math.min(total + 1, s))),
    [total],
  );
  useStepControls(go, step, entered);

  if (!total) return <main className="app loading">Loading…</main>;

  return (
    <main className="app">
      <Stage
        layout={layout}
        step={Math.min(step, total)}
        photos={photos}
        onPick={(i) => go(i + 1)}
      />

      <Header step={step} total={total} />

      {row ? (
        <YearPanel row={row} birthYear={birthYear} />
      ) : (
        <OverviewPanel
          birthYear={birthYear}
          onBirthYear={setBirthYear}
          firstYear={rows[0].year}
          lastYear={rows[total - 1].year}
        />
      )}

      <ResolutionList rows={rows} activeWidth={row?.photo_width} />

      {showSummary && (
        <Summary
          rows={rows}
          birthYear={birthYear}
          onBack={() => go(total)}
          onRestart={() => go(0)}
        />
      )}

      <Controls
        step={step}
        total={total}
        go={go}
        firstYear={rows[0].year}
        lastYear={rows[total - 1].year}
      />

      {!entered && <Cover onEnter={() => setEntered(true)} />}
    </main>
  );
}
