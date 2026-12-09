import { useEffect, useRef } from "react";
import { WHEEL_COOLDOWN_MS } from "../config.js";

// Scroll wheel and arrow keys move one chapter at a time.
export function useStepControls(next, prev, enabled = true) {
  const last = useRef(0);

  useEffect(() => {
    if (!enabled) return;
    const onWheel = (e) => {
      if (e.target.closest(".summary, .panel")) return; // let these scroll
      if (Math.abs(e.deltaY) < 8) return;
      e.preventDefault();
      const now = Date.now();
      if (now - last.current < WHEEL_COOLDOWN_MS) return;
      last.current = now;
      e.deltaY > 0 ? next() : prev();
    };
    const onKey = (e) => {
      if (e.target.closest("input, textarea")) return;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") next();
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") prev();
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
    };
  }, [next, prev, enabled]);
}
