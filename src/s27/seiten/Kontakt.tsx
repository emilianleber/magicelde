import Seite from "@/s27/Seite";
import Held from "@/s27/Held";
import { st } from "@/s27/st";
import Anfrage from "@/s27/Anfrage";

const WEGE = [
  { art: "Telefon", wert: "+49 155 63744696", href: "tel:+4915563744696", text: "Werktags meist direkt erreichbar. Sonst kurz auf die Mailbox sprechen, der Rückruf kommt." },
  { art: "E-Mail", wert: "el@magicel.de", href: "mailto:el@magicel.de", text: "Für alles, was ein paar Sätze mehr braucht. Antwort innerhalb von 24 Stunden." },
  { art: "WhatsApp", wert: "Nachricht schreiben", href: "https://wa.me/4915563744696", text: "Kurze Frage, Sprachnachricht oder ein Foto vom Saal." },
];

/** /kontakt: drei direkte Wege zum Büro, darunter das Anfrageformular. */
export default function Kontakt() {
  return (
    <Seite pfad="/kontakt" farbe="#2438ff">
      <Held
        bild="/b27/portrait.jpg"
        alt="Emilian Leber im Portrait"
        bildLage="--hl:25%;--hw:100%;--hp:50% 18%;--hpm:50% 18%"
        titel="Kontakt."
        text="Das Büro Emilian Leber ist per Telefon, E-Mail und WhatsApp erreichbar. Für eine Terminanfrage geht es am schnellsten über das Formular."
        knopf="Zum Formular"
        stimmen="/referenzen"
      />
      <section id="wege" style={st("padding: clamp(56px, 7vw, 110px) 0 clamp(80px, 10vw, 150px)")}>
        <div className="w">
          <div className="kap rv">
            <span>01</span>
            <span>Büro Emilian Leber</span>
          </div>
          <h2 className="x rv" style={st("margin-top: clamp(28px, 4vw, 56px); font-size: clamp(3rem, 9.4vw, 9.4rem); color: var(--f)")}>Drei Wege, ein Büro</h2>
          <ul style={st("list-style: none; margin: clamp(36px, 5vw, 72px) 0 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr)); gap: clamp(32px, 4vw, 64px)")}>
            {WEGE.map((w) => (
              <li key={w.art} className="rv">
                <p className="e" style={st("color: var(--f)")}>{w.art}</p>
                <a href={w.href} className="h" target={w.href.startsWith("http") ? "_blank" : undefined} rel={w.href.startsWith("http") ? "noopener noreferrer" : undefined} style={st("display: inline-flex; align-items: center; min-height: 56px; margin-top: 6px; font-size: clamp(1.6rem, 2.4vw, 2.1rem); text-decoration: underline; text-decoration-thickness: 3px; text-underline-offset: 6px")}>
                  {w.wert}
                </a>
                <p style={st("margin: 10px 0 0; max-width: 24em")}>{w.text}</p>
              </li>
            ))}
          </ul>
          <p className="rv m" style={st("margin: clamp(36px, 5vw, 64px) 0 0; max-width: 40em; font-size: 16px")}>
            Emilian Leber · Reichsstiftstraße 18 · 93055 Regensburg. Auftritte in ganz Deutschland.
          </p>
        </div>
      </section>
      <Anfrage nr="02" />
    </Seite>
  );
}
