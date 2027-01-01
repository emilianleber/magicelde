import { useEffect, useRef, useState, type ReactNode } from "react";
import { st } from "@/s27/st";

const HERKUNFT = "https://app.bookartist.de";
/** Antwortet mit 402, wenn die bookartist-Datenbank gesperrt ist (so am 25.12.2026). */
const DIENST = "https://fgesrvkkvqngrbvdwzdh.supabase.co/storage/v1/version";

/**
 * Buchung direkt in bookartist: Auswahl, freie Tage, Angaben. Inhalt und Programme pflegt Emilian dort.
 * Lädt erst, wenn der Abschnitt näher kommt. Ist bookartist nicht erreichbar, steht das eigene Formular (`ersatz`) da.
 */
export default function BookartistFormular({ farbe, ersatz }: { farbe: string; ersatz: ReactNode }) {
  const kasten = useRef<HTMLDivElement>(null);
  const ref = useRef<HTMLIFrameElement>(null);
  const [nah, setNah] = useState(false);
  const [aus, setAus] = useState(false);
  const [hoehe, setHoehe] = useState(560);
  const [bereit, setBereit] = useState(false);

  useEffect(() => {
    if (!kasten.current) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNah(true), { rootMargin: "1200px 0px" });
    io.observe(kasten.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!nah) return;
    let gemeldet = false;
    fetch(DIENST, { cache: "no-store" }).then((r) => r.status === 402 && setAus(true)).catch(() => undefined);
    // Meldet sich die Buchung gar nicht, lieber das eigene Formular zeigen als eine leere Fläche.
    const t = window.setTimeout(() => !gemeldet && setAus(true), 12000);
    const hoeren = (e: MessageEvent) => {
      if (e.origin !== HERKUNFT || e.source !== ref.current?.contentWindow) return;
      const d = e.data as { typ?: string; h?: number } | null;
      if (d?.typ === "bookartist-hoehe" && typeof d.h === "number" && d.h > 200 && d.h < 6000) {
        gemeldet = true;
        setHoehe(d.h);
        setBereit(true);
      }
      if (d?.typ === "bookartist-schritt" && ref.current && ref.current.getBoundingClientRect().top < 80)
        window.scrollTo({ top: ref.current.getBoundingClientRect().top + window.scrollY - 110, behavior: "smooth" });
    };
    window.addEventListener("message", hoeren);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("message", hoeren);
    };
  }, [nah]);

  if (aus) return <>{ersatz}</>;
  return (
    <div ref={kasten} className="ba">
      {!bereit && <p role="status" style={st("margin: 0 0 12px; font-weight: 650")}>Das Formular lädt …</p>}
      {nah && (
        <iframe
          ref={ref}
          src={`${HERKUNFT}/buchen/emilian-leber?eingebettet=1&farbe=${farbe.replace("#", "")}&kopf=0&rahmen=0`}
          title="Termin bei Emilian Leber anfragen"
          allow="clipboard-write"
          style={{ height: hoehe, opacity: bereit ? 1 : 0 }}
        />
      )}
      {!nah && <div style={{ height: hoehe }} />}
    </div>
  );
}
