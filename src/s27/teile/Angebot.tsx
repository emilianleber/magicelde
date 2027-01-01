/* Gemeinsamer Abschnitt, steht auf: firmenfeier, zauberer-regensburg, zauberer-sommerfest, show-planer, geburtstag, buehnenshow */
import { st } from "@/s27/st";
import { BILDER, type Bild } from "@/s27/daten/bilder";

export default function Angebot({ nr, bild = "firma" }: { nr?: string; bild?: Bild }) {
  return (
    <section id="angebot" style={st("background: var(--f); color: #fff; padding: clamp(64px, 8vw, 120px) 0 clamp(72px, 9vw, 130px)")}>
      <div className="w">
        <div className="kap rv">
          <span>{nr}</span>
          <span>Formate</span>
        </div>
        {" "}
        <div style={st("display: flex; flex-wrap: wrap; gap: clamp(28px, 5vw, 72px); margin-top: clamp(28px, 4vw, 56px)")}>
          <div style={st("flex: 7 1 460px; min-width: 0")}>
            <h2 className="x rv" style={st("font-size: clamp(3rem, 7.4vw, 7.4rem); color: #ffd23f")}>Am Tisch, auf der Bühne oder beides</h2>
            {" "}
            <div style={st("margin-top: clamp(28px, 4vw, 48px); display: flex; flex-direction: column; gap: 10px")}>
              <div className="pk rv">
                <h3 className="h" style={st("font-size: 1.6rem")}>Close-up</h3>
                <p style={st("margin: 0; font-weight: 700; color: #ffd23f")}>Dauer nach Gästezahl</p>
                <p style={st("margin: 0; font-size: 17px")}>Emilian geht von Tisch zu Tisch und von Gruppe zu Gruppe. Ohne Bühne, ohne Technik.</p>
              </div>
              {" "}
              <div className="pk rv">
                <h3 className="h" style={st("font-size: 1.6rem")}>Bühnenshow</h3>
                <p style={st("margin: 0; font-weight: 700; color: #ffd23f")}>15, 30 oder 45 Minuten</p>
                <p style={st("margin: 0; font-size: 17px")}>Ein fester Programmpunkt für alle im Raum. Gäste dürfen mit auf die Bühne, niemand muss.</p>
              </div>
              {" "}
              <div className="pk rv">
                <h3 className="h" style={st("font-size: 1.6rem")}>Beides</h3>
                <p style={st("margin: 0; font-weight: 700; color: #ffd23f")}>Close-up und Show</p>
                <p style={st("margin: 0; font-size: 17px")}>Erst im Kleinen beim Empfang, später das Finale für alle. So bekommt jeder etwas mit.</p>
              </div>
            </div>
            {" "}
            <a className="b rv" href="#anfrage" style={st("margin-top: 32px; background: #ffd23f; color: #111")}>
              Termin anfragen
              <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18">
                <path d="M4 10h11M10.5 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" />
              </svg>
            </a>
          </div>
          {" "}
          <div className="zv rv" style={st("flex: 4 1 300px; min-height: 360px; border-radius: 18px; overflow: hidden")}>
            <img src={BILDER[bild].src} alt={BILDER[bild].alt} style={st(`display: block; width: 100%; height: 100%; object-fit: cover; object-position: ${BILDER[bild].lage}`)} />
          </div>
        </div>
      </div>
    </section>
  );
}
