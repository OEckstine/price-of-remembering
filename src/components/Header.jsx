import { CHAPTERS } from "../config.js";

export default function Header({ mode, year }) {
  let right = "";
  if (mode === "story") {
    const i = [...CHAPTERS].reverse().findIndex((c) => c.year <= year);
    const n = CHAPTERS.length - i;
    right = `Chapter ${n} of ${CHAPTERS.length}`;
  }
  if (mode === "overview") right = "Your photos";
  if (mode === "summary") right = "In numbers";

  return (
    <header className="header">
      <span>The Price of Remembering</span>
      <span className="muted">{right}</span>
    </header>
  );
}
