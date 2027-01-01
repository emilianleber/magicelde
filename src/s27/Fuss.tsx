import { Link } from "react-router-dom";
import { st } from "./st";
import { KANAELE } from "./daten/kanaele";
import { TelZeichen, WaZeichen } from "./teile/Schnell";
import { staedte } from "@/data/staedte";

const LISTE = "list-style: none; margin: 10px 0 0; padding: 0; font-size: 16px";
const LINK = "display: inline-block; padding: 8px 0; line-height: 1.35";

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
    ["/wissen/hochzeitszauberer", "Der Hochzeitszauberer"],
    ["/wissen/magic-dinner", "Das Magic Dinner"],
    ["/wissen/close-up-magie", "Close-up erklärt"],
    ["/wissen/buehnenshow", "Die Bühnenshow"],
    ["/wissen/mentalmagie", "Mentalmagie erklärt"],
  ]],
  ["Planen", [
    ["/blog/fuenf-dinge-zauberer-buchung", "Fünf Dinge vor der Buchung"],
    ["/blog/erstgespraech-zauberer-telefon", "So läuft das Erstgespräch"],
    ["/blog/tisch-vs-buehne-was-besser", "Tisch oder Bühne?"],
    ["/blog/buehnenshow-laenge-15-30-45-minuten", "15, 30 oder 45 Minuten"],
    ["/blog/weihnachtsfeier-planen-checkliste", "Checkliste Weihnachtsfeier"],
    ["/blog/zauberer-fuer-hochzeit-auswaehlen", "Zauberer für die Hochzeit wählen"],
  ]],
  ["Aus dem Magazin", [
    ["/blog/hinter-den-kulissen-buehnenshow", "Hinter den Kulissen"],
    ["/blog/wenn-ein-trick-schief-geht", "Wenn ein Trick schiefgeht"],
    ["/blog/drei-sekunden-stille", "Drei Sekunden Stille"],
    ["/blog/tva-interview-erstes-tv", "Das erste Mal im Fernsehen"],
    ["/blog/karten-in-haenden-der-braut", "Karten in den Händen der Braut"],
    ["/blog", "Alle Artikel"],
  ]],
];

/** Seitenfuß: Logo, Kurztext, Büro-Kontakt und alle Seiten. */
export default function Fuss() {
  return (
  <footer className="fu" style={st("position: relative; z-index: 1; background: #111; color: #fff; padding: clamp(64px, 8vw, 120px) 0 clamp(28px, 3vw, 44px)")}>
    <div className="w">
      <p className="x" style={st("margin: 0; max-width: 9em; font-size: clamp(3.2rem, 9vw, 9rem); color: #ffd23f")}>Was feiern Sie?</p>
      <p style={st("margin: 20px 0 0; max-width: 32em; font-size: clamp(18px, 1.5vw, 21px)")}>Schreiben Sie kurz Datum, Ort und Anlass. Werktags ist das Büro meist direkt erreichbar, sonst kommt die Antwort innerhalb von 24 Stunden.</p>
      <div style={st("display: flex; flex-wrap: wrap; gap: 12px; margin: 28px 0 clamp(64px, 8vw, 120px)")}>
        <Link className="b" to="/buchung" style={st("background: #ffd23f; color: #111")}>Termin anfragen</Link>
        <a className="b" href="https://wa.me/4915563744696" target="_blank" rel="noopener noreferrer" style={st("background: #fff; color: #111")}><WaZeichen />WhatsApp</a>
        <a className="b" href="tel:+4915563744696" style={st("background: #fff; color: #111")}><TelZeichen />+49 155 63744696</a>
        <a className="b" href="mailto:el@magicel.de" style={st("background: #fff; color: #111")}>el@magicel.de</a>
      </div>
      <div style={st("display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 36px clamp(40px, 7vw, 120px)")}>
        <div style={st("flex: 1 1 380px; max-width: 560px")}>
          <Link to="/" style={st("display: inline-flex; align-items: center; gap: 12px; text-decoration: none")}>
            <img src="/b27/zeichen.png" alt="" style={st("width: 44px; height: 44px; filter: invert(1)")} />
            <span className="x" style={st("font-size: 30px; line-height: 1")}>Emilian Leber</span>
          </Link>
          {" "}
          <p style={st("margin: 22px 0 0; font-size: 18px")}>
            Zauberer und Showact aus Regensburg. Für Hochzeiten, Firmenfeiern und private Feste in ganz Deutschland, am Tisch und auf der Bühne.
          </p>
          {" "}
          <p style={st("margin: 14px 0 0; font-size: 16px; opacity: .75")}>5,0 Sterne bei Google · 2× TV-Finalist · Kreativpreis bei Talents of Magic 2024</p>
        </div>
      </div>
      <ul aria-label="Emilian Leber im Netz" style={st("list-style: none; margin: clamp(40px, 5vw, 72px) 0 0; padding: 0; display: flex; flex-wrap: wrap; gap: 4px clamp(22px, 3.4vw, 56px)")}>
        {KANAELE.map(([name, href]) => (
          <li key={name}>
            <a className="x" href={href} target="_blank" rel="me noopener noreferrer" style={st("display: inline-block; padding: 8px 0; font-size: clamp(1.7rem, 3.1vw, 3rem); text-decoration: none; color: #ffd23f")}>{name}</a>
          </li>
        ))}
      </ul>
      <div className="fg" style={st("margin-top: clamp(48px, 6vw, 84px); padding-top: clamp(40px, 5vw, 64px); border-top: 1px solid rgba(255,255,255,.18)")}>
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
      <div style={st("margin-top: clamp(48px, 6vw, 84px); padding-top: clamp(28px, 3vw, 40px); border-top: 1px solid rgba(255,255,255,.18)")}>
        <p className="e" style={st("color: #ffd23f")}>Deutschlandweit unterwegs</p>
        <p style={st("margin: 12px 0 0; max-width: 44em; font-size: 16px; opacity: .75")}>Emilian tritt in ganz Deutschland auf. Für diese Städte in Bayern gibt es eigene Seiten, alle anderen Orte einfach anfragen.</p>
        <ul style={st("list-style: none; margin: 14px 0 0; padding: 0; font-size: 16px; display: flex; flex-wrap: wrap; gap: 0 26px")}>
          {staedte.map((s) => (
            <li key={s.slug}>
              <Link to={`/zauberer/${s.slug}`} style={st(LINK)}>{s.name}</Link>
            </li>
          ))}
        </ul>
      </div>
      <div aria-hidden="true" className="fwk" style={st("overflow: clip; margin-top: clamp(48px, 6vw, 90px)")}>
        <p className="x fw fwm">Emilian Leber</p>
      </div>
      <p style={st("display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px 32px; margin: clamp(20px, 3vw, 40px) 0 0; font-size: 15px; opacity: .7")}>
        <span>© 2027 Emilian Leber, Regensburg</span>
        <span>
          <Link to="/impressum" style={st("display: inline-flex; align-items: center; min-height: 38px")}>Impressum</Link>
          {"\u00a0\u00a0·\u00a0\u00a0"}
          <Link to="/datenschutz" style={st("display: inline-flex; align-items: center; min-height: 38px")}>Datenschutz</Link>
            {"\u00a0\u00a0·\u00a0\u00a0"}
            <Link to="/agb" style={st("display: inline-flex; align-items: center; min-height: 38px")}>AGB</Link>
        </span>
      </p>
    </div>
  </footer>
  );
}
