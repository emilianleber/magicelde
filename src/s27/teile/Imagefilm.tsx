import { useState } from "react";
import { st } from "@/s27/st";

/**
 * Imagefilm (25 Sekunden): Vorschaubild mit Play-Knopf, ein Klick spielt den Film
 * an Ort und Stelle ab. Die Videodatei wird erst nach dem Klick geladen.
 */
export default function Imagefilm() {
  const [an, setAn] = useState(false);
  const rahmen = "position: relative; display: block; width: 100%; overflow: hidden; border-radius: 18px; aspect-ratio: 16 / 9; background: #0b0b0b";

  if (an)
    return (
      <div className="tv" style={st(rahmen)}>
        <video
          src="/videos/imagefilm-2027.mp4"
          poster="/b27/imagefilm-poster.jpg"
          controls
          autoPlay
          playsInline
          style={st("position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover")}
        />
      </div>
    );

  return (
    <button type="button" className="vr tv" onClick={() => setAn(true)} aria-label="Imagefilm von Emilian Leber abspielen" style={st(rahmen + "; padding: 0; border: 0; cursor: pointer; font: inherit; text-align: left")}>
      <img src="/b27/imagefilm-poster.jpg" alt="" style={st("display: block; width: 100%; height: 100%; object-fit: cover")} />
      <span className="pl" aria-hidden="true" style={st("position: absolute; left: 50%; top: 50%; translate: -50% -50%; width: clamp(72px, 8vw, 112px); aspect-ratio: 1; border-radius: 50%; background: #ffd23f; color: #111; display: grid; place-items: center")}>
        <svg viewBox="0 0 20 20" width="38%" height="38%"><path d="M6 3l12 7-12 7z" fill="currentColor" /></svg>
      </span>
      <span className="fz" style={st("position: absolute; right: clamp(16px, 2.4vw, 32px); bottom: clamp(14px, 2vw, 28px); background: #fff; color: #111; border-radius: 999px; padding: 10px 18px; font-weight: 700; font-size: 15px")}>
        Film · 25 Sekunden
      </span>
    </button>
  );
}
