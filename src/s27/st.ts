import type { CSSProperties } from "react";

/**
 * CSS-Text ("display: flex; gap: 12px") -> style-Objekt für React.
 * Die Seiten stammen aus dem abgenommenen Entwurf und behalten dessen Angaben wörtlich;
 * so lassen sich Abstände und Größen 1:1 mit dem Entwurf vergleichen.
 */
const speicher = new Map<string, CSSProperties>();

export function st(css: string): CSSProperties {
  const da = speicher.get(css);
  if (da) return da;
  const aus: Record<string, string> = {};
  for (const teil of css.split(";")) {
    const i = teil.indexOf(":");
    if (i < 0) continue;
    const name = teil.slice(0, i).trim();
    const wert = teil.slice(i + 1).trim();
    if (!name || !wert) continue;
    const schluessel = name.startsWith("--")
      ? name
      : name.replace(/^-(webkit|moz|ms)-/, (_, p: string) => p.charAt(0).toUpperCase() + p.slice(1) + "-").replace(/-([a-z])/g, (_, b: string) => b.toUpperCase());
    aus[schluessel] = wert;
  }
  speicher.set(css, aus as CSSProperties);
  return aus as CSSProperties;
}
