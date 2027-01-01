/* Gemeinsamer Abschnitt, steht auf: firmenfeier, zauberer-regensburg */
import { st } from "@/s27/st";
import { BILDER, type Bild } from "@/s27/daten/bilder";

export default function Momente({ nr, bilder = ["raum", "dinnerraum", "buehne"] }: { nr?: string; bilder?: readonly [Bild, Bild, Bild] }) {
  return (
    <section id="momente" style={st("padding-bottom: clamp(80px, 10vw, 150px)")}>
      <div className="w">
        <div className="kap rv">
          <span>{nr}</span>
          <span>Momente</span>
        </div>
        {" "}
        <h2 className="x rv" style={st("margin-top: clamp(28px, 4vw, 56px); font-size: clamp(3.2rem, 11.4vw, 11.4rem); color: var(--f)")}>
          Momente, die verbinden
        </h2>
        {" "}
        <div style={st("display: flex; flex-direction: column; gap: clamp(40px, 6vw, 96px); margin-top: clamp(40px, 6vw, 88px)")}>
          <div className="zq rv" style={st("display: flex; flex-direction: row; align-items: center; gap: clamp(24px, 5vw, 80px)")}>
            <div className="zv" style={st("flex: 6 1 0; min-width: 0; width: 100%; aspect-ratio: 4 / 3; border-radius: 18px; overflow: hidden")}>
              <img src={BILDER[bilder[0]].src} alt={BILDER[bilder[0]].alt} style={st(`display: block; width: 100%; height: 100%; object-fit: cover; object-position: ${BILDER[bilder[0]].lage}`)} />
            </div>
            {" "}
            <div style={st("flex: 5 1 0; min-width: 0")}>
              <span className="x" style={st("display: block; font-size: clamp(2.4rem, 3.4vw, 3.2rem); color: var(--f)")}>01</span>
              <h3 className="x" style={st("margin-top: 14px; font-size: clamp(2.6rem, 4.8vw, 4.6rem)")}>Erst Stille, dann Gelächter</h3>
              <p style={st("margin: 18px 0 0; max-width: 26em; font-size: 1.15rem")}>
                Es passiert direkt vor den Augen Ihrer Gäste, oft in ihren eigenen Händen. Einen Atemzug lang sagt niemand etwas. Dann lacht der ganze Tisch.
              </p>
            </div>
          </div>
          {" "}
          <div className="zq rv" style={st("display: flex; flex-direction: row-reverse; align-items: center; gap: clamp(24px, 5vw, 80px)")}>
            <div className="zv" style={st("flex: 6 1 0; min-width: 0; width: 100%; aspect-ratio: 4 / 3; border-radius: 18px; overflow: hidden")}>
              <img src={BILDER[bilder[1]].src} alt={BILDER[bilder[1]].alt} style={st(`display: block; width: 100%; height: 100%; object-fit: cover; object-position: ${BILDER[bilder[1]].lage}`)} />
            </div>
            {" "}
            <div style={st("flex: 5 1 0; min-width: 0")}>
              <span className="x" style={st("display: block; font-size: clamp(2.4rem, 3.4vw, 3.2rem); color: var(--f)")}>02</span>
              <h3 className="x" style={st("margin-top: 14px; font-size: clamp(2.6rem, 4.8vw, 4.6rem)")}>Kollegen auf der Bühne</h3>
              <p style={st("margin: 18px 0 0; max-width: 26em; font-size: 1.15rem")}>
                Wer möchte, macht mit. Niemand wird vorgeführt, und genau deshalb melden sich so viele freiwillig.
              </p>
            </div>
          </div>
          {" "}
          <div className="zq rv" style={st("display: flex; flex-direction: row; align-items: center; gap: clamp(24px, 5vw, 80px)")}>
            <div className="zv" style={st("flex: 6 1 0; min-width: 0; width: 100%; aspect-ratio: 4 / 3; border-radius: 18px; overflow: hidden")}>
              <img src={BILDER[bilder[2]].src} alt={BILDER[bilder[2]].alt} style={st(`display: block; width: 100%; height: 100%; object-fit: cover; object-position: ${BILDER[bilder[2]].lage}`)} />
            </div>
            {" "}
            <div style={st("flex: 5 1 0; min-width: 0")}>
              <span className="x" style={st("display: block; font-size: clamp(2.4rem, 3.4vw, 3.2rem); color: var(--f)")}>03</span>
              <h3 className="x" style={st("margin-top: 14px; font-size: clamp(2.6rem, 4.8vw, 4.6rem)")}>Gesprächsstoff für Montag</h3>
              <p style={st("margin: 18px 0 0; max-width: 26em; font-size: 1.15rem")}>
                „Wie hat er das gemacht?“ wird am nächsten Arbeitstag in der Kaffeeküche weiterdiskutiert.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
