import type { ReactNode } from "react";
import Seite from "./Seite";
import { st } from "./st";

interface Props {
  pfad: string;
  titel: string;
  beschreibung: string;
  ueberschrift: string;
  stand: string;
  children: ReactNode;
}

/** Rahmen für Impressum, Datenschutz und AGB: ruhige Lesespalte, Wortlaut unverändert. */
export default function Rechtstext({ pfad, titel, beschreibung, ueberschrift, stand, children }: Props) {
  return (
    <Seite pfad={pfad} titel={titel} beschreibung={beschreibung}>
      <header style={st("padding: clamp(56px, 8vw, 120px) 0 0")}>
        <div className="w">
          <p className="e" style={st("color: var(--f)")}>Rechtliches · {stand}</p>
          <h1 className="x" style={st("margin-top: 16px; font-size: clamp(2.6rem, 8vw, 7.4rem); overflow-wrap: anywhere")}>{ueberschrift}</h1>
        </div>
      </header>
      <section style={st("padding: clamp(40px, 5vw, 72px) 0 clamp(80px, 10vw, 150px)")}>
        <div className="w">
          <div className="recht">{children}</div>
        </div>
      </section>
    </Seite>
  );
}
