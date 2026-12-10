/**
 * „Bekannt aus" — ruhige Medien-/TV-Logo-Leiste. EINE Quelle, an mehreren
 * Stellen genutzt (Startseite unter dem Hero, /referenzen, /ueber-mich,
 * /buchung, /presse). Logos grau, beim Überfahren farbig.
 *
 * Logo-Quellen (Stand 10.12.2026, lokal unter public/bekannt-aus/, nicht gehotlinkt):
 * - Greatest Talent: vorhandenes Referenz-Logo public/logos/greatest-talent.png
 *   (Commit d35cc13 „Echte Firmenlogos als PNG"), nur zugeschnitten.
 * - TVA (Fernsehen für Ostbayern): offizielles Senderzeichen von tvaktuell.com
 *   (https://www.tvaktuell.com/storage/thumbs/512x512/r:1486399272/207516.png).
 * - Mittelbayerische: offizielles Kopf-Logo von mittelbayerische.de
 *   (https://img.mittelbayerische.de/ezplatform/images/5/9/5/6/225586595-1-ger-DE/cac05c1e437e-mz_logo_header_400.png).
 * - idowa: offizielles SVG von idowa.de (https://www.idowa.de/design/img/logos/idowa.svg),
 *   nur viewBox auf die rote Fläche zugeschnitten.
 * - Talents of Magic: Titelbild der Sendung, vom Gründer geschickt (10.12.2026);
 *   dunkle Neon-Kachel, darum mit abgerundeten Ecken (tile).
 */
import { INK, L_DIM, L_LINE, PAPER, WHITE } from "@/components/voltage/theme";

type Medium = { name: string; src?: string; h: number; href?: string; tile?: boolean };

// h = Höhe in px (Desktop) für gleiche optische Größe; mobil 80 %.
export const BEKANNT_AUS: Medium[] = [
  { name: "Greatest Talent", src: "/bekannt-aus/greatest-talent.png", h: 46 },
  { name: "TVA – Fernsehen für Ostbayern", src: "/bekannt-aus/tva.png", h: 46 },
  { name: "Mittelbayerische", src: "/bekannt-aus/mittelbayerische.png", h: 22 },
  { name: "idowa", src: "/bekannt-aus/idowa.svg", h: 30 },
  { name: "Talents of Magic", src: "/bekannt-aus/talents-of-magic.jpg", h: 46, tile: true },
];

type Props = {
  /** Hintergrund der Leiste */
  bg?: "paper" | "white" | "none";
  /** Überschrift über den Logos */
  label?: string;
  /** Rand oben/unten */
  bordered?: boolean;
  className?: string;
};

export default function BekanntAus({ bg = "white", label = "Bekannt aus", bordered = true, className = "" }: Props) {
  const background = bg === "paper" ? PAPER : bg === "white" ? WHITE : "transparent";
  return (
    <section
      aria-label="Bekannt aus"
      className={`px-5 md:px-10 py-8 md:py-10 ${className}`}
      style={{ background, ...(bordered ? { borderTop: `1px solid ${L_LINE}`, borderBottom: `1px solid ${L_LINE}` } : {}) }}
    >
      <style>{`
        .ba-logo { filter: grayscale(1); opacity: .55; transition: filter .3s ease, opacity .3s ease; }
        .ba-logo:hover { filter: none; opacity: 1; }
        .ba-item { height: calc(var(--h) * .8); }
        @media (min-width: 768px) { .ba-item { height: var(--h); } }
        @media (prefers-reduced-motion: reduce) { .ba-logo { transition: none; } }
      `}</style>
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-5 md:gap-10">
        <p className="text-[11px] tracking-[0.16em] uppercase font-semibold shrink-0" style={{ color: L_DIM }}>{label}</p>
        <ul className="flex flex-wrap items-center justify-center md:justify-between gap-x-8 gap-y-5 md:gap-x-10 flex-1">
          {BEKANNT_AUS.map((m) => (
            <li key={m.name} className="flex items-center">
              {m.src ? (
                <img
                  src={m.src}
                  alt={m.name}
                  title={m.name}
                  loading="lazy"
                  className={`ba-logo ba-item w-auto object-contain${m.tile ? " rounded-md" : ""}`}
                  style={{ ["--h" as string]: `${m.h}px` }}
                />
              ) : (
                <span className="ba-logo text-[13px] md:text-[15px] font-semibold tracking-[0.06em] uppercase whitespace-nowrap" style={{ color: INK }}>
                  {m.name}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
