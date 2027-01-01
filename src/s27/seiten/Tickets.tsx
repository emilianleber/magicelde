import { Link } from "react-router-dom";
import Seite from "@/s27/Seite";
import Held from "@/s27/Held";
import { st } from "@/s27/st";
import Anfrage from "@/s27/Anfrage";
import Frage from "@/s27/Frage";
import { upcomingEvents, bookableEvents, salesOpen, type PublicEvent } from "@/data/events";

/** „Sa 27.02.2027“ → ["27.02.", "Sa · 2027"] */
const tag = (e: PublicEvent) => {
  const [wt, d] = e.weekdayShort.split(" ");
  return { gross: d.slice(0, 6), klein: `${wt} · ${d.slice(6)}` };
};

const fragen = (next?: PublicEvent) => [
  ...(next
    ? [
        { q: "Wann ist der nächste öffentliche Termin?", a: `${next.name}: ${next.dateLabel} im ${next.venue.name}, ${next.venue.street}, ${next.venue.postalCode} ${next.venue.city}. Einlass ${next.doorLabel}, Beginn ${next.startLabel}.` },
        { q: "Was kostet ein Ticket?", a: `${next.priceLabel} pro Person, darin enthalten: ${next.priceIncludes}.` },
        { q: "Wo und ab wann gibt es Tickets?", a: salesOpen(next) ? `Online bei ${next.ticketProvider}, der Vorverkauf läuft.` : `Online bei ${next.ticketProvider}. Der Vorverkauf startet am ${next.salesStartLabel}.` },
      ]
    : [{ q: "Wann gibt es wieder Termine?", a: "Aktuell sind keine öffentlichen Abende geplant. Neue Termine erscheinen zuerst auf dieser Seite." }]),
  { q: "Lässt sich Emilian auch für eine eigene Feier buchen?", a: "Ja, unabhängig von den öffentlichen Terminen: für Hochzeiten, Firmenfeiern, Weihnachtsfeiern und private Feiern. Die Anfrage läuft über das Formular unten." },
  { q: "Wie schnell kommt eine Antwort auf eine Anfrage?", a: "Das Büro Emilian Leber meldet sich innerhalb von 24 Stunden. Danach folgt das Erstgespräch am Telefon und ein schriftliches Angebot." },
];

/** /tickets: öffentliche Abende mit Kartenverkauf. */
export default function Tickets() {
  // Was noch zu haben ist, steht oben.
  const termine = [...upcomingEvents()].sort((a, b) => Number(!!a.soldOut) - Number(!!b.soldOut));
  const next = bookableEvents()[0];
  const film = termine.find((e) => e.video)?.video;

  return (
    <Seite pfad="/tickets" farbe="#2438ff">
      <Held
        bild="/b27/dinnerraum.jpg"
        alt="Emilian Leber steht vor einer Reihe lachender Gäste"
        zeile="Magic Dinner mit Emilian Leber"
        titel="Karten für den nächsten Abend."
        text={
          next
            ? `Nächster Abend mit freien Plätzen: Magic Dinner am ${next.dateLabel} im ${next.venue.name}, ${next.venue.regionHint}.`
            : "Öffentliche Abende mit Emilian Leber. Neue Termine erscheinen zuerst hier."
        }
        knopf="Karten ansehen"
        ziel="#termine"
        zweit={["/buchung", "Für die eigene Feier"]}
        stimmen="/referenzen"
      />

      <section id="termine" style={st("padding: clamp(56px, 7vw, 110px) 0; scroll-margin-top: 64px")}>
        <div className="w">
          <div className="kap rv">
            <span>01</span>
            <span>Termine</span>
          </div>
          <h2 className="x rv" style={st("margin-top: clamp(28px, 4vw, 56px); font-size: clamp(3rem, 9.4vw, 9.4rem); color: var(--f)")}>
            {termine.length ? "Die nächsten Abende" : "Zurzeit kein Termin"}
          </h2>
          {termine.length === 0 && (
            <p className="rv" style={st("margin: 28px 0 0; max-width: 34em; font-size: 1.2rem")}>
              Aktuell steht kein öffentlicher Abend an. Neue Termine erscheinen zuerst auf dieser Seite. Für eine eigene Feier lässt sich Emilian jederzeit anfragen.
            </p>
          )}
          <ul style={st("list-style: none; margin: clamp(36px, 5vw, 72px) 0 0; padding: 0; display: flex; flex-direction: column; gap: clamp(48px, 6vw, 88px)")}>
            {termine.map((e) => {
              const t = tag(e);
              return (
                <li key={e.slug} className="rv" style={st("display: flex; flex-wrap: wrap; gap: clamp(24px, 4vw, 64px); align-items: center")}>
                  <Link to={e.path} className="mz" aria-label={`${e.name}, ${e.dateLabel}`} style={st("flex: 4 1 300px; min-width: 0; display: block; overflow: hidden; border-radius: 18px")}>
                    <img src={e.images.wide} alt="" loading="lazy" style={st("display: block; width: 100%; aspect-ratio: 16 / 9; object-fit: cover")} />
                  </Link>
                  <div style={st("flex: 6 1 380px; min-width: 0")}>
                    <p className="e" style={st(`color: ${e.soldOut ? "#111" : "var(--f)"}`)}>{e.soldOut ? "Ausverkauft" : e.tagline.split(" · ")[0]}</p>
                    <p className="x" style={st(`margin-top: 10px; font-size: clamp(3.4rem, 8vw, 7rem); ${e.soldOut ? "opacity: .35" : ""}`)}>
                      {t.gross}
                      <span style={st("font-size: .32em; margin-left: .5em; letter-spacing: .02em")}>{t.klein}</span>
                    </p>
                    <h3 className="h" style={st("margin-top: 12px; font-size: 1.7rem")}>{e.name}</h3>
                    <p style={st("margin: 10px 0 0; max-width: 32em")}>
                      {e.venue.name}, {e.venue.regionHint}. Einlass {e.doorLabel}, Beginn {e.startLabel}. {e.priceLabel} pro Person für {e.priceIncludes.replace(" + ", " und ")}.
                    </p>
                    <div style={st("display: flex; flex-wrap: wrap; gap: 12px; margin-top: 22px")}>
                      {!e.soldOut &&
                        (salesOpen(e) ? (
                          <a className="b" href={e.ticketUrl} target="_blank" rel="noopener noreferrer" style={st("background: var(--f); color: #fff")}>
                            Tickets bei {e.ticketProvider}
                          </a>
                        ) : (
                          <span className="b" style={st("background: #111; color: #fff")}>Vorverkauf ab {e.salesStartLabel}</span>
                        ))}
                      <Link className="b" to={e.path} style={st("border: 2px solid #111")}>Alles zum Abend</Link>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {film && (
        <section id="film" style={st("background: #111; color: #fff; padding: clamp(72px, 9vw, 130px) 0")}>
          <div className="w">
            <div className="kap rv">
              <span>02</span>
              <span>Vorgeschmack</span>
            </div>
            <div style={st("display: flex; flex-wrap: wrap; gap: clamp(28px, 5vw, 80px); align-items: center; margin-top: clamp(28px, 4vw, 56px)")}>
              <h2 className="x rv" style={st("flex: 4 1 280px; font-size: clamp(3rem, 6.4vw, 6.4rem); color: #ffd23f")}>42 Sekunden Magic Dinner</h2>
              <video className="rv" controls preload="none" playsInline poster={film.posterWide} style={st("flex: 7 1 420px; min-width: 0; width: 100%; aspect-ratio: 16 / 9; border-radius: 18px; background: #000")}>
                <source src={film.wide} type="video/mp4" />
              </video>
            </div>
          </div>
        </section>
      )}

      <section id="fragen" style={st("padding: clamp(56px, 7vw, 110px) 0 clamp(80px, 10vw, 150px)")}>
        <div className="w">
          <div className="kap rv">
            <span>{film ? "03" : "02"}</span>
            <span>Fragen zu den Tickets</span>
          </div>
        </div>
        <div className="w" style={st("display: flex; flex-wrap: wrap; gap: clamp(24px, 5vw, 80px); margin-top: clamp(28px, 4vw, 56px)")}>
          <h2 className="h rv" style={st("flex: 4 1 280px; font-size: clamp(2.1rem, 4.6vw, 3.9rem)")}>Gut zu wissen.</h2>
          <div className="rv" style={st("flex: 7 1 420px; min-width: 0")}>
            {fragen(next).map((f) => (
              <Frage key={f.q} q={f.q} a={f.a} />
            ))}
          </div>
        </div>
      </section>

      <Anfrage nr={film ? "04" : "03"} titel="Lieber auf der eigenen Feier?" text="Emilian zaubert auch auf Hochzeiten, Firmenfeiern und privaten Feiern. Schreiben Sie kurz, was geplant ist." />
    </Seite>
  );
}
