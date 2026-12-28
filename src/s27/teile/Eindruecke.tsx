/* Gemeinsamer Abschnitt, steht auf: v6, hochzeit, firmenfeier, weihnachtsfeier, zauberer-regensburg, close-up, buehnenshow, ueber-mich */
import { st } from "@/s27/st";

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
        <a className="vr tv" href="https://www.youtube.com/watch?v=R0_mXGxzC9E" target="_blank" rel="noopener" aria-label="TV-Beitrag von TVA über Emilian Leber auf YouTube ansehen" style={st("position: relative; display: block; overflow: hidden; border-radius: 18px; aspect-ratio: 16 / 9; background: #0b0f3d")}>
          <img src="/b27/dinnerraum.jpg" alt="" style={st("display: block; width: 100%; height: 100%; object-fit: cover")} />
          <span aria-hidden="true" style={st("position: absolute; inset: 0; background: rgba(10,12,34,.28)")} />
          <span className="pl" aria-hidden="true" style={st("position: absolute; left: 50%; top: 50%; translate: -50% -50%; width: clamp(72px, 8vw, 112px); aspect-ratio: 1; border-radius: 50%; background: #ffd23f; color: #111; display: grid; place-items: center")}>
            <svg viewBox="0 0 20 20" width="38%" height="38%"><path d="M6 3l12 7-12 7z" fill="currentColor" /></svg>
          </span>
          <span style={st("position: absolute; left: clamp(16px, 2.4vw, 32px); bottom: clamp(14px, 2vw, 28px); background: #fff; color: #111; border-radius: 999px; padding: 10px 18px; font-weight: 700; font-size: 15px")}>
            TV-Beitrag von TVA
          </span>
        </a>
        {" "}
        <p style={st("margin: 26px 0 0; max-width: 34em")}>Der Fernsehbeitrag von TVA über Emilian Leber. Ein Klick öffnet das Video.</p>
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
