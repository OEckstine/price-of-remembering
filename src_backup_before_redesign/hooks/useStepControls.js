import { useEffect, useRef } from "react";
import { WHEEL_COOLDOWN_MS } from "../config.js";

// Scroll wheel and arrow keys move one step at a time.
// enabled = false while the cover is showing, so scrolling there does nothing
export function useStepControls(go, step, enabled = true) {
  const last = useRef(0);

  useEffect(() => {
    if (!enabled) return;
    const onWheel = (e) => {
      if (e.target.closest(".summary")) return; // let the dashboard scroll
      if (Math.abs(e.deltaY) < 8) return;
      e.preventDefault();
      const now = Date.now();
      if (now - last.current < WHEEL_COOLDOWN_MS) return;
      last.current = now;
      go(step + (e.deltaY > 0 ? 1 : -1));
    };
    const onKey = (e) => {
      if (e.target.closest("input, textarea")) return;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") go(step + 1);
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") go(step - 1);
      if (e.key === "Escape") go(0);
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
    };
  }, [go, step, enabled]);
}
