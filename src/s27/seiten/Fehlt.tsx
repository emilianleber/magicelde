import { Link, useLocation } from "react-router-dom";
import Seite from "@/s27/Seite";
import { st } from "@/s27/st";

const ZIELE: [string, string][] = [
  ["/hochzeit", "Hochzeit"],
  ["/firmenfeiern", "Firmenfeier"],
  ["/zauberer-weihnachtsfeier", "Weihnachtsfeier"],
  ["/magic-dinner", "Magic Dinner"],
  ["/kontakt", "Kontakt"],
];

/** 404: Seite nicht gefunden. */
export default function Fehlt() {
  const { pathname } = useLocation();
  return (
    <Seite pfad={pathname} titel="Seite nicht gefunden | Emilian Leber" noindex>
      <section style={st("background: #111; color: #fff; margin: 10px clamp(8px, 1.4vw, 20px) 0; border-radius: 28px; padding: clamp(64px, 9vw, 140px) 0")}>
        <div className="w">
          <p className="e" style={st("color: #ffd23f")}>Fehler 404</p>
          <h1 className="x" style={st("margin-top: 16px; font-size: clamp(3.2rem, 11vw, 11rem); color: #ffd23f")}>Verschwunden.</h1>
          <p style={st("margin: 24px 0 0; max-width: 30em; font-size: clamp(1.15rem, 1.6vw, 1.4rem)")}>
            Diese Seite gibt es nicht oder nicht mehr. Hier geht es weiter:
          </p>
          <div style={st("display: flex; flex-wrap: wrap; gap: 12px; margin-top: 28px")}>
            <Link className="b" to="/" style={st("background: #ffd23f; color: #111")}>Zur Startseite</Link>
            {ZIELE.map(([p, l]) => (
              <Link key={p} className="b" to={p} style={st("border: 2px solid #fff; color: #fff")}>{l}</Link>
            ))}
          </div>
        </div>
      </section>
      <div style={st("height: clamp(56px, 7vw, 110px); background: #f4efe4")} />
    </Seite>
  );
}
