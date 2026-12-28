import type { ReactNode } from "react";
import Seite from "./Seite";
import Held from "./Held";
import { st } from "./st";
import Anfrage from "./Anfrage";
import Frage from "./Frage";
import Stimmen from "./teile/Stimmen";
import type { FormatText } from "./daten/formate";

type Block = "kurz" | "nutzen" | "ablauf" | "passt";

interface Props {
  pfad: string;
  farbe: string;
  d: FormatText;
  /** Reihenfolge der vier Inhaltsblöcke, je Seite anders. */
  folge: Block[];
  held: { bild: string; alt: string; lage?: string };
  /** Bild neben dem Einstiegstext. */
  bild: { src: string; alt: string; lage?: string };
  /** Breites Bild im Ablauf-Block (optional). */
  breit?: { src: string; alt: string; lage?: string };
  /** Welcher Block auf dunklem bzw. farbigem Grund steht. */
  dunkel: Block;
  farbig: Block;
  zweit?: [string, string];
  anlass?: string;
}

const nr = (i: number) => String(i + 1).padStart(2, "0");

/** Handgebaute Format-Seiten (Messe, Moderation, Comedy): gleiche Bausteine, je Seite andere Folge, Farbe und Gewichtung. */
export default function FormatSeite({ pfad, farbe, d, folge, held, bild, breit, dunkel, farbig, zweit, anlass }: Props) {
  const grund = (b: Block) =>
    b === dunkel ? "background: #111; color: #fff; " : b === farbig ? "background: var(--f); color: #fff; " : "";
  const akzent = (b: Block) => (b === dunkel || b === farbig ? "#ffd23f" : "var(--f)");
  const kopf = (b: Block, i: number, label: string) => (
    <div className="kap rv">
      <span>{nr(i)}</span>
      <span>{label}</span>
    </div>
  );

  const bloecke: Record<Block, (i: number) => ReactNode> = {
    kurz: (i) => (
      <section key="kurz" id="kurz" style={st(`${grund("kurz")}padding: clamp(56px, 7vw, 110px) 0`)}>
        <div className="w">
          {kopf("kurz", i, "Kurz gesagt")}
          <div style={st("display: flex; flex-wrap: wrap; gap: clamp(28px, 5vw, 80px); align-items: center; margin-top: clamp(28px, 4vw, 56px)")}>
            <div className="rv" style={st("flex: 6 1 380px; min-width: 0")}>
              <h2 className="h" style={st("font-size: clamp(2.1rem, 4.6vw, 3.9rem); max-width: 13em")}>{d.kurzTitel}</h2>
              {d.kurz.map((a) => (
                <p key={a} style={st("margin: 20px 0 0; max-width: 34em; font-size: 1.15rem; line-height: 1.6")}>{a}</p>
              ))}
              <a className="b" href="#anfrage" style={st(`margin-top: 28px; background: ${grund("kurz") ? "#ffd23f" : "var(--f)"}; color: ${grund("kurz") ? "#111" : "#fff"}`)}>Termin anfragen</a>
            </div>
            <img className="rv" src={bild.src} alt={bild.alt} loading="lazy" style={st(`flex: 5 1 320px; min-width: 0; width: 100%; aspect-ratio: 4 / 5; max-height: 620px; object-fit: cover; object-position: ${bild.lage ?? "center"}; border-radius: 18px`)} />
          </div>
        </div>
      </section>
    ),
    nutzen: (i) => (
      <section key="nutzen" id="nutzen" style={st(`${grund("nutzen")}padding: clamp(72px, 9vw, 130px) 0`)}>
        <div className="w">
          {kopf("nutzen", i, "Was es bringt")}
          <h2 className="x rv" style={st(`margin-top: clamp(28px, 4vw, 56px); font-size: clamp(3rem, 9.4vw, 9.4rem); color: ${akzent("nutzen")}`)}>{d.nutzenTitel}</h2>
          <ul style={st(`list-style: none; margin: clamp(36px, 5vw, 72px) 0 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(${d.nutzen.length % 3 === 0 ? 340 : 440}px, 100%), 1fr)); gap: clamp(36px, 5vw, 64px) clamp(32px, 6vw, 96px)`)}>
            {d.nutzen.map((n, k) => (
              <li key={n.t} className="rv" style={st("display: flex; gap: clamp(16px, 2vw, 28px); align-items: baseline")}>
                <span className="x" style={st(`flex: none; font-size: clamp(2.4rem, 4vw, 3.6rem); color: ${akzent("nutzen")}`)}>{nr(k)}</span>
                <div>
                  <h3 className="h" style={st("font-size: 1.7rem")}>{n.t}</h3>
                  <p style={st("margin: 10px 0 0; max-width: 26em; font-size: 1.1rem")}>{n.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    ),
    ablauf: (i) => (
      <section key="ablauf" id="ablauf" style={st(`${grund("ablauf")}padding: clamp(72px, 9vw, 130px) 0`)}>
        <div className="w">
          {kopf("ablauf", i, "Ablauf")}
          <div style={st("display: flex; flex-wrap: wrap; gap: clamp(28px, 5vw, 80px); margin-top: clamp(28px, 4vw, 56px)")}>
            <div className="rv" style={st("flex: 5 1 320px; min-width: 0")}>
              <h2 className="x" style={st(`font-size: clamp(3rem, 6.4vw, 6.4rem); color: ${akzent("ablauf")}`)}>{d.ablaufTitel}</h2>
              {breit && <img src={breit.src} alt={breit.alt} loading="lazy" style={st(`display: block; width: 100%; aspect-ratio: 3 / 2; object-fit: cover; object-position: ${breit.lage ?? "center"}; border-radius: 18px; margin-top: clamp(28px, 4vw, 48px)`)} />}
            </div>
            <ol className="rv" style={st("flex: 6 1 380px; min-width: 0; list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: clamp(28px, 3.5vw, 44px)")}>
              {d.ablauf.map((s, k) => (
                <li key={s.t}>
                  <p className="e" style={st(`color: ${akzent("ablauf")}`)}>Schritt {k + 1}</p>
                  <h3 className="h" style={st("margin-top: 8px; font-size: clamp(1.6rem, 2.4vw, 2.1rem)")}>{s.t}</h3>
                  <p style={st("margin: 10px 0 0; max-width: 30em; font-size: 1.1rem")}>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    ),
    passt: (i) => (
      <section key="passt" id="passt" style={st(`${grund("passt")}padding: clamp(72px, 9vw, 130px) 0`)}>
        <div className="w">
          {kopf("passt", i, "Wofür es passt")}
          <h2 className="h rv" style={st("margin-top: clamp(28px, 4vw, 56px); font-size: clamp(2.1rem, 4.6vw, 3.9rem); max-width: 14em")}>{d.passtTitel}</h2>
          <ul className="rv" style={st("list-style: none; margin: clamp(28px, 4vw, 48px) 0 0; padding: 0; display: flex; flex-wrap: wrap; gap: 6px clamp(20px, 3vw, 44px)")}>
            {d.passt.map((p) => (
              <li key={p} className="x" style={st(`font-size: clamp(2rem, 4.4vw, 4rem); line-height: 1.15; color: ${akzent("passt")}`)}>{p}</li>
            ))}
          </ul>
        </div>
      </section>
    ),
  };

  const n = folge.length;
  return (
    <Seite pfad={pfad} farbe={farbe}>
      <Held bild={held.bild} alt={held.alt} bildLage={held.lage} titel={d.heldTitel} text={d.heldText} zweit={zweit} />
      {folge.map((b, i) => bloecke[b](i))}
      <Stimmen nr={nr(n)} />
      <section id="fragen" style={st("padding: clamp(56px, 7vw, 110px) 0 clamp(80px, 10vw, 150px)")}>
        <div className="w">
          <div className="kap rv">
            <span>{nr(n + 1)}</span>
            <span>Häufige Fragen</span>
          </div>
        </div>
        <div className="w" style={st("display: flex; flex-wrap: wrap; gap: clamp(24px, 5vw, 80px); margin-top: clamp(28px, 4vw, 56px)")}>
          <h2 className="h rv" style={st("flex: 4 1 280px; font-size: clamp(2.1rem, 4.6vw, 3.9rem)")}>Gut zu wissen.</h2>
          <div className="rv" style={st("flex: 7 1 420px; min-width: 0")}>
            {d.fragen.map((f) => (
              <Frage key={f.q} q={f.q} a={f.a} />
            ))}
          </div>
        </div>
      </section>
      <Anfrage nr={nr(n + 2)} titel={d.anfrageTitel} anlass={anlass} />
    </Seite>
  );
}
