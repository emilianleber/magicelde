import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { st } from "@/s27/st";

const MERKER = "s27-abschied";
/** Seiten, auf denen das Fenster nicht erscheint: dort ist man schon beim Anfragen oder liest Pflichttexte. */
const AUS = ["/buchung", "/kontakt", "/danke", "/show-planer", "/tickets", "/impressum", "/datenschutz", "/agb"];

/**
 * Hinweis beim Verlassen: erscheint einmal pro Besuch, wenn die Maus das Fenster
 * nach oben verlässt (nur Geräte mit Maus, frühestens nach 3 Sekunden).
 */
export default function Abschied() {
  const ref = useRef<HTMLDialogElement>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    if (AUS.some((p) => pathname.startsWith(p))) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let bereit = false;
    const warte = window.setTimeout(() => (bereit = true), 3000);
    const raus = (e: MouseEvent) => {
      if (!bereit || e.clientY > 0 || e.relatedTarget) return;
      const d = ref.current;
      if (!d || d.open) return;
      try {
        if (sessionStorage.getItem(MERKER)) return;
        sessionStorage.setItem(MERKER, "1");
      } catch {
        /* ohne Speicher: einmal je Seitenaufruf */
      }
      // Wer gerade im Formular tippt, wird nicht unterbrochen.
      if (document.activeElement?.closest("form")) return;
      d.showModal();
    };
    document.documentElement.addEventListener("mouseleave", raus);
    return () => {
      window.clearTimeout(warte);
      document.documentElement.removeEventListener("mouseleave", raus);
    };
  }, [pathname]);

  const zu = () => ref.current?.close();

  return (
    <dialog ref={ref} className="ab" aria-labelledby="ab-titel" onClick={(e) => e.target === ref.current && zu()}>
      <div style={st("position: relative; padding: clamp(28px, 4vw, 52px)")}>
        <button type="button" onClick={zu} aria-label="Schließen" style={st("position: absolute; top: 14px; right: 14px; width: 44px; height: 44px; border: 0; border-radius: 50%; background: #111; color: #fff; cursor: pointer; display: grid; place-items: center")}>
          <svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16">
            <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="2.4" fill="none" />
          </svg>
        </button>
        <p className="e">Bevor Sie gehen</p>
        <h2 id="ab-titel" className="x" style={st("margin: 14px 0 0; font-size: clamp(2.4rem, 5vw, 4.2rem); max-width: 9em")}>
          Noch unsicher, was passt?
        </h2>
        <p style={st("margin: 18px 0 0; max-width: 30em; font-size: 1.08rem")}>
          Drei Fragen im Show-Planer zeigen, ob Close-up, Bühnenshow oder beides zu Ihrer Feier passt. Dauert eine Minute und verpflichtet zu nichts.
        </p>
        <div style={st("display: flex; flex-wrap: wrap; gap: 12px; margin-top: 28px")}>
          <Link className="b" to="/show-planer" onClick={zu} style={st("background: #111; color: #fff")}>
            Show-Planer öffnen
            <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18">
              <path d="M4 10h11M10.5 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          </Link>
          <Link className="b" to="/buchung" onClick={zu} style={st("border: 2px solid #111; color: #111")}>
            Termin anfragen
          </Link>
        </div>
      </div>
    </dialog>
  );
}
