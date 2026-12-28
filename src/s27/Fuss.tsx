import { Link } from "react-router-dom";
import { st } from "./st";
import { staedte } from "@/data/staedte";

const LISTE = "list-style: none; margin: 12px 0 0; padding: 0; font-size: 16px";
const LINK = "display: inline-flex; align-items: center; min-height: 38px; text-decoration: none";

type Spalte = [string, [string, string][]];
const SPALTEN: Spalte[] = [
  ["Anlässe", [
    ["/hochzeit", "Hochzeit"],
    ["/firmenfeiern", "Firmenfeier"],
    ["/zauberer-weihnachtsfeier", "Weihnachtsfeier"],
    ["/zauberer-sommerfest", "Sommerfest"],
    ["/geburtstage", "Geburtstag und private Feier"],
    ["/messe-magier", "Messe"],
  ]],
  ["Formate", [
    ["/close-up", "Close-up"],
    ["/buehnenshow", "Bühnenshow"],
    ["/magic-dinner", "Magic Dinner"],
    ["/comedy-zauberei", "Comedy-Zauberei"],
    ["/moderation", "Moderation"],
    ["/show-planer", "Show-Planer"],
  ]],
  ["Emilian Leber", [
    ["/ueber-mich", "Über Emilian"],
    ["/referenzen", "Referenzen"],
    ["/presse", "Presse"],
    ["/event-agenturen", "Für Agenturen"],
    ["/blog", "Magazin"],
  ]],
  ["Service", [
    ["/buchung", "Termin anfragen"],
    ["/kontakt", "Kontakt"],
    ["/tickets", "Tickets und Termine"],
    ["/faq", "Häufige Fragen"],
    ["/agb", "AGB"],
  ]],
  ["In Regensburg", [
    ["/zauberer/regensburg", "Zauberer Regensburg"],
    ["/zauberer-hochzeit/regensburg", "Hochzeit in Regensburg"],
    ["/zauberer-firmenfeier/regensburg", "Firmenfeier in Regensburg"],
    ["/zauberer-close-up/regensburg", "Close-up in Regensburg"],
    ["/zaubershow-regensburg", "Zaubershow Regensburg"],
    ["/magic-dinner-regensburg", "Magic Dinner Regensburg"],
  ]],
  ["Wissen", [
    ["/wissen/zauberer-buchen", "Was kostet ein Zauberer?"],
    ["/wissen/hochzeitszauberer", "Was ist ein Hochzeitszauberer?"],
    ["/wissen/magic-dinner", "Was ist ein Magic Dinner?"],
    ["/wissen/close-up-magie", "Was ist Close-up?"],
    ["/wissen/buehnenshow", "Was ist eine Bühnenshow?"],
    ["/wissen/mentalmagie", "Was ist Mentalmagie?"],
  ]],
];

/** Seitenfuß: Logo, Kurztext, Büro-Kontakt und alle Seiten. */
export default function Fuss() {
  return (
  <footer className="fu" style={st("position: relative; z-index: 1; background: #111; color: #fff; padding: clamp(64px, 8vw, 120px) 0 clamp(28px, 3vw, 44px)")}>
    <div className="w">
      <div style={st("display: flex; flex-wrap: wrap; gap: 48px clamp(40px, 7vw, 120px)")}>
        <div style={st("flex: 1 1 300px; max-width: 400px")}>
          <Link to="/" style={st("display: inline-flex; align-items: center; gap: 12px; text-decoration: none")}>
            <img src="/b27/zeichen.png" alt="" style={st("width: 44px; height: 44px; filter: invert(1)")} />
            <span className="x" style={st("font-size: 30px; line-height: 1")}>Emilian Leber</span>
          </Link>
          {" "}
          <p style={st("margin: 22px 0 0; font-size: 17px")}>
            Zauberer und Showact aus Regensburg. Für Hochzeiten, Firmenfeiern und private Feste in ganz Bayern, am Tisch und auf der Bühne.
          </p>
          {" "}
          <p style={st("margin: 16px 0 0; font-size: 16px; opacity: .75")}>5,0 Sterne bei Google · 2× TV-Finalist · Kreativpreis bei Talents of Magic 2024</p>
          {" "}
          <p className="e" style={st("margin: 34px 0 0; color: #ffd23f")}>Büro Emilian Leber</p>
          {" "}
          <p style={st("margin: 12px 0 0; font-size: 17px")}>
            <a href="tel:+4915563744696" style={st("display: inline-flex; align-items: center; min-height: 38px; text-decoration: none")}>+49 155 63744696</a>
            <br />
            <a href="mailto:el@magicel.de" style={st("display: inline-flex; align-items: center; min-height: 38px; text-decoration: none")}>el@magicel.de</a>
          </p>
          {" "}
          <Link className="b" to="/buchung" style={st("margin-top: 22px; background: #ffd23f; color: #111")}>Termin anfragen</Link>
        </div>
        {" "}
        <div style={st("flex: 3 1 520px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr)); gap: 40px clamp(24px, 3vw, 48px)")}>
          {SPALTEN.map(([titel, links]) => (
            <div key={titel}>
              <p className="e" style={st("color: #ffd23f")}>{titel}</p>
              <ul style={st(LISTE)}>
                {links.map(([zu, name]) => (
                  <li key={zu}>
                    <Link to={zu} style={st(LINK)}>{name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div style={st("margin-top: clamp(48px, 6vw, 84px); padding-top: clamp(28px, 3vw, 40px); border-top: 1px solid rgba(255,255,255,.18)")}>
        <p className="e" style={st("color: #ffd23f")}>Zauberer in Ihrer Stadt</p>
        <ul style={st("list-style: none; margin: 12px 0 0; padding: 0; font-size: 16px; display: flex; flex-wrap: wrap; gap: 0 26px")}>
          {staedte.map((s) => (
            <li key={s.slug}>
              <Link to={`/zauberer/${s.slug}`} style={st(LINK)}>{s.name}</Link>
            </li>
          ))}
        </ul>
      </div>
      <div aria-hidden="true" style={st("overflow: clip; margin-top: clamp(48px, 6vw, 90px)")}>
        <p className="x fw fwm">Emilian Leber</p>
      </div>
      <p style={st("display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px 32px; margin: clamp(20px, 3vw, 40px) 0 0; font-size: 15px; opacity: .7")}>
        <span>© 2027 Emilian Leber, Regensburg</span>
        <span>
          <Link to="/impressum" style={st("display: inline-flex; align-items: center; min-height: 38px; text-decoration: none")}>Impressum</Link>
          {"\u00a0\u00a0·\u00a0\u00a0"}
          <Link to="/datenschutz" style={st("display: inline-flex; align-items: center; min-height: 38px; text-decoration: none")}>Datenschutz</Link>
            {"\u00a0\u00a0·\u00a0\u00a0"}
            <Link to="/agb" style={st("display: inline-flex; align-items: center; min-height: 38px; text-decoration: none")}>AGB</Link>
        </span>
      </p>
    </div>
  </footer>
  );
}
