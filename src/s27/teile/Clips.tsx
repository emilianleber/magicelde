import { useEffect, useRef, useState } from "react";
import { st } from "@/s27/st";

const CLIPS = {
  zahl: "Emilian Leber lässt eine Zuschauerin eine Zahl nennen und hält eine Tafel bereit",
  verwandlung: "Emilian Leber zieht sich auf der Bühne blitzschnell um",
  buehne: "Emilian Leber mit rotem Ballon auf einer Bühne mit rotem Vorhang, davor das Publikum",
  paris: "Emilian Leber verwandelt eine Spielkarte vor dem Eiffelturm",
  dinner: "Emilian Leber erzählt beim Magic Dinner im weinroten Anzug",
} as const;
export type Clip = keyof typeof CLIPS;

/** Ein Ausschnitt aus einem echten Auftritt: läuft ohne Ton, sobald er zu sehen ist, Antippen hält ihn an. */
function Einer({ name }: { name: Clip }) {
  const ref = useRef<HTMLVideoElement>(null);
  const halt = useRef(false);
  const [laeuft, setLaeuft] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    halt.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !halt.current) v.play().catch(() => undefined);
        else v.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const schalten = () => {
    const v = ref.current;
    if (!v) return;
    halt.current = !v.paused;
    if (v.paused) v.play().catch(() => undefined);
    else v.pause();
  };

  return (
    <button type="button" className="clip" onClick={schalten} aria-label={`${laeuft ? "Anhalten" : "Abspielen"}: ${CLIPS[name]}`}>
      <video ref={ref} src={`/clips/${name}.mp4`} poster={`/clips/${name}.jpg`} muted loop playsInline preload="none" onPlay={() => setLaeuft(true)} onPause={() => setLaeuft(false)} />
      <span aria-hidden="true" style={st(`opacity: ${laeuft ? 0 : 1}`)}>
        <svg viewBox="0 0 20 20" width="38%" height="38%"><path d="M6 3l12 7-12 7z" fill="currentColor" /></svg>
      </span>
    </button>
  );
}

export default function Clips({ welche }: { welche: readonly Clip[] }) {
  return (
    <div className="clips">
      {welche.map((n) => <Einer key={n} name={n} />)}
    </div>
  );
}
