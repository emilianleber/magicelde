import { st } from "@/s27/st";

const LOGOS: [string, string, string][] = [
  ["greatest-talent", "The Greatest Talent", "height: 60px"],
  ["tva", "TVA Fernsehen für Ostbayern", "height: 60px"],
  ["talents", "Talents of Magic", "height: 52px; border-radius: 6px"],
  ["mittelbayerische", "Mittelbayerische", "height: 24px"],
  ["turmtheater", "Turmtheater Regensburg", "height: 44px; border-radius: 4px"],
  ["idowa", "idowa", "height: 32px"],
  ["wald-wiese", "Wald & Wiese", "height: 22px; mix-blend-mode: multiply"],
];

/** Überschrift in eigener Zeile, darunter die Logos. Am Handy laufen sie in einer Reihe durch, statt umzubrechen. */
export default function BekanntAus() {
  return (
    <div className="bka">
      <p className="e" style={st("margin: 0")}>Bekannt aus</p>
      <div className="bkl">
        {[false, true].map((kopie) => (
          <div key={String(kopie)} className={kopie ? "bkr bkk" : "bkr"} aria-hidden={kopie || undefined}>
            {LOGOS.map(([datei, name, stil]) => (
              <img key={datei} src={`/b27/l-${datei}.png`} alt={kopie ? "" : name} style={st(`${stil}; width: auto`)} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
