import Seite from "@/s27/Seite";
import Held from "@/s27/Held";
import { st } from "@/s27/st";
import Anfrage from "@/s27/Anfrage";
import Stimmen from "@/s27/teile/Stimmen";
import { FAELLE, WEITERE, type Referenz } from "@/s27/daten/referenzen";

/** Logos oben. Aufträge ohne Foto zeigen ihr Logo weiter unten, deshalb hier nicht noch einmal. */
const LOGOS = [...FAELLE.filter((r) => r.bild), ...WEITERE].filter((r) => r.logo);

/** Angaben unter dem Namen: Ort, Jahr, Format. */
const angaben = (r: Referenz) => [r.ort, String(r.jahr), r.format].filter(Boolean).join(" · ");

export default function Referenzen() {
  return (
    <Seite pfad="/referenzen" farbe="#2438ff">
      <Held
        bild="/b27/firma.jpg"
        alt="Emilian Leber auf der Bühne neben einem Gast am Tisch"
        titel="Wer ihn gebucht hat."
        text="Konzerne, Mittelstand, Städte und Bühnen in Bayern. Mit den Aufträgen dahinter und dem, was Gastgeber danach schreiben."
        zweit={["/firmenfeiern", "Für Firmenfeiern"]}
      />

      <section aria-label="Kunden" style={st("padding: clamp(56px, 7vw, 110px) 0 clamp(40px, 5vw, 72px)")}>
        <div className="w">
          <div className="kap rv">
            <span>01</span>
            <span>Kunden</span>
          </div>
          <h2 className="x rv" style={st("margin-top: clamp(28px, 4vw, 56px); font-size: clamp(3rem, 9.4vw, 9.4rem); color: var(--f)")}>
            Für wen er gezaubert hat
          </h2>
          <ul className="rv" style={st("list-style: none; margin: clamp(36px, 5vw, 72px) 0 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(min(150px, 42%), 1fr)); gap: clamp(28px, 4vw, 56px) clamp(24px, 3vw, 48px); align-items: center")}>
            {LOGOS.map((r) => (
              <li key={r.name} style={st("height: 76px")}>
                <img src={r.logo} alt={r.name} loading="lazy" style={st("display: block; width: 100%; height: 100%; object-fit: contain; mix-blend-mode: multiply")} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="auftraege" style={st("padding: clamp(56px, 7vw, 110px) 0")}>
        <div className="w">
          <div className="kap rv">
            <span>02</span>
            <span>Aufträge</span>
          </div>
          <h2 className="h rv" style={st("margin-top: clamp(28px, 4vw, 56px); font-size: clamp(2.1rem, 4.6vw, 3.9rem); max-width: 15em")}>
            Sechs Abende, sechs verschiedene Aufgaben.
          </h2>
          <div style={st("display: flex; flex-direction: column; gap: clamp(56px, 8vw, 120px); margin-top: clamp(48px, 6vw, 96px)")}>
            {FAELLE.map((r, i) => (
              <article key={r.name} className="rv" style={st(`display: flex; flex-wrap: wrap; gap: clamp(28px, 5vw, 80px); align-items: center; flex-direction: ${i % 2 ? "row-reverse" : "row"}`)}>
                <div style={st("flex: 5 1 340px; min-width: 0")}>
                  {r.bild ? (
                    <img src={r.bild} alt={`${r.name}: ${r.zeile}`} loading="lazy" style={st(`display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; object-position: ${r.bildLage ?? "center"}; border-radius: 18px`)} />
                  ) : (
                    <div style={st("display: flex; align-items: center; justify-content: center; aspect-ratio: 4 / 3; border-radius: 18px; background: #fff; padding: 14%")}>
                      {r.logo && <img src={r.logo} alt="" loading="lazy" style={st("max-width: 100%; max-height: 100%; object-fit: contain")} />}
                    </div>
                  )}
                </div>
                <div style={st("flex: 6 1 380px; min-width: 0")}>
                  <p className="e" style={st("color: var(--f)")}>{r.zeile}</p>
                  <h3 className="x" style={st("margin-top: 12px; font-size: clamp(2.4rem, 5vw, 4.6rem)")}>{r.name}</h3>
                  <p className="m" style={st("margin: 10px 0 0; font-size: 16px")}>{angaben(r)}</p>
                  <p style={st("margin: 20px 0 0; max-width: 34em; font-size: 1.15rem")}>{r.text}</p>
                  {r.zitat && (
                    <blockquote style={st("margin: 26px 0 0; padding: 0; max-width: 32em")}>
                      <p className="h" style={st("font-size: 1.45rem; line-height: 1.25")}>„{r.zitat}“</p>
                      <footer className="m" style={st("margin-top: 10px; font-size: 15px")}>{r.zitatVon} · Google-Rezension</footer>
                    </blockquote>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="weitere" style={st("padding: clamp(56px, 7vw, 110px) 0 clamp(80px, 10vw, 150px)")}>
        <div className="w">
          <div className="kap rv">
            <span>03</span>
            <span>Weitere Auftritte</span>
          </div>
          <h2 className="x rv" style={st("margin-top: clamp(28px, 4vw, 56px); font-size: clamp(3rem, 8.4vw, 8.4rem); color: var(--f)")}>Und außerdem</h2>
          <ul style={st("list-style: none; margin: clamp(36px, 5vw, 72px) 0 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(min(300px, 100%), 1fr)); gap: clamp(32px, 4vw, 56px) clamp(28px, 4vw, 64px)")}>
            {WEITERE.map((r) => (
              <li key={r.name} className="rv">
                <h3 className="h" style={st("font-size: 1.6rem")}>{r.name}</h3>
                <p className="e" style={st("margin-top: 8px; color: var(--f)")}>{r.zeile}</p>
                <p style={st("margin: 10px 0 0")}>{r.text}</p>
                <p className="m" style={st("margin: 8px 0 0; font-size: 15px")}>{angaben(r)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Stimmen nr="04" welche={["lehmann", "weiss", "schuermann", "rass", "poellinger", "senftl", "pruitti", "roehrl", "christina", "petra", "zeitler", "baumann", "duerr", "aberle"]} />
      <Anfrage nr="05" titel="Wann wird gefeiert?" anlass="Firmenfeier" />
    </Seite>
  );
}
