import { useEffect, useState, type FormEvent } from "react";
import { st } from "./st";
import { hoereAnlass } from "./anlass";
import { sendInquiry } from "@/lib/sendInquiry";
import { captureEmail, markEmailSubmitted } from "@/lib/emailCapture";

const ANLAESSE = ["Firmenfeier", "Weihnachtsfeier", "Hochzeit", "Private Feier", "Restaurant oder Agentur"];

const FELD = "display: flex; flex-direction: column; gap: 6px; font-size: 15px; font-weight: 700";
const CHIP = "min-height: 48px; padding: 0 20px; border-radius: 999px; font-weight: 700; font-size: 16px; cursor: pointer; transition: background-color .2s ease, color .2s ease, border-color .2s ease";

interface Props {
  nr?: string;
  titel?: string;
  text?: string;
  /** Vorgewählter Anlass. */
  anlass?: string;
}

/**
 * Anfrageformular am Ende jeder Seite (und oben auf /buchung).
 * Versand über sendInquiry -> /api/anfrage: eine Mail an das Büro, aus der bookartist die Anfrage macht.
 * Schlägt der Versand fehl, bekommt der Besucher einen fertig ausgefüllten Mail-Link, damit keine Anfrage verloren geht.
 */
export default function Anfrage({
  nr = "",
  titel = "Wann wird gefeiert?",
  text = "Ein paar Angaben reichen. Das Büro Emilian Leber prüft den Termin und meldet sich für ein kurzes Telefonat. Unverbindlich und kostenlos.",
  anlass: start = "Firmenfeier",
}: Props) {
  const [anlass, setAnlass] = useState(start);
  const [notiz, setNotiz] = useState("");
  const [laeuft, setLaeuft] = useState(false);
  const [gesendet, setGesendet] = useState(false);
  const [fehler, setFehler] = useState("");
  const [mailto, setMailto] = useState("");

  useEffect(() => setAnlass(start), [start]);
  useEffect(
    () =>
      hoereAnlass((w) => {
        if (w.anlass && ANLAESSE.includes(w.anlass)) setAnlass(w.anlass);
        if (w.notiz !== undefined) setNotiz(w.notiz);
      }),
    [],
  );

  const senden = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (laeuft) return;
    const f = new FormData(e.currentTarget);
    const wert = (k: string) => String(f.get(k) || "").trim();
    // Honigtopf: ausgefüllt = Bot. Still beenden.
    if (wert("website")) return;

    const daten = {
      name: wert("name"),
      email: wert("email"),
      phone: wert("telefon"),
      anlass,
      datum: wert("datum"),
      ort: wert("ort"),
      nachricht: [wert("nachricht"), notiz].filter(Boolean).join("\n\n"),
    };
    if (!daten.email.includes("@")) {
      setFehler("Bitte eine gültige E-Mail-Adresse angeben.");
      return;
    }

    setLaeuft(true);
    setFehler("");
    setMailto("");
    captureEmail(daten.email, "anfrage-2027", daten);
    try {
      await sendInquiry(daten);
      markEmailSubmitted();
      setGesendet(true);
    } catch {
      const zeilen = [
        `Name: ${daten.name}`,
        `E-Mail: ${daten.email}`,
        daten.phone && `Telefon: ${daten.phone}`,
        `Anlass: ${daten.anlass}`,
        daten.datum && `Datum: ${daten.datum}`,
        daten.ort && `Ort: ${daten.ort}`,
        "",
        daten.nachricht,
      ].filter((z): z is string => typeof z === "string");
      setMailto(
        `mailto:el@magicel.de?subject=${encodeURIComponent(`Anfrage: ${daten.anlass}${daten.ort ? ` in ${daten.ort}` : ""}`)}&body=${encodeURIComponent(zeilen.join("\n"))}`,
      );
      setFehler("Der Versand hat gerade nicht geklappt. Mit einem Klick geht die Anfrage direkt per E-Mail raus, alle Angaben sind schon eingetragen:");
    }
    setLaeuft(false);
  };

  return (
    <section id="anfrage" style={st("background: var(--f); color: #fff; padding: clamp(72px, 9vw, 130px) 0")}>
      <div className="w">
        <div className="kap rv">
          <span>{nr}</span>
          <span>Anfrage</span>
        </div>
        <h2 className="x rv" style={st("margin-top: clamp(28px, 4vw, 56px); font-size: clamp(3.6rem, 15.5vw, 15.5rem); color: #ffd23f")}>{titel}</h2>
        <div style={st("display: flex; flex-wrap: wrap; gap: clamp(32px, 6vw, 96px); margin-top: clamp(32px, 5vw, 64px)")}>
          <div className="rv" style={st("flex: 4 1 300px")}>
            <p style={st("margin: 0; max-width: 26em; font-size: 1.2rem")}>{text}</p>
            <div style={st("display: flex; align-items: center; gap: 14px; margin-top: 28px")}>
              <img src="/b27/portrait.jpg" alt="" width={60} height={60} loading="lazy" style={st("width: 60px; height: 60px; border-radius: 50%; object-fit: cover; object-position: 50% 12%; border: 3px solid #fff")} />
              <p style={st("margin: 0; font-size: 16px; line-height: 1.35")}>
                <span style={st("display: block; font-weight: 700")}>Emilian ruft persönlich zurück</span>
                <span className="m">zum Erstgespräch am Telefon</span>
              </p>
            </div>
          </div>

          {gesendet ? (
            <div role="status" style={st("flex: 7 1 420px; align-self: flex-start; background: #ffd23f; color: #111; border-radius: 18px; padding: clamp(24px, 3vw, 44px)")}>
              <p className="x" style={st("font-size: clamp(2.4rem, 5vw, 4.4rem)")}>Angekommen.</p>
              <p style={st("margin: 16px 0 0; max-width: 28em; font-size: 1.15rem")}>
                Danke für die Anfrage. Das Büro Emilian Leber prüft den Termin und meldet sich innerhalb von 24 Stunden für das Erstgespräch. Eine automatische Bestätigung per E-Mail gibt es nicht.
              </p>
            </div>
          ) : (
            <form className="rv" onSubmit={senden} style={st("flex: 7 1 420px; display: flex; flex-direction: column; gap: 22px")}>
              <div role="group" aria-label="Anlass" style={st("display: flex; flex-wrap: wrap; gap: 10px")}>
                {ANLAESSE.map((name) => {
                  const an = name === anlass;
                  return (
                    <button
                      key={name}
                      type="button"
                      aria-pressed={an}
                      onClick={() => setAnlass(name)}
                      style={st(`${CHIP}; border: 2px solid ${an ? "#fff" : "rgba(255,255,255,.5)"}; background: ${an ? "#fff" : "transparent"}; color: ${an ? "#111" : "#fff"}`)}
                    >
                      {name}
                    </button>
                  );
                })}
              </div>
              <div style={st("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(210px, 100%), 1fr)); gap: 18px")}>
                <label style={st(FELD)}>
                  Datum der Feier
                  <input className="in" type="date" name="datum" required />
                </label>
                <label style={st(FELD)}>
                  Ort oder Location
                  <input className="in" type="text" name="ort" autoComplete="off" />
                </label>
                <label style={st(FELD)}>
                  Name
                  <input className="in" type="text" name="name" autoComplete="name" required />
                </label>
                <label style={st(FELD)}>
                  Telefon
                  <input className="in" type="tel" name="telefon" autoComplete="tel" required />
                </label>
              </div>
              <label style={st(FELD)}>
                E-Mail
                <input className="in" type="email" name="email" autoComplete="email" required />
              </label>
              {/* Honigtopf gegen Bots: für Menschen unsichtbar */}
              <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={st("position: absolute; left: -9999px; width: 1px; height: 1px; opacity: 0")} />
              {notiz && (
                <p className="fm" style={st("font-weight: 500; font-size: 16px; opacity: .9")}>
                  Wird mitgeschickt: {notiz}
                </p>
              )}
              <div style={st("display: flex; flex-wrap: wrap; gap: 16px; align-items: center")}>
                <button className="b" type="submit" disabled={laeuft} style={st("background: #ffd23f; color: #111")}>
                  {laeuft ? "Wird gesendet …" : "Termin anfragen"}
                </button>
                {fehler && (
                  <p role="alert" className="fm" style={st("flex: 1 1 260px")}>
                    {fehler}{" "}
                    {mailto && (
                      <a href={mailto} style={st("color: #ffd23f")}>
                        Anfrage per E-Mail senden
                      </a>
                    )}
                  </p>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
