import { useState } from "react";
import { loadImage, fakeResolution } from "../lib/fakeResolution.js";

export default function PhotoDrop({ variant = "large", photoName, onPhoto }) {
  const [busy, setBusy] = useState(false);
  const [over, setOver] = useState(false);

  const handle = async (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    setBusy(true);
    try {
      const img = await loadImage(file);
      onPhoto(fakeResolution(img), file.name);
    } finally {
      setBusy(false);
    }
  };

  const label = busy
    ? "Processing…"
    : photoName
      ? `Photo: ${photoName}`
      : "Drop your photo";

  return (
    <label
      className={`drop drop-${variant}${over ? " is-over" : ""}`}
      onDragOver={(e) => {
        e.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setOver(false);
        handle(e.dataTransfer.files?.[0]);
      }}
    >
      <span className="drop-title">{label}</span>
      {variant === "large" && (
        <span className="drop-hint">
          Drag an image here or click to choose. Each year's camera resolution
          is faked on top.
        </span>
      )}
      <input
        type="file"
        accept="image/*"
        aria-label="Choose a photo of you"
        onChange={(e) => {
          handle(e.target.files?.[0]);
          e.target.value = "";
        }}
      />
    </label>
  );
}
