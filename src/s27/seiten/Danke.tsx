import { Link } from "react-router-dom";
import Seite from "@/s27/Seite";
import { st } from "@/s27/st";

const SCHRITTE = [
  ["Antwort vom Büro", "Das Büro Emilian Leber meldet sich innerhalb von 24 Stunden und nennt, ob der Termin frei ist."],
  ["Erstgespräch am Telefon", "Etwa 20 Minuten, kostenlos. Besprochen werden Anlass, Ablauf, Raum und was zu Ihren Gästen passt."],
  ["Schriftliches Angebot", "Danach erhalten Sie ein Angebot mit festem Preis. Erst mit Ihrer Zusage ist der Termin gebucht."],
];

/** /danke: Bestätigung nach einer Anfrage. */
export default function Danke() {
  return (
    <Seite pfad="/danke" titel="Danke für Ihre Anfrage | Emilian Leber" beschreibung="Ihre Anfrage ist angekommen. So geht es weiter." noindex>
      <section style={st("background: var(--f); color: #fff; margin: 10px clamp(8px, 1.4vw, 20px) 0; border-radius: 28px; padding: clamp(64px, 9vw, 140px) 0")}>
        <div className="w">
          <p className="e" style={st("color: #ffd23f")}>Anfrage angekommen</p>
          <h1 className="x" style={st("margin-top: 16px; font-size: clamp(3.4rem, 12vw, 12rem); color: #ffd23f")}>Vielen Dank.</h1>
          <p style={st("margin: 24px 0 0; max-width: 30em; font-size: clamp(1.15rem, 1.6vw, 1.4rem)")}>
            Ihre Anfrage liegt beim Büro Emilian Leber. Sie müssen nichts weiter tun.
          </p>
        </div>
      </section>
      <section style={st("padding: clamp(56px, 7vw, 110px) 0 clamp(80px, 10vw, 150px)")}>
        <div className="w">
          <div className="kap">
            <span>01</span>
            <span>So geht es weiter</span>
          </div>
          <ol style={st("list-style: none; margin: clamp(32px, 4vw, 56px) 0 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr)); gap: clamp(32px, 4vw, 64px)")}>
            {SCHRITTE.map(([t, text], i) => (
              <li key={t}>
                <span className="x" style={st("font-size: clamp(3rem, 5vw, 4.6rem); color: var(--f)")}>{String(i + 1).padStart(2, "0")}</span>
                <h2 className="h" style={st("margin-top: 10px; font-size: 1.7rem")}>{t}</h2>
                <p style={st("margin: 10px 0 0; max-width: 24em; font-size: 1.1rem")}>{text}</p>
              </li>
            ))}
          </ol>
          <div style={st("display: flex; flex-wrap: wrap; gap: 12px; margin-top: clamp(40px, 5vw, 72px)")}>
            <Link className="b" to="/" style={st("background: #111; color: #fff")}>Zur Startseite</Link>
            <Link className="b" to="/referenzen" style={st("border: 2px solid #111")}>Referenzen ansehen</Link>
          </div>
        </div>
      </section>
    </Seite>
  );
}
