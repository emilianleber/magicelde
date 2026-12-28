/* Gemeinsamer Abschnitt, steht auf: firmenfeier, weihnachtsfeier, zauberer-regensburg, geburtstag, close-up, buehnenshow */
import { st } from "@/s27/st";

export default function Buchung({ nr }: { nr?: string }) {
  return (
    <section id="buchung" style={st("padding-bottom: clamp(80px, 10vw, 150px)")}>
      <div className="w">
        <div className="kap rv">
          <span>{nr}</span>
          <span>Ablauf</span>
        </div>
        {" "}
        <h2 className="h rv" style={st("margin-top: clamp(28px, 4vw, 56px); font-size: clamp(2.1rem, 4.6vw, 3.9rem)")}>Von der Anfrage bis zum Applaus.</h2>
        {" "}
        <ol style={st("list-style: none; margin: clamp(32px, 4vw, 56px) 0 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr)); gap: clamp(20px, 3vw, 40px)")}>
          <li className="rv">
            <span className="x" style={st("display: block; font-size: clamp(5rem, 9vw, 8.5rem); color: var(--f)")}>1</span>
            <p style={st("margin: 14px 0 0; font-size: 17px")}>
              <b>Anfrage.</b>
              {" Datum, Ort und Anlass genügen. Das Büro meldet sich mit einem Termin fürs Telefonat."}
            </p>
          </li>
          <li className="rv">
            <span className="x" style={st("display: block; font-size: clamp(5rem, 9vw, 8.5rem); color: var(--f)")}>2</span>
            <p style={st("margin: 14px 0 0; font-size: 17px")}>
              <b>Erstgespräch.</b>
              {" Zwanzig Minuten am Telefon mit Emilian. Sie erzählen, er macht Vorschläge."}
            </p>
          </li>
          <li className="rv">
            <span className="x" style={st("display: block; font-size: clamp(5rem, 9vw, 8.5rem); color: var(--f)")}>3</span>
            <p style={st("margin: 14px 0 0; font-size: 17px")}>
              <b>Angebot.</b>
              {" Ein fester Preis, schriftlich, mit allem aus dem Gespräch."}
            </p>
          </li>
          <li className="rv">
            <span className="x" style={st("display: block; font-size: clamp(5rem, 9vw, 8.5rem); color: var(--f)")}>4</span>
            <p style={st("margin: 14px 0 0; font-size: 17px")}>
              <b>Der Abend.</b>
              {" Emilian ist früh da, stimmt sich mit Location und DJ ab und spielt."}
            </p>
          </li>
        </ol>
      </div>
    </section>
  );
}
