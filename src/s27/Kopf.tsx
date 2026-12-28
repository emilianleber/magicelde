import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { st } from "./st";

type Eintrag = [zu: string, name: string, hinweis?: string];
type Gruppe = { name: string; links: Eintrag[] };

/** Aufklappbare Gruppen im Kopf. Magic Dinner und Referenzen stehen direkt daneben. */
const GRUPPEN: Gruppe[] = [
  {
    name: "Anlässe",
    links: [
      ["/hochzeit", "Hochzeit", "Empfang, Essen, vor dem Tanz"],
      ["/firmenfeiern", "Firmenfeier", "Kundenabend, Gala, Teamfest"],
      ["/zauberer-weihnachtsfeier", "Weihnachtsfeier", "Früh anfragen lohnt sich"],
      ["/zauberer-sommerfest", "Sommerfest", "Draußen, von Gruppe zu Gruppe"],
      ["/geburtstage", "Private Feier", "Geburtstag und Jubiläum"],
      ["/messe-magier", "Messe", "Besucher an den Stand holen"],
    ],
  },
  {
    name: "Formate",
    links: [
      ["/close-up", "Close-up", "Direkt in den Händen der Gäste"],
      ["/buehnenshow", "Bühnenshow", "15, 30 oder 45 Minuten"],
      ["/moderation", "Moderation", "Durch den Abend führen"],
      ["/show-planer", "Show-Planer", "Drei Fragen, ein Vorschlag"],
    ],
  },
  {
    name: "Über Emilian",
    links: [
      ["/ueber-mich", "Über Emilian", "Person und Auszeichnungen"],
      ["/presse", "Presse", "Berichte und Material"],
      ["/event-agenturen", "Für Agenturen", "Zusammenarbeit und Abläufe"],
      ["/blog", "Magazin", "Tipps für die Planung"],
      ["/faq", "Häufige Fragen", "Kurz beantwortet"],
    ],
  },
];
const DIREKT: Eintrag[] = [
  ["/magic-dinner", "Magic Dinner"],
  ["/referenzen", "Referenzen"],
];

const Pfeil = () => (
  <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18">
    <path d="M4 10h11M10.5 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" />
  </svg>
);

/** Seitenkopf: Logo, drei aufklappbare Gruppen, zwei direkte Links, Knopf zur Anfrage. Am Handy ein Menü. */
export default function Kopf() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [offen, setOffen] = useState(false);
  const [gruppe, setGruppe] = useState<string | null>(null);
  const leiste = useRef<HTMLDivElement>(null);
  const zu = useRef<number>();

  useEffect(() => {
    setOffen(false);
    setGruppe(null);
  }, [pathname]);

  useEffect(() => {
    if (!offen) return;
    const alt = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = alt;
    };
  }, [offen]);

  useEffect(() => {
    if (!offen && !gruppe) return;
    const taste = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOffen(false);
      setGruppe(null);
    };
    const klick = (e: Event) => {
      if (leiste.current && !leiste.current.contains(e.target as Node)) setGruppe(null);
    };
    window.addEventListener("keydown", taste);
    document.addEventListener("pointerdown", klick);
    return () => {
      window.removeEventListener("keydown", taste);
      document.removeEventListener("pointerdown", klick);
    };
  }, [offen, gruppe]);

  // Mit der Maus klappt die Gruppe beim Überfahren auf; am Touch-Gerät per Tipp.
  const maus = (name: string | null) => (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(zu.current);
    if (name) setGruppe(name);
    else zu.current = window.setTimeout(() => setGruppe(null), 140);
  };

  // Zum Formular auf der Seite; gibt es dort keines, zur Buchungsseite.
  const zurAnfrage = (e: MouseEvent) => {
    e.preventDefault();
    setOffen(false);
    const ziel = document.getElementById("anfrage");
    if (ziel) ziel.scrollIntoView({ behavior: "smooth", block: "start" });
    else navigate("/buchung");
  };

  return (
    <header style={st("position: sticky; top: 0; z-index: 20; background: #f4efe4; color: #111")}>
      <nav className="w" aria-label="Hauptmenü" style={st("display: flex; align-items: center; justify-content: space-between; gap: 24px; min-height: 64px")}>
        <Link to="/" style={st("display: inline-flex; align-items: center; gap: 10px; min-height: 48px; text-decoration: none")}>
          <img src="/b27/zeichen.png" alt="" width={26} height={26} style={st("width: 26px; height: 26px")} />
          <span className="x" style={st("font-size: 23px; line-height: 1")}>Emilian Leber</span>
        </Link>
        <div ref={leiste} className="nl" style={st("display: flex; align-items: center; gap: 4px; font-size: 15.5px; font-weight: 500")}>
          {GRUPPEN.map((g) => {
            const an = gruppe === g.name;
            const hier = g.links.some(([z]) => z === pathname);
            return (
              <div key={g.name} className="ng" onPointerEnter={maus(g.name)} onPointerLeave={maus(null)}>
                <button type="button" className="nk" aria-expanded={an} aria-current={hier ? "true" : undefined} onClick={() => setGruppe(an ? null : g.name)}>
                  {g.name}
                  <svg aria-hidden="true" viewBox="0 0 12 12" width="11" height="11" style={{ transform: an ? "rotate(180deg)" : undefined, transition: "transform .2s cubic-bezier(.23, 1, .32, 1)" }}>
                    <path d="M2 4.2l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" />
                  </svg>
                </button>
                {an && (
                  <div className="np">
                    {g.links.map(([z, name, hinweis]) => (
                      <Link key={z} to={z} className="ne" aria-current={pathname === z ? "page" : undefined}>
                        <b>{name}</b>
                        <span>{hinweis}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
          {DIREKT.map(([z, name]) => (
            <Link key={z} to={z} className="nk" aria-current={pathname === z ? "page" : undefined}>
              {name}
            </Link>
          ))}
        </div>
        <div style={st("display: flex; align-items: center; gap: 6px")}>
          <a className="b" href="/buchung" onClick={zurAnfrage} style={st("min-height: 42px; padding: 0 20px; font-size: 15px; background: #111; color: #fff")}>
            Termin anfragen
            <Pfeil />
          </a>
          <button type="button" className="mk" aria-label="Menü öffnen" aria-expanded={offen} onClick={() => setOffen(true)}>
            <svg aria-hidden="true" viewBox="0 0 24 24" width="26" height="26">
              <path d="M3 7h18M3 12h18M3 17h18" fill="none" stroke="currentColor" strokeWidth="2.2" />
            </svg>
          </button>
        </div>
      </nav>
      {offen && (
        <div className="mm" role="dialog" aria-modal="true" aria-label="Menü">
          <div style={st("display: flex; align-items: center; justify-content: space-between; min-height: 58px")}>
            <span className="x" style={st("font-size: 23px; line-height: 1")}>Emilian Leber</span>
            <button type="button" aria-label="Menü schließen" onClick={() => setOffen(false)} style={st("display: inline-flex; align-items: center; justify-content: center; width: 48px; height: 48px; margin-right: -10px; border: 0; background: transparent; color: #fff; cursor: pointer")}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="26" height="26">
                <path d="M5 5l14 14M19 5L5 19" fill="none" stroke="currentColor" strokeWidth="2.2" />
              </svg>
            </button>
          </div>
          {[...GRUPPEN, { name: "Mehr", links: DIREKT }].map((g) => (
            <div key={g.name} style={st("margin-top: 22px")}>
              <p className="e" style={st("color: #ffd23f")}>{g.name}</p>
              <div style={st("display: grid; grid-template-columns: 1fr 1fr; gap: 0 20px; margin-top: 4px")}>
                {g.links.map(([z, name]) => (
                  <Link key={z} to={z} className="x" style={st(`display: flex; align-items: center; min-height: 46px; font-size: 1.45rem; ${pathname === z ? "color: #ffd23f" : ""}`)}>
                    {name}
                  </Link>
                ))}
              </div>
            </div>
          ))}
          <div style={st("margin-top: auto; padding-top: 28px")}>
            <a className="b" href="/buchung" onClick={zurAnfrage} style={st("width: 100%; background: #ffd23f; color: #111")}>
              Termin anfragen
              <Pfeil />
            </a>
            <p style={st("margin: 18px 0 0; font-size: 16px; opacity: .8")}>
              Büro Emilian Leber · <a href="tel:+4915563744696">+49 155 63744696</a>
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
