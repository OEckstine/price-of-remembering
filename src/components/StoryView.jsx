import { useEffect, useRef, useState } from "react";
import { eraFor, photoFor } from "../config.js";
import YearPanel from "./YearPanel.jsx";
import TruePhoto from "./TruePhoto.jsx";

// Reading view: text panel on the left, the photo flat and true-size on the right.
export default function StoryView({ row, rows }) {
  const areaRef = useRef(null);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ w: Math.floor(width), h: Math.floor(height) });
    });
    ro.observe(areaRef.current);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="story">
      <YearPanel row={row} rows={rows} />
      <div className="photo-area" ref={areaRef}>
        {size.w > 0 && (
          <TruePhoto
            src={photoFor(row.year)}
            row={row}
            camera={eraFor(row.year).camera}
            maxW={size.w}
            maxH={size.h - 56} /* room for the caption */
          />
        )}
      </div>
    </div>
  );
}
