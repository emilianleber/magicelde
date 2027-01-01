import { useState } from "react";
import { st } from "@/s27/st";

const ID = "R0_mXGxzC9E";

/**
 * TV-Beitrag von TVA: Vorschaubild mit Play-Knopf, ein Klick spielt das Video an
 * Ort und Stelle ab. YouTube wird erst nach dem Klick geladen (kein Aufruf vorher).
 */
export default function TvVideo() {
  const [an, setAn] = useState(false);
  const rahmen = "position: relative; display: block; width: 100%; overflow: hidden; border-radius: 18px; aspect-ratio: 16 / 9; background: #0b0f3d";

  if (an)
    return (
      <div className="tv" style={st(rahmen)}>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${ID}?autoplay=1&rel=0&playsinline=1`}
          title="TV-Beitrag von TVA über Emilian Leber"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          style={st("position: absolute; inset: 0; width: 100%; height: 100%; border: 0")}
        />
      </div>
    );

  return (
    <button type="button" className="vr tv" onClick={() => setAn(true)} aria-label="TV-Beitrag von TVA über Emilian Leber abspielen" style={st(rahmen + "; padding: 0; border: 0; cursor: pointer; font: inherit; text-align: left")}>
      <img src="/b27/scheinwerfer.jpg" alt="" style={st("display: block; width: 100%; height: 100%; object-fit: cover; object-position: 50% 18%")} />
      <span aria-hidden="true" style={st("position: absolute; inset: 0; background: rgba(10,12,34,.28)")} />
      <span className="pl" aria-hidden="true" style={st("position: absolute; left: 50%; top: 50%; translate: -50% -50%; width: clamp(72px, 8vw, 112px); aspect-ratio: 1; border-radius: 50%; background: #ffd23f; color: #111; display: grid; place-items: center")}>
        <svg viewBox="0 0 20 20" width="38%" height="38%"><path d="M6 3l12 7-12 7z" fill="currentColor" /></svg>
      </span>
      <span style={st("position: absolute; left: clamp(16px, 2.4vw, 32px); bottom: clamp(14px, 2vw, 28px); background: #fff; color: #111; border-radius: 999px; padding: 10px 18px; font-weight: 700; font-size: 15px")}>
        TV-Beitrag von TVA
      </span>
    </button>
  );
}
