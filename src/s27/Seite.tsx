import { useEffect, type CSSProperties, type ReactNode } from "react";
import { Helmet } from "react-helmet-async";
import "@fontsource-variable/archivo/wdth.css";
import "./site.css";
import "./extra.css";
import SEO_META from "@/data/seoMeta.json";
import Kopf from "./Kopf";
import Fuss from "./Fuss";
import Abschied from "./teile/Abschied";
import Schnell, { Obenzeile } from "./teile/Schnell";
import Zeiger from "./teile/Zeiger";
import { waehleAnlass } from "./anlass";
import { kannScrollAnimation, starteScrollErsatz } from "./scrollErsatz";

const SITE = "https://www.magicel.de";
type Meta = Record<string, { title: string; description: string } | undefined>;

/** Abschnitte der Startseite, deren Knopf den Anlass im Formular vorwählt. */
const ANLASS_NACH_ABSCHNITT: Record<string, string> = { firma: "Firmenfeier", hochzeit: "Hochzeit" };

interface Props {
  /** Echter Pfad der Seite ("/hochzeit"). Titel und Beschreibung kommen aus seoMeta.json. */
  pfad: string;
  /** Leitfarbe der Seite (im Entwurf je Seite eine eigene). */
  farbe?: string;
  /** Nur nötig, wenn der Pfad nicht in seoMeta.json steht (z. B. Stadtseiten). */
  titel?: string;
  beschreibung?: string;
  noindex?: boolean;
  children: ReactNode;
}

/** Rahmen jeder Seite im Design 2027: Kopf, Inhalt, Fuß, Meta-Angaben. */
export default function Seite({ pfad, farbe = "#2438ff", titel, beschreibung, noindex = false, children }: Props) {
  const meta = (SEO_META.pages as Meta)[pfad];
  const t = meta?.title ?? titel ?? "Emilian Leber, Zauberer aus Regensburg";
  const b = meta?.description ?? beschreibung ?? "";

  // Knöpfe „Termin anfragen“ in einem Anlass-Abschnitt wählen den Anlass im Formular vor.
  useEffect(() => {
    const klick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.('a[href="#anfrage"]');
      if (!a) return;
      const marke = a.closest<HTMLElement>("[data-anlass]")?.dataset.anlass;
      const abschnitt = a.closest("section[id]")?.id ?? "";
      const anlass = marke ?? ANLASS_NACH_ABSCHNITT[abschnitt];
      if (anlass) waehleAnlass(anlass);
    };
    document.addEventListener("click", klick);
    return () => document.removeEventListener("click", klick);
  }, []);

  // Browser ohne scrollgesteuerte CSS-Animationen (Firefox, ältere Safari-/iOS-Versionen)
  // bekommen dieselben Effekte über Web-Animationen, siehe scrollErsatz.ts.
  useEffect(() => {
    if (kannScrollAnimation()) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const wurzel = document.querySelector<HTMLElement>(".s27");
    if (!wurzel || typeof wurzel.animate !== "function") return;
    return starteScrollErsatz(wurzel);
  }, [pfad]);

  return (
    <div className={`s27 ${pfad === "/" ? "start" : "unter"}`} style={{ "--f": farbe } as CSSProperties}>
      <Helmet>
        <html lang="de" />
        <title>{t}</title>
        {b && <meta name="description" content={b} />}
        <meta name="robots" content={noindex ? "noindex,nofollow" : "index,follow,max-image-preview:large"} />
        <link rel="canonical" href={`${SITE}${pfad}`} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={t} />
        {b && <meta property="og:description" content={b} />}
      </Helmet>
      <div className="sf" aria-hidden="true" />
      <Obenzeile />
      <Kopf />
      {/* display: contents, damit die Abschnitte Geschwister von #top bleiben (der Hero bleibt stehen, der Rest schiebt sich darüber). */}
      <main style={{ display: "contents" }}>{children}</main>
      <Fuss />
      <Abschied />
      <Schnell />
      <Zeiger />
    </div>
  );
}
