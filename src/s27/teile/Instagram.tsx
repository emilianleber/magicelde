import { useState } from "react";
import { st } from "@/s27/st";

const PROFIL = "https://www.instagram.com/_magicel/";
/** Eigene Beiträge von @_magicel. Die Vorschaubilder liegen auf dem eigenen Server. */
const BEITRAEGE = [
  { art: "reel", id: "DG5zCsvoTZ6", bild: "karten", text: "Karten im Studio von Talents of Magic" },
  { art: "p", id: "DgqLVJCNWNG", bild: "zeitung", text: "Bericht in der Mittelbayerischen Zeitung" },
  { art: "reel", id: "DFfU9v6N_cK", bild: "stehtisch", text: "Close-up am Stehtisch" },
  { art: "reel", id: "DejUg8qscWl", bild: "dinner", text: "Das Magic Dinner" },
];

/** Echte Instagram-Beiträge. Instagram wird erst nach dem Klick geladen, vorher fließen keine Daten dorthin. */
export default function Instagram() {
  const [an, setAn] = useState<string[]>([]);
  return (
    <section id="instagram" style={st("padding: clamp(72px, 9vw, 130px) 0")}>
      <div className="w">
        <h2 className="x rv" style={st("margin: 0; font-size: clamp(3.2rem, 11.4vw, 11.4rem); color: var(--f)")}>@_magicel</h2>
        <div className="insta">
          {BEITRAEGE.map((b) =>
            an.includes(b.id) ? (
              <iframe key={b.id} src={`https://www.instagram.com/${b.art}/${b.id}/embed/`} title={`Instagram-Beitrag: ${b.text}`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" />
            ) : (
              <button key={b.id} type="button" onClick={() => setAn([...an, b.id])} aria-label={`Instagram-Beitrag laden: ${b.text}`}>
                <img src={`/clips/ig-${b.bild}.jpg`} alt="" loading="lazy" width={864} height={1080} />
                <span>{b.text}</span>
              </button>
            ),
          )}
        </div>
        <div style={st("display: flex; flex-wrap: wrap; align-items: center; gap: 18px 32px; margin-top: 28px")}>
          <a className="b" href={PROFIL} target="_blank" rel="noopener noreferrer" style={st("background: #111; color: #fff")}>Auf Instagram folgen</a>
          <p className="m" style={st("margin: 0; max-width: 34em; font-size: 15px")}>Ein Klick auf ein Bild lädt den Beitrag direkt von Instagram. Erst dann werden Daten an Meta übertragen.</p>
        </div>
      </div>
    </section>
  );
}
