/* Gemeinsamer Abschnitt, steht auf: v6, hochzeit, firmenfeier, weihnachtsfeier, zauberer-regensburg, geburtstag, close-up, buehnenshow, ueber-mich */
import { st } from "@/s27/st";
import Zahl from "@/s27/teile/Zahl";

export default function Kuenstler({ nr }: { nr?: string }) {
  return (
    <section id="kuenstler" className="s">
      <div className="w" style={st("margin-bottom: clamp(32px, 5vw, 72px)")}>
        <div className="kap rv">
          <span>{nr}</span>
          <span>Über Emilian</span>
        </div>
      </div>
      {" "}
      <div className="w" style={st("display: flex; flex-wrap: wrap; gap: clamp(28px, 5vw, 80px); align-items: center")}>
        <div className="rv" style={st("flex: 4 1 320px; position: relative")}>
          <div className="ph zv" style={st("aspect-ratio: 4 / 5")}>
            <img src="/b27/raum.jpg" alt="Emilian Leber steht vor voll besetzten Tischen, die Gäste schauen gespannt zu und lächeln" style={st("object-position: 38% 40%")} />
          </div>
        </div>
        {" "}
        <div className="rv" style={st("flex: 6 1 400px")}>
          <h2 className="h" style={st("font-size: clamp(2.1rem, 4.6vw, 3.9rem)")}>Ein Zauberer, mit dem man gern am Tisch sitzt.</h2>
          {" "}
          <p style={st("margin: 20px 0 0; max-width: 34em")}>
            Emilian Leber kommt aus Regensburg. Er zaubert ohne Frack und Zylinder, dafür mit viel Humor und immer mitten unter den Leuten. Wer mitmachen möchte, macht mit. Vorgeführt wird bei ihm niemand.
          </p>
          {" "}
          <p style={st("margin: 14px 0 0; max-width: 34em")}>
            {"Zweimal stand er im Finale einer TV-Talentshow, sein eigenes Magic Dinner im Wald & Wiese läuft im dritten Jahr."}
          </p>
          {" "}
          <dl style={st("margin: 30px 0 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px clamp(16px, 3vw, 40px); max-width: 36em")}>
            <div>
              <dd className="x" style={st("margin: 0; font-size: clamp(3rem, 5.4vw, 5rem); color: var(--f)")}><Zahl wert={5} nach={1} /></dd>
              <dt style={st("margin-top: 8px; font-size: 15px; font-weight: 650")}>Sterne bei Google</dt>
            </div>
            <div>
              <dd className="x" style={st("margin: 0; font-size: clamp(3rem, 5.4vw, 5rem); color: var(--f)")}><Zahl wert={2} hinten="×" /></dd>
              <dt style={st("margin-top: 8px; font-size: 15px; font-weight: 650")}>TV-Finalist</dt>
            </div>
            <div>
              <dd className="x" style={st("margin: 0; font-size: clamp(3rem, 5.4vw, 5rem); color: var(--f)")}><Zahl wert={300} /></dd>
              <dt style={st("margin-top: 8px; font-size: 15px; font-weight: 650")}>ausverkaufte Plätze im eigenen Magic Dinner</dt>
            </div>
          </dl>
          {" "}
          <div style={st("display: flex; flex-wrap: wrap; align-items: center; gap: 20px 40px; margin-top: 34px")}>
            <span className="e">Bekannt aus</span>
            {" "}
            <img src="/b27/l-greatest-talent.png" alt="The Greatest Talent" style={st("height: 60px; width: auto")} />
            {" "}
            <img src="/b27/l-turmtheater.png" alt="Turmtheater Regensburg" style={st("height: 44px; width: auto; border-radius: 4px")} />
            {" "}
            <img src="/b27/l-wald-wiese.png" alt={"Wald & Wiese"} style={st("height: 22px; width: auto; mix-blend-mode: multiply")} />
            {" "}
            <img src="/b27/l-talents.png" alt="Talents of Magic" style={st("height: 52px; width: auto; border-radius: 6px")} />
            {" "}
            <img src="/b27/l-tva.png" alt="TVA Fernsehen für Ostbayern" style={st("height: 60px; width: auto")} />
            {" "}
            <img src="/b27/l-mittelbayerische.png" alt="Mittelbayerische" style={st("height: 24px; width: auto")} />
            {" "}
            <img src="/b27/l-idowa.png" alt="idowa" style={st("height: 34px; width: auto")} />
          </div>
        </div>
      </div>
      {" "}
      <div className="w">
        <ol className="aw" style={st("list-style: none; margin: clamp(32px, 4vw, 56px) 0 0; padding: clamp(36px, 5vw, 72px) clamp(12px, 2vw, 28px); background: #111; color: #fff; border-radius: 28px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr)); gap: clamp(20px, 2vw, 28px)")}>
          <li className="rv" style={st("position: relative; aspect-ratio: 300 / 256; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 0 24%")}>
            <svg aria-hidden="true" viewBox="0 0 300 256" fill="currentColor" style={st("position: absolute; inset: 0; width: 100%; height: 100%; color: #ffd23f")}>
              <g>
                <path d="M111.7 233.2A112 112 0 0 1 115.4 21.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                <ellipse cx="104.7" cy="240.2" rx="15.0" ry="5.6" transform="rotate(-196.0 104.7 240.2)" />
                <ellipse cx="111.4" cy="223.5" rx="15.0" ry="5.6" transform="rotate(-120.0 111.4 223.5)" />
                <ellipse cx="80.3" cy="226.9" rx="14.5" ry="5.4" transform="rotate(-182.8 80.3 226.9)" />
                <ellipse cx="90.6" cy="212.2" rx="14.5" ry="5.4" transform="rotate(-106.8 90.6 212.2)" />
                <ellipse cx="59.5" cy="208.3" rx="13.9" ry="5.2" transform="rotate(-169.6 59.5 208.3)" />
                <ellipse cx="73.0" cy="196.4" rx="13.9" ry="5.2" transform="rotate(-93.6 73.0 196.4)" />
                <ellipse cx="43.6" cy="185.6" rx="13.4" ry="5.0" transform="rotate(-156.4 43.6 185.6)" />
                <ellipse cx="59.4" cy="177.0" rx="13.4" ry="5.0" transform="rotate(-80.4 59.4 177.0)" />
                <ellipse cx="33.2" cy="159.7" rx="12.9" ry="4.8" transform="rotate(-143.2 33.2 159.7)" />
                <ellipse cx="50.6" cy="155.0" rx="12.9" ry="4.8" transform="rotate(-67.2 50.6 155.0)" />
                <ellipse cx="29.1" cy="132.2" rx="12.4" ry="4.6" transform="rotate(-130.0 29.1 132.2)" />
                <ellipse cx="47.1" cy="131.6" rx="12.4" ry="4.6" transform="rotate(-54.0 47.1 131.6)" />
                <ellipse cx="31.3" cy="104.5" rx="11.9" ry="4.4" transform="rotate(-116.8 31.3 104.5)" />
                <ellipse cx="49.0" cy="108.0" rx="11.9" ry="4.4" transform="rotate(-40.8 49.0 108.0)" />
                <ellipse cx="39.8" cy="78.0" rx="11.3" ry="4.2" transform="rotate(-103.6 39.8 78.0)" />
                <ellipse cx="56.2" cy="85.5" rx="11.3" ry="4.2" transform="rotate(-27.6 56.2 85.5)" />
                <ellipse cx="54.1" cy="54.2" rx="10.8" ry="4.0" transform="rotate(-90.4 54.1 54.2)" />
                <ellipse cx="68.4" cy="65.2" rx="10.8" ry="4.0" transform="rotate(-14.4 68.4 65.2)" />
                <ellipse cx="73.5" cy="34.2" rx="10.3" ry="3.8" transform="rotate(-77.2 73.5 34.2)" />
                <ellipse cx="84.9" cy="48.2" rx="10.3" ry="3.8" transform="rotate(-1.2 84.9 48.2)" />
                <ellipse cx="97.0" cy="19.2" rx="9.7" ry="3.6" transform="rotate(-64.0 97.0 19.2)" />
                <ellipse cx="104.8" cy="35.4" rx="9.7" ry="3.6" transform="rotate(12.0 104.8 35.4)" />
                <ellipse cx="117.6" cy="20.8" rx="12" ry="4.6" transform="rotate(-16.8 117.6 20.8)" />
              </g>
              <g transform="translate(300 0) scale(-1 1)">
                <path d="M111.7 233.2A112 112 0 0 1 115.4 21.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                <ellipse cx="104.7" cy="240.2" rx="15.0" ry="5.6" transform="rotate(-196.0 104.7 240.2)" />
                <ellipse cx="111.4" cy="223.5" rx="15.0" ry="5.6" transform="rotate(-120.0 111.4 223.5)" />
                <ellipse cx="80.3" cy="226.9" rx="14.5" ry="5.4" transform="rotate(-182.8 80.3 226.9)" />
                <ellipse cx="90.6" cy="212.2" rx="14.5" ry="5.4" transform="rotate(-106.8 90.6 212.2)" />
                <ellipse cx="59.5" cy="208.3" rx="13.9" ry="5.2" transform="rotate(-169.6 59.5 208.3)" />
                <ellipse cx="73.0" cy="196.4" rx="13.9" ry="5.2" transform="rotate(-93.6 73.0 196.4)" />
                <ellipse cx="43.6" cy="185.6" rx="13.4" ry="5.0" transform="rotate(-156.4 43.6 185.6)" />
                <ellipse cx="59.4" cy="177.0" rx="13.4" ry="5.0" transform="rotate(-80.4 59.4 177.0)" />
                <ellipse cx="33.2" cy="159.7" rx="12.9" ry="4.8" transform="rotate(-143.2 33.2 159.7)" />
                <ellipse cx="50.6" cy="155.0" rx="12.9" ry="4.8" transform="rotate(-67.2 50.6 155.0)" />
                <ellipse cx="29.1" cy="132.2" rx="12.4" ry="4.6" transform="rotate(-130.0 29.1 132.2)" />
                <ellipse cx="47.1" cy="131.6" rx="12.4" ry="4.6" transform="rotate(-54.0 47.1 131.6)" />
                <ellipse cx="31.3" cy="104.5" rx="11.9" ry="4.4" transform="rotate(-116.8 31.3 104.5)" />
                <ellipse cx="49.0" cy="108.0" rx="11.9" ry="4.4" transform="rotate(-40.8 49.0 108.0)" />
                <ellipse cx="39.8" cy="78.0" rx="11.3" ry="4.2" transform="rotate(-103.6 39.8 78.0)" />
                <ellipse cx="56.2" cy="85.5" rx="11.3" ry="4.2" transform="rotate(-27.6 56.2 85.5)" />
                <ellipse cx="54.1" cy="54.2" rx="10.8" ry="4.0" transform="rotate(-90.4 54.1 54.2)" />
                <ellipse cx="68.4" cy="65.2" rx="10.8" ry="4.0" transform="rotate(-14.4 68.4 65.2)" />
                <ellipse cx="73.5" cy="34.2" rx="10.3" ry="3.8" transform="rotate(-77.2 73.5 34.2)" />
                <ellipse cx="84.9" cy="48.2" rx="10.3" ry="3.8" transform="rotate(-1.2 84.9 48.2)" />
                <ellipse cx="97.0" cy="19.2" rx="9.7" ry="3.6" transform="rotate(-64.0 97.0 19.2)" />
                <ellipse cx="104.8" cy="35.4" rx="9.7" ry="3.6" transform="rotate(12.0 104.8 35.4)" />
                <ellipse cx="117.6" cy="20.8" rx="12" ry="4.6" transform="rotate(-16.8 117.6 20.8)" />
              </g>
            </svg>
            <h3 className="x" style={st("position: relative; font-size: clamp(1.9rem, 2.4vw, 2.25rem); color: #ffd23f")}>Kreativpreis</h3>
            <p style={st("position: relative; margin: 8px 0 0; font-weight: 750; font-size: clamp(13.5px, 1.05vw, 15.5px); line-height: 1.25")}>
              Talents of Magic
              <span style={st("display: block; font-weight: 500; opacity: .8")}>Deutschlands bester Nachwuchskünstler</span>
            </p>
            <p className="x" style={st("position: relative; margin-top: 10px; font-size: clamp(1.7rem, 2.3vw, 2.2rem)")}>2024</p>
          </li>
          <li className="rv" style={st("position: relative; aspect-ratio: 300 / 256; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 0 24%")}>
            <svg aria-hidden="true" viewBox="0 0 300 256" fill="currentColor" style={st("position: absolute; inset: 0; width: 100%; height: 100%; color: #ffd23f")}>
              <g>
                <path d="M111.7 233.2A112 112 0 0 1 115.4 21.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                <ellipse cx="104.7" cy="240.2" rx="15.0" ry="5.6" transform="rotate(-196.0 104.7 240.2)" />
                <ellipse cx="111.4" cy="223.5" rx="15.0" ry="5.6" transform="rotate(-120.0 111.4 223.5)" />
                <ellipse cx="80.3" cy="226.9" rx="14.5" ry="5.4" transform="rotate(-182.8 80.3 226.9)" />
                <ellipse cx="90.6" cy="212.2" rx="14.5" ry="5.4" transform="rotate(-106.8 90.6 212.2)" />
                <ellipse cx="59.5" cy="208.3" rx="13.9" ry="5.2" transform="rotate(-169.6 59.5 208.3)" />
                <ellipse cx="73.0" cy="196.4" rx="13.9" ry="5.2" transform="rotate(-93.6 73.0 196.4)" />
                <ellipse cx="43.6" cy="185.6" rx="13.4" ry="5.0" transform="rotate(-156.4 43.6 185.6)" />
                <ellipse cx="59.4" cy="177.0" rx="13.4" ry="5.0" transform="rotate(-80.4 59.4 177.0)" />
                <ellipse cx="33.2" cy="159.7" rx="12.9" ry="4.8" transform="rotate(-143.2 33.2 159.7)" />
                <ellipse cx="50.6" cy="155.0" rx="12.9" ry="4.8" transform="rotate(-67.2 50.6 155.0)" />
                <ellipse cx="29.1" cy="132.2" rx="12.4" ry="4.6" transform="rotate(-130.0 29.1 132.2)" />
                <ellipse cx="47.1" cy="131.6" rx="12.4" ry="4.6" transform="rotate(-54.0 47.1 131.6)" />
                <ellipse cx="31.3" cy="104.5" rx="11.9" ry="4.4" transform="rotate(-116.8 31.3 104.5)" />
                <ellipse cx="49.0" cy="108.0" rx="11.9" ry="4.4" transform="rotate(-40.8 49.0 108.0)" />
                <ellipse cx="39.8" cy="78.0" rx="11.3" ry="4.2" transform="rotate(-103.6 39.8 78.0)" />
                <ellipse cx="56.2" cy="85.5" rx="11.3" ry="4.2" transform="rotate(-27.6 56.2 85.5)" />
                <ellipse cx="54.1" cy="54.2" rx="10.8" ry="4.0" transform="rotate(-90.4 54.1 54.2)" />
                <ellipse cx="68.4" cy="65.2" rx="10.8" ry="4.0" transform="rotate(-14.4 68.4 65.2)" />
                <ellipse cx="73.5" cy="34.2" rx="10.3" ry="3.8" transform="rotate(-77.2 73.5 34.2)" />
                <ellipse cx="84.9" cy="48.2" rx="10.3" ry="3.8" transform="rotate(-1.2 84.9 48.2)" />
                <ellipse cx="97.0" cy="19.2" rx="9.7" ry="3.6" transform="rotate(-64.0 97.0 19.2)" />
                <ellipse cx="104.8" cy="35.4" rx="9.7" ry="3.6" transform="rotate(12.0 104.8 35.4)" />
                <ellipse cx="117.6" cy="20.8" rx="12" ry="4.6" transform="rotate(-16.8 117.6 20.8)" />
              </g>
              <g transform="translate(300 0) scale(-1 1)">
                <path d="M111.7 233.2A112 112 0 0 1 115.4 21.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                <ellipse cx="104.7" cy="240.2" rx="15.0" ry="5.6" transform="rotate(-196.0 104.7 240.2)" />
                <ellipse cx="111.4" cy="223.5" rx="15.0" ry="5.6" transform="rotate(-120.0 111.4 223.5)" />
                <ellipse cx="80.3" cy="226.9" rx="14.5" ry="5.4" transform="rotate(-182.8 80.3 226.9)" />
                <ellipse cx="90.6" cy="212.2" rx="14.5" ry="5.4" transform="rotate(-106.8 90.6 212.2)" />
                <ellipse cx="59.5" cy="208.3" rx="13.9" ry="5.2" transform="rotate(-169.6 59.5 208.3)" />
                <ellipse cx="73.0" cy="196.4" rx="13.9" ry="5.2" transform="rotate(-93.6 73.0 196.4)" />
                <ellipse cx="43.6" cy="185.6" rx="13.4" ry="5.0" transform="rotate(-156.4 43.6 185.6)" />
                <ellipse cx="59.4" cy="177.0" rx="13.4" ry="5.0" transform="rotate(-80.4 59.4 177.0)" />
                <ellipse cx="33.2" cy="159.7" rx="12.9" ry="4.8" transform="rotate(-143.2 33.2 159.7)" />
                <ellipse cx="50.6" cy="155.0" rx="12.9" ry="4.8" transform="rotate(-67.2 50.6 155.0)" />
                <ellipse cx="29.1" cy="132.2" rx="12.4" ry="4.6" transform="rotate(-130.0 29.1 132.2)" />
                <ellipse cx="47.1" cy="131.6" rx="12.4" ry="4.6" transform="rotate(-54.0 47.1 131.6)" />
                <ellipse cx="31.3" cy="104.5" rx="11.9" ry="4.4" transform="rotate(-116.8 31.3 104.5)" />
                <ellipse cx="49.0" cy="108.0" rx="11.9" ry="4.4" transform="rotate(-40.8 49.0 108.0)" />
                <ellipse cx="39.8" cy="78.0" rx="11.3" ry="4.2" transform="rotate(-103.6 39.8 78.0)" />
                <ellipse cx="56.2" cy="85.5" rx="11.3" ry="4.2" transform="rotate(-27.6 56.2 85.5)" />
                <ellipse cx="54.1" cy="54.2" rx="10.8" ry="4.0" transform="rotate(-90.4 54.1 54.2)" />
                <ellipse cx="68.4" cy="65.2" rx="10.8" ry="4.0" transform="rotate(-14.4 68.4 65.2)" />
                <ellipse cx="73.5" cy="34.2" rx="10.3" ry="3.8" transform="rotate(-77.2 73.5 34.2)" />
                <ellipse cx="84.9" cy="48.2" rx="10.3" ry="3.8" transform="rotate(-1.2 84.9 48.2)" />
                <ellipse cx="97.0" cy="19.2" rx="9.7" ry="3.6" transform="rotate(-64.0 97.0 19.2)" />
                <ellipse cx="104.8" cy="35.4" rx="9.7" ry="3.6" transform="rotate(12.0 104.8 35.4)" />
                <ellipse cx="117.6" cy="20.8" rx="12" ry="4.6" transform="rotate(-16.8 117.6 20.8)" />
              </g>
            </svg>
            <h3 className="x" style={st("position: relative; font-size: clamp(1.9rem, 2.4vw, 2.25rem); color: #ffd23f")}>Finalist</h3>
            <p style={st("position: relative; margin: 8px 0 0; font-weight: 750; font-size: clamp(13.5px, 1.05vw, 15.5px); line-height: 1.25")}>
              Talents of Magic
              <span style={st("display: block; font-weight: 500; opacity: .8")}>Deutschlands bester Nachwuchskünstler</span>
            </p>
            <p className="x" style={st("position: relative; margin-top: 10px; font-size: clamp(1.7rem, 2.3vw, 2.2rem)")}>2024</p>
          </li>
          <li className="rv" style={st("position: relative; aspect-ratio: 300 / 256; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 0 24%")}>
            <svg aria-hidden="true" viewBox="0 0 300 256" fill="currentColor" style={st("position: absolute; inset: 0; width: 100%; height: 100%; color: #ffd23f")}>
              <g>
                <path d="M111.7 233.2A112 112 0 0 1 115.4 21.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                <ellipse cx="104.7" cy="240.2" rx="15.0" ry="5.6" transform="rotate(-196.0 104.7 240.2)" />
                <ellipse cx="111.4" cy="223.5" rx="15.0" ry="5.6" transform="rotate(-120.0 111.4 223.5)" />
                <ellipse cx="80.3" cy="226.9" rx="14.5" ry="5.4" transform="rotate(-182.8 80.3 226.9)" />
                <ellipse cx="90.6" cy="212.2" rx="14.5" ry="5.4" transform="rotate(-106.8 90.6 212.2)" />
                <ellipse cx="59.5" cy="208.3" rx="13.9" ry="5.2" transform="rotate(-169.6 59.5 208.3)" />
                <ellipse cx="73.0" cy="196.4" rx="13.9" ry="5.2" transform="rotate(-93.6 73.0 196.4)" />
                <ellipse cx="43.6" cy="185.6" rx="13.4" ry="5.0" transform="rotate(-156.4 43.6 185.6)" />
                <ellipse cx="59.4" cy="177.0" rx="13.4" ry="5.0" transform="rotate(-80.4 59.4 177.0)" />
                <ellipse cx="33.2" cy="159.7" rx="12.9" ry="4.8" transform="rotate(-143.2 33.2 159.7)" />
                <ellipse cx="50.6" cy="155.0" rx="12.9" ry="4.8" transform="rotate(-67.2 50.6 155.0)" />
                <ellipse cx="29.1" cy="132.2" rx="12.4" ry="4.6" transform="rotate(-130.0 29.1 132.2)" />
                <ellipse cx="47.1" cy="131.6" rx="12.4" ry="4.6" transform="rotate(-54.0 47.1 131.6)" />
                <ellipse cx="31.3" cy="104.5" rx="11.9" ry="4.4" transform="rotate(-116.8 31.3 104.5)" />
                <ellipse cx="49.0" cy="108.0" rx="11.9" ry="4.4" transform="rotate(-40.8 49.0 108.0)" />
                <ellipse cx="39.8" cy="78.0" rx="11.3" ry="4.2" transform="rotate(-103.6 39.8 78.0)" />
                <ellipse cx="56.2" cy="85.5" rx="11.3" ry="4.2" transform="rotate(-27.6 56.2 85.5)" />
                <ellipse cx="54.1" cy="54.2" rx="10.8" ry="4.0" transform="rotate(-90.4 54.1 54.2)" />
                <ellipse cx="68.4" cy="65.2" rx="10.8" ry="4.0" transform="rotate(-14.4 68.4 65.2)" />
                <ellipse cx="73.5" cy="34.2" rx="10.3" ry="3.8" transform="rotate(-77.2 73.5 34.2)" />
                <ellipse cx="84.9" cy="48.2" rx="10.3" ry="3.8" transform="rotate(-1.2 84.9 48.2)" />
                <ellipse cx="97.0" cy="19.2" rx="9.7" ry="3.6" transform="rotate(-64.0 97.0 19.2)" />
                <ellipse cx="104.8" cy="35.4" rx="9.7" ry="3.6" transform="rotate(12.0 104.8 35.4)" />
                <ellipse cx="117.6" cy="20.8" rx="12" ry="4.6" transform="rotate(-16.8 117.6 20.8)" />
              </g>
              <g transform="translate(300 0) scale(-1 1)">
                <path d="M111.7 233.2A112 112 0 0 1 115.4 21.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                <ellipse cx="104.7" cy="240.2" rx="15.0" ry="5.6" transform="rotate(-196.0 104.7 240.2)" />
                <ellipse cx="111.4" cy="223.5" rx="15.0" ry="5.6" transform="rotate(-120.0 111.4 223.5)" />
                <ellipse cx="80.3" cy="226.9" rx="14.5" ry="5.4" transform="rotate(-182.8 80.3 226.9)" />
                <ellipse cx="90.6" cy="212.2" rx="14.5" ry="5.4" transform="rotate(-106.8 90.6 212.2)" />
                <ellipse cx="59.5" cy="208.3" rx="13.9" ry="5.2" transform="rotate(-169.6 59.5 208.3)" />
                <ellipse cx="73.0" cy="196.4" rx="13.9" ry="5.2" transform="rotate(-93.6 73.0 196.4)" />
                <ellipse cx="43.6" cy="185.6" rx="13.4" ry="5.0" transform="rotate(-156.4 43.6 185.6)" />
                <ellipse cx="59.4" cy="177.0" rx="13.4" ry="5.0" transform="rotate(-80.4 59.4 177.0)" />
                <ellipse cx="33.2" cy="159.7" rx="12.9" ry="4.8" transform="rotate(-143.2 33.2 159.7)" />
                <ellipse cx="50.6" cy="155.0" rx="12.9" ry="4.8" transform="rotate(-67.2 50.6 155.0)" />
                <ellipse cx="29.1" cy="132.2" rx="12.4" ry="4.6" transform="rotate(-130.0 29.1 132.2)" />
                <ellipse cx="47.1" cy="131.6" rx="12.4" ry="4.6" transform="rotate(-54.0 47.1 131.6)" />
                <ellipse cx="31.3" cy="104.5" rx="11.9" ry="4.4" transform="rotate(-116.8 31.3 104.5)" />
                <ellipse cx="49.0" cy="108.0" rx="11.9" ry="4.4" transform="rotate(-40.8 49.0 108.0)" />
                <ellipse cx="39.8" cy="78.0" rx="11.3" ry="4.2" transform="rotate(-103.6 39.8 78.0)" />
                <ellipse cx="56.2" cy="85.5" rx="11.3" ry="4.2" transform="rotate(-27.6 56.2 85.5)" />
                <ellipse cx="54.1" cy="54.2" rx="10.8" ry="4.0" transform="rotate(-90.4 54.1 54.2)" />
                <ellipse cx="68.4" cy="65.2" rx="10.8" ry="4.0" transform="rotate(-14.4 68.4 65.2)" />
                <ellipse cx="73.5" cy="34.2" rx="10.3" ry="3.8" transform="rotate(-77.2 73.5 34.2)" />
                <ellipse cx="84.9" cy="48.2" rx="10.3" ry="3.8" transform="rotate(-1.2 84.9 48.2)" />
                <ellipse cx="97.0" cy="19.2" rx="9.7" ry="3.6" transform="rotate(-64.0 97.0 19.2)" />
                <ellipse cx="104.8" cy="35.4" rx="9.7" ry="3.6" transform="rotate(12.0 104.8 35.4)" />
                <ellipse cx="117.6" cy="20.8" rx="12" ry="4.6" transform="rotate(-16.8 117.6 20.8)" />
              </g>
            </svg>
            <h3 className="x" style={st("position: relative; font-size: clamp(1.9rem, 2.4vw, 2.25rem); color: #ffd23f")}>Finalist</h3>
            <p style={st("position: relative; margin: 8px 0 0; font-weight: 750; font-size: clamp(13.5px, 1.05vw, 15.5px); line-height: 1.25")}>
              The Greatest Talent
              <span style={st("display: block; font-weight: 500; opacity: .8")}>TV-Talentshow</span>
            </p>
            <p className="x" style={st("position: relative; margin-top: 10px; font-size: clamp(1.7rem, 2.3vw, 2.2rem)")}>2023</p>
          </li>
        </ol>
        {" "}
        <figure className="rv" style={st("margin: clamp(16px, 2vw, 24px) 0 0; background: #ffd23f; color: #111; border-radius: 28px; padding: clamp(28px, 4vw, 64px); display: flex; flex-direction: column; gap: clamp(20px, 3vw, 36px)")}>
          <img src="/b27/l-idowa.png" alt="idowa" style={st("height: 40px; width: auto; align-self: flex-start")} />
          {" "}
          <blockquote className="x" style={st("margin: 0; font-size: clamp(2.2rem, 5.2vw, 5rem); max-width: 15em")}>
            „Er zaubert sich mit Charme und Leidenschaft in die Köpfe der Zuschauer.“
          </blockquote>
          {" "}
          <figcaption style={st("display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px 24px; font-size: 16px")}>
            <span style={st("font-weight: 700")}>idowa, 5. August 2025</span>
            <a href="https://www.idowa.de/regionen/woerth-und-regensburg/regensburg/aus-kindertraum-wird-buehnenzauber-der-17-jaehrige-magier-emilian-leber-art-349796" target="_blank" rel="noopener" style={st("display: inline-flex; align-items: center; gap: 8px; min-height: 44px; font-weight: 700; color: #111")}>
              Artikel lesen
              <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18">
                <path d="M4 10h11M10.5 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" />
              </svg>
            </a>
          </figcaption>
        </figure>
        {" "}
        <p className="rv" style={st("display: flex; flex-wrap: wrap; align-items: center; gap: 10px 20px; margin: 20px 0 0; font-size: 16px")}>
          <span className="e">Auch berichtet</span>
          <img src="/b27/l-mittelbayerische.png" alt="Mittelbayerische" style={st("height: 22px; width: auto")} />
          <span className="m">7. Dezember 2026</span>
          <a href="https://www.mittelbayerische.de/nachrichten/regionale-wirtschaft/ein-zauberer-gegen-das-buerochaos-regensburger-will-kuenstlern-die-arbeit-erleichtern-22578854" target="_blank" rel="noopener" style={st("display: inline-flex; align-items: center; gap: 8px; min-height: 44px; font-weight: 700; color: var(--f)")}>
            Zum Artikel
            <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18">
              <path d="M4 10h11M10.5 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          </a>
        </p>
      </div>
    </section>
  );
}
