/*
 * Buchungs-Widget von bookartist (09.10.2026).
 *
 * Die Anfrage geht direkt und strukturiert in bookartist (Auswahl, Termin mit
 * freien Tagen, Angaben) — statt wie bisher als Mail über api/anfrage.ts, die
 * der Posteingangs-Abgleich erst wieder auslesen musste. Möglich, weil die
 * bookartist-Buchungsseite seit 09.10. ohne Kundenkonto annimmt (mit eigenem
 * Spam-Schutz). Inhalt, Programme und Preise pflegt Emilian in bookartist
 * (Einstellungen → Buchungsseite) — hier ändert sich dafür nichts.
 *
 * Im magicel-Design: magicel-Blau, ohne Name/Bild (stehen auf der Seite schon),
 * ohne eigenen Rahmen. Das Fenster wächst mit dem Inhalt — die Buchung meldet
 * ihre Höhe (postMessage), beim Schrittwechsel scrollt die Seite zum Anfang.
 */
import { useEffect, useRef, useState } from "react";

const HERKUNFT = "https://app.bookartist.de";
const ADRESSE = `${HERKUNFT}/buchen/emilian-leber?eingebettet=1&farbe=1D3FFF&kopf=0&rahmen=0`;

/** bookartist-Datenbank gesperrt (Supabase-Kontingent, HTTP 402, 25.12.2026)? Dann geht das Widget nicht. */
const DIENST = "https://fgesrvkkvqngrbvdwzdh.supabase.co/storage/v1/version";

export default function BookartistBuchung() {
  const [gesperrt, setGesperrt] = useState(false);
  useEffect(() => {
    fetch(DIENST, { cache: "no-store" }).then((r) => setGesperrt(r.status === 402)).catch(() => undefined);
  }, []);
  if (gesperrt) return <Wartung />;
  return <Widget />;
}

/** Hinweis statt Widget, solange bookartist gesperrt ist — verschwindet danach von selbst. */
function Wartung() {
  return (
    <div className="rounded-2xl border border-foreground/10 p-6 sm:p-8">
      <h3 className="text-xl font-semibold mb-2">Online-Anfrage gerade in Wartung</h3>
      <p className="text-foreground/70 mb-5">
        Bis voraussichtlich 29.12. funktioniert das Anfrageformular nicht. Schreib mir einfach direkt oder ruf an, ich melde mich schnell.
      </p>
      <div className="flex flex-wrap gap-3">
        <a href="mailto:el@magicel.de?subject=Anfrage%20Zauberer" className="inline-flex items-center rounded-full bg-[#1D3FFF] px-5 py-2.5 text-white font-medium">el@magicel.de</a>
        <a href="tel:+4915563744696" className="inline-flex items-center rounded-full border border-foreground/15 px-5 py-2.5 font-medium">+49 155 63744696</a>
      </div>
    </div>
  );
}

function Widget() {
  const ref = useRef<HTMLIFrameElement>(null);
  const [hoehe, setHoehe] = useState(620);
  // Bis die Buchung ihre erste Höhe meldet, stehen graue Platzhalter da — kein Ladebalken,
  // kein weißes Loch (Gründer 09.10.: „erstmal lang weiß … graue Kästen zum Sehen“)
  const [bereit, setBereit] = useState(false);

  // Falls die Höhenmeldung ausbleibt (Browser blockt Nachrichten, langsames Netz): nach dem Laden
  // des Fensters bzw. spätestens nach 4 s trotzdem zeigen — nie „lädt ewig“ (Gründer 09.10.)
  useEffect(() => {
    const t = window.setTimeout(() => setBereit(true), 4000);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    const hoeren = (e: MessageEvent) => {
      if (e.origin !== HERKUNFT || e.source !== ref.current?.contentWindow) return;
      const d = e.data as { typ?: string; h?: number } | null;
      if (d?.typ === "bookartist-hoehe" && typeof d.h === "number" && d.h > 200 && d.h < 6000) { setHoehe(d.h); setBereit(true); }
      if (d?.typ === "bookartist-schritt" && ref.current && ref.current.getBoundingClientRect().top < 80) {
        window.scrollTo({ top: ref.current.getBoundingClientRect().top + window.scrollY - 96, behavior: "smooth" });
      }
    };
    window.addEventListener("message", hoeren);
    return () => window.removeEventListener("message", hoeren);
  }, []);

  return (
    <div className="relative -mx-1" style={{ minHeight: bereit ? undefined : 620 }}>
      {!bereit && (
        <div className="absolute inset-0 animate-pulse" aria-hidden>
          <div className="flex gap-3 mb-6">
            {[1, 2, 3].map((n) => <div key={n} className="h-6 w-24 rounded-full bg-foreground/[0.06]" />)}
          </div>
          <div className="h-7 w-48 rounded-md bg-foreground/[0.08] mb-5" />
          <div className="grid gap-3 lg:grid-cols-[1fr_360px] lg:gap-14">
            <div className="grid gap-3 sm:grid-cols-2 content-start">
              {[1, 2, 3].map((n) => <div key={n} className="h-[70px] rounded-2xl bg-foreground/[0.05]" />)}
            </div>
            <div className="hidden lg:block h-[220px] rounded-2xl bg-foreground/[0.05]" />
          </div>
        </div>
      )}
      <iframe
        ref={ref}
        src={ADRESSE}
        title="Anfrage senden"
        onLoad={() => window.setTimeout(() => setBereit(true), 600)}
        allow="clipboard-write"
        className="block w-full border-0 transition-opacity duration-300"
        style={{ height: hoehe, background: "transparent", colorScheme: "light", opacity: bereit ? 1 : 0 }}
      />
    </div>
  );
}
