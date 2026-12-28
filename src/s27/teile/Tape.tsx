/* Gemeinsamer Abschnitt, steht auf: hochzeit, firmenfeier, weihnachtsfeier, zauberer-regensburg, zauberer-sommerfest, show-planer, geburtstag, close-up, buehnenshow, ueber-mich */
import { st } from "@/s27/st";

export default function Tape({ nr }: { nr?: string }) {
  return (
    <section id="tape" aria-hidden="true" style={st("position: relative; z-index: 1; background: #f4efe4; z-index: 1; background: #f4efe4; height: clamp(190px, 26vw, 360px); overflow: hidden")}>
      <div className="tb t1" style={st("background: var(--f); color: #fff")}>
        <div className="tbi">
          <span>Staunen</span>
          <span>★</span>
          <span>Staunen</span>
          <span>★</span>
          <span>Staunen</span>
          <span>★</span>
          <span>Staunen</span>
          <span>★</span>
          <span>Staunen</span>
          <span>★</span>
          <span>Staunen</span>
          <span>★</span>
          <span>Staunen</span>
          <span>★</span>
          <span>Staunen</span>
          <span>★</span>
        </div>
      </div>
      <div className="tb t2" style={st("background: #ffd23f; color: #111")}>
        <div className="tbi">
          <span>Lachen · Raunen · Applaus</span>
          <span>★</span>
          <span>Lachen · Raunen · Applaus</span>
          <span>★</span>
          <span>Lachen · Raunen · Applaus</span>
          <span>★</span>
          <span>Lachen · Raunen · Applaus</span>
          <span>★</span>
          <span>Lachen · Raunen · Applaus</span>
          <span>★</span>
          <span>Lachen · Raunen · Applaus</span>
          <span>★</span>
          <span>Lachen · Raunen · Applaus</span>
          <span>★</span>
          <span>Lachen · Raunen · Applaus</span>
          <span>★</span>
        </div>
      </div>
    </section>
  );
}
