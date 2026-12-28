/* Gemeinsamer Abschnitt, steht auf: v6, hochzeit, firmenfeier, weihnachtsfeier, zauberer-regensburg, close-up, buehnenshow, ueber-mich */
import { st } from "@/s27/st";
import Imagefilm from "@/s27/teile/Imagefilm";

export default function Eindruecke({ nr }: { nr?: string }) {
  return (
    <section id="eindruecke" style={st("background: var(--f); color: #fff; padding: clamp(64px, 8vw, 120px) 0 clamp(72px, 9vw, 130px); overflow: clip")}>
      <div className="w" style={st("margin-bottom: clamp(24px, 3vw, 44px)")}>
        <div className="kap rv">
          <span>{nr}</span>
          <span>Eindrücke</span>
        </div>
      </div>
      {" "}
      <div className="w">
        <h2 className="x rv" style={st("font-size: clamp(3rem, 10.4vw, 10.4rem); color: #ffd23f")}>So sieht das aus, wenn Emilian da ist</h2>
      </div>
      {" "}
      <div className="w" style={st("margin-top: clamp(28px, 4vw, 56px)")}>
        <Imagefilm />
        {" "}
        <p style={st("margin: 26px 0 0; max-width: 34em")}>
          Am Tisch, auf der Bühne oder beides: der Film zeigt es in 25 Sekunden. Den{" "}
          <a href="https://youtu.be/R0_mXGxzC9E" target="_blank" rel="noopener noreferrer" style={st("color: #ffd23f")}>Fernsehbeitrag von TVA</a> gibt es auf YouTube.
        </p>
        {" "}
        <div className="eg">
          <div className="ph zv" style={st("aspect-ratio: 4 / 3; border-radius: 14px")}>
            <img src="/b27/portrait.jpg" alt="Emilian Leber lacht und hält ein Comic-Heft in der Hand" style={st("object-position: 50% 18%")} />
          </div>
          <div className="ph zv" style={st("aspect-ratio: 4 / 3; border-radius: 14px")}>
            <img src="/b27/buehne2.jpg" alt="Emilian Leber im Scheinwerferlicht auf der Bühne" />
          </div>
          <div className="ph zv" style={st("aspect-ratio: 4 / 3; border-radius: 14px")}>
            <img src="/b27/buehne.jpg" alt="Emilian Leber im roten Sakko lacht, eine Zuschauerin liest von einem Zettel ab" />
          </div>
        </div>
      </div>
    </section>
  );
}
