/* Gemeinsamer Abschnitt, steht auf: firmenfeier, event-agenturen */
import { st } from "@/s27/st";

export default function Section({ nr }: { nr?: string }) {
  return (
    <section aria-label="Kunden" style={st("padding-bottom: clamp(80px, 10vw, 150px); padding-top: clamp(56px, 7vw, 110px)")}>
      <div className="w">
        <p className="e rv" style={st("text-align: center")}>Für diese Unternehmen stand Emilian schon auf der Bühne oder am Tisch</p>
        {" "}
        <div className="rv kl" style={st("display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 28px clamp(32px, 5vw, 64px); margin-top: 32px")}>
          <img src="/b27/l-sixt.png" alt="Sixt" style={st("height: 30px; width: auto; mix-blend-mode: multiply")} />
          <img src="/b27/l-sparkasse.png" alt="Sparkasse" style={st("height: 46px; width: auto; mix-blend-mode: multiply")} />
          <img src="/b27/l-strabag.png" alt="Strabag" style={st("height: 34px; width: auto; mix-blend-mode: multiply")} />
          <img src="/b27/l-vkb.png" alt="Versicherungskammer Bayern" style={st("height: 50px; width: auto; mix-blend-mode: multiply")} />
          <img src="/b27/l-norma.png" alt="Norma" style={st("height: 38px; width: auto; mix-blend-mode: multiply")} />
          <img src="/b27/l-schneider-weisse.png" alt="Schneider Weisse" style={st("height: 62px; width: auto; mix-blend-mode: multiply")} />
          <img src="/b27/l-xxxlutz.png" alt="XXXLutz" style={st("height: 30px; width: auto; mix-blend-mode: multiply")} />
          <img src="/b27/l-stadt-regensburg.png" alt="Stadt Regensburg" style={st("height: 50px; width: auto; mix-blend-mode: multiply")} />
          <img src="/b27/l-oktoberfest.png" alt="Oktoberfest München" style={st("height: 62px; width: auto; mix-blend-mode: multiply")} />
          <img src="/b27/l-waechter.png" alt="Agenturgruppe Wächter" style={st("height: 24px; width: auto; mix-blend-mode: multiply")} />
        </div>
      </div>
    </section>
  );
}
