import { useState } from "react";
import { st } from "./st";
import { waehleAnlass } from "./anlass";

const ANLASS = ["Hochzeit", "Firmenfeier", "Weihnachtsfeier", "Private Feier"];
const GAESTE = ["Bis 30", "30 bis 80", "Über 80"];
const MOMENT = ["Beim Empfang", "Zwischen den Gängen", "Programmpunkt am Abend"];

const KASTEN = "margin: 0; border: 0; background: #fff; border-radius: 18px; padding: clamp(20px, 2.4vw, 32px)";
const FRAGE = "float: left; width: 100%; padding: 0; margin-bottom: 16px; font-size: 1.5rem";
const KNOPF = "min-height: 48px; padding: 0 20px; border-radius: 999px; border: 0; font-weight: 700; font-size: 16px; cursor: pointer; transition: background-color .2s ease, color .2s ease";

/** Der Vorschlag aus drei Antworten. Reine Faustregel, das Erstgespräch entscheidet. */
function vorschlag(anlass: string, gaeste: string, moment: string) {
  const abend = moment === "Programmpunkt am Abend";
  const klein = gaeste === "Bis 30";
  const gross = gaeste === "Über 80";
  const lang = gross ? "30 oder 45 Minuten" : "15, 30 oder 45 Minuten";
  if (abend && klein) return { titel: "Close-up für alle", dauer: "Etwa 30 bis 45 Minuten", text: "In kleiner Runde sitzt jeder nah genug dran. Emilian zaubert für die ganze Gruppe, ohne Bühne und ohne Technik." };
  if (abend) return { titel: "Bühnenshow", dauer: lang, text: "Ein fester Programmpunkt, den alle gemeinsam erleben. Gäste dürfen mit auf die Bühne, niemand muss." };
  if (gross) return { titel: "Close-up und Show", dauer: "Close-up plus " + lang, text: "Bei vielen Gästen erreicht Close-up allein nicht jeden Tisch. Die Show am Abend holt alle zusammen." };
  return { titel: "Close-up", dauer: "Dauer nach Gästezahl", text: "Emilian geht von Gruppe zu Gruppe und zaubert direkt in den Händen der Gäste. Ideal, solange noch nicht alle sitzen." };
}

function Frage({ n, frage, werte, wahl, setze }: { n: number; frage: string; werte: string[]; wahl: string; setze: (w: string) => void }) {
  return (
    <fieldset style={st(KASTEN)}>
      <legend className="h" style={st(FRAGE)}>
        <span style={st("color: var(--f)")}>{n}</span>
        {"\u00a0 "}
        {frage}
      </legend>
      <div style={st("clear: both; display: flex; flex-wrap: wrap; gap: 8px")}>
        {werte.map((name) => {
          const an = name === wahl;
          return (
            <button key={name} type="button" aria-pressed={an} onClick={() => setze(name)} style={st(`${KNOPF}; background: ${an ? "#111" : "#f4efe4"}; color: ${an ? "#fff" : "#111"}`)}>
              {name}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

/** Show-Planer: drei Fragen, ein Vorschlag. Der Vorschlag wandert mit ins Anfrageformular. */
export default function Planer({ nr = "" }: { nr?: string }) {
  const [anlass, setAnlass] = useState("Firmenfeier");
  const [gaeste, setGaeste] = useState("30 bis 80");
  const [moment, setMoment] = useState("Programmpunkt am Abend");
  const v = vorschlag(anlass, gaeste, moment);

  const uebernehmen = () => waehleAnlass(anlass, `Vorschlag aus dem Show-Planer: ${v.titel} (${v.dauer}). Gäste: ${gaeste}. Zeitpunkt: ${moment}.`);

  return (
    <section id="planer" style={st("padding-bottom: clamp(80px, 10vw, 150px); padding-top: clamp(56px, 7vw, 110px)")}>
      <div className="w">
        <div className="kap rv">
          <span>{nr}</span>
          <span>Show-Planer</span>
        </div>
        <h2 className="x rv" style={st("margin-top: clamp(28px, 4vw, 56px); font-size: clamp(3rem, 9.4vw, 9.4rem); color: var(--f)")}>Drei Fragen, ein Vorschlag</h2>
        <div style={st("display: flex; flex-wrap: wrap; gap: clamp(20px, 3vw, 40px); margin-top: clamp(36px, 5vw, 72px); align-items: stretch")}>
          <div style={st("flex: 6 1 440px; min-width: 0; display: flex; flex-direction: column; gap: 14px")}>
            <Frage n={1} frage="Was wird gefeiert?" werte={ANLASS} wahl={anlass} setze={setAnlass} />
            <Frage n={2} frage="Wie viele Gäste kommen?" werte={GAESTE} wahl={gaeste} setze={setGaeste} />
            <Frage n={3} frage="Wann soll gezaubert werden?" werte={MOMENT} wahl={moment} setze={setMoment} />
          </div>
          <div aria-live="polite" style={st("flex: 5 1 360px; min-width: 0; background: var(--f); color: #fff; border-radius: 18px; padding: clamp(24px, 3vw, 44px); display: flex; flex-direction: column; gap: 18px")}>
            <p className="e" style={st("color: #ffd23f")}>Der Vorschlag</p>
            <p className="x" style={st("font-size: clamp(3rem, 6vw, 5.6rem); color: #ffd23f")}>{v.titel}</p>
            <p className="h" style={st("font-size: 1.5rem")}>{v.dauer}</p>
            <p style={st("margin: 0; font-size: 1.15rem; max-width: 24em")}>{v.text}</p>
            <div style={st("margin-top: auto; padding-top: 12px")}>
              <a className="b" href="#anfrage" onClick={uebernehmen} style={st("background: #ffd23f; color: #111")}>
                Mit diesem Vorschlag anfragen
              </a>
            </div>
            <p style={st("margin: 0; font-size: 15px; opacity: .85")}>Unverbindlich. Die Einzelheiten klärt das Erstgespräch.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
