import Seite from "@/s27/Seite";
import Held from "@/s27/Held";
import { st } from "@/s27/st";
import Anfrage from "@/s27/Anfrage";
import Frage from "@/s27/Frage";
import { FRAGEN } from "@/s27/daten/fragen";

const nr = (i: number) => String(i + 1).padStart(2, "0");

/** /faq: alle Fragen in fünf Gruppen, dritte Person, ohne Preise. */
export default function Fragen() {
  return (
    <Seite pfad="/faq" farbe="#2438ff">
      <Held
        bild="/b27/mitmachen.jpg"
        alt="Emilian Leber streckt die Arme aus, die Gäste machen es ihm nach"
        titel="Erst fragen, dann feiern."
        text="Buchung, Formate, Technik und Kosten, kurz beantwortet. Alles Weitere klärt das Erstgespräch am Telefon."
        zweit={["/show-planer", "Show-Planer"]}
        stimmen="/referenzen"
      />
      <nav aria-label="Themen" style={st("padding: clamp(40px, 5vw, 72px) 0 0")}>
        <ul className="w" style={st("list-style: none; margin: 0 auto; display: flex; flex-wrap: wrap; gap: 10px")}>
          {FRAGEN.map((g) => (
            <li key={g.id}>
              <a href={`#${g.id}`} className="h" style={st("display: inline-flex; align-items: center; min-height: 52px; padding: 0 22px; border: 2px solid #111; border-radius: 999px; font-size: 1.15rem; text-decoration: none")}>
                {g.titel}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {FRAGEN.map((g, i) => (
        <section key={g.id} id={g.id} style={st("padding: clamp(56px, 7vw, 110px) 0 0; scroll-margin-top: 64px")}>
          <div className="w">
            <div className="kap rv">
              <span>{nr(i)}</span>
              <span>{g.fragen.length} Fragen</span>
            </div>
          </div>
          <div className="w" style={st("display: flex; flex-wrap: wrap; gap: clamp(24px, 5vw, 80px); margin-top: clamp(28px, 4vw, 56px)")}>
            <h2 className="x rv" style={st("flex: 4 1 280px; font-size: clamp(2.6rem, 5.6vw, 5.2rem); color: var(--f)")}>{g.titel}</h2>
            <div className="rv" style={st("flex: 7 1 420px; min-width: 0")}>
              {g.fragen.map((f) => (
                <Frage key={f.q} q={f.q} a={f.a} />
              ))}
            </div>
          </div>
        </section>
      ))}
      <div style={st("height: clamp(80px, 10vw, 150px); background: #f4efe4")} />
      <Anfrage nr={nr(FRAGEN.length)} titel="Noch eine Frage?" text="Schreiben Sie kurz, worum es geht. Das Büro Emilian Leber meldet sich innerhalb von 24 Stunden, auf Wunsch mit einem Termin für das Erstgespräch." />
    </Seite>
  );
}
