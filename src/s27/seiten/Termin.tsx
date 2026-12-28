import { Link, Navigate, useParams } from "react-router-dom";
import Seite from "@/s27/Seite";
import { st } from "@/s27/st";
import Anfrage from "@/s27/Anfrage";
import Frage from "@/s27/Frage";
import { EVENTS, bookableEvents, salesOpen } from "@/data/events";

/** /tickets/:slug: ein öffentlicher Abend. Event- und FAQ-Schema schreibt der Prerender (seo-content.mjs). */
export default function Termin() {
  const { slug } = useParams();
  const e = EVENTS.find((x) => x.slug === slug);
  if (!e) return <Navigate to="/tickets" replace />;

  const vorbei = new Date(e.startDate) < new Date();
  const voll = !!e.soldOut;
  const ersatz = voll ? bookableEvents().find((x) => x.slug !== e.slug) : undefined;
  const karte = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${e.venue.name}, ${e.venue.street}, ${e.venue.postalCode} ${e.venue.city}`)}`;
  const kaufbar = !vorbei && !voll && salesOpen(e);
  const stand = vorbei ? "Dieser Abend ist vorbei" : voll ? "Ausverkauft" : e.tagline;

  const kaufen = kaufbar ? (
    <a className="b" href={e.ticketUrl} target="_blank" rel="noopener noreferrer" style={st("background: #ffd23f; color: #111")}>
      Tickets bei {e.ticketProvider}
    </a>
  ) : ersatz ? (
    <Link className="b" to={ersatz.path} style={st("background: #ffd23f; color: #111")}>
      Zum Zusatztermin am {ersatz.weekdayShort.split(" ")[1]}
    </Link>
  ) : !vorbei && !voll ? (
    <span className="b" style={st("background: #ffd23f; color: #111")}>Vorverkauf ab {e.salesStartLabel}</span>
  ) : (
    <Link className="b" to="/tickets" style={st("background: #ffd23f; color: #111")}>Alle Termine</Link>
  );

  const eckdaten: [string, string][] = [
    ["Datum", e.dateLabel],
    ["Einlass", e.doorLabel],
    ["Beginn", e.startLabel],
    ["Preis", `${e.priceLabel} pro Person`],
  ];

  return (
    <Seite pfad={e.path} farbe="#2438ff" titel={`Magic Dinner bei Regensburg: ${e.weekdayShort} – ${voll ? "ausverkauft" : "Tickets"}`} beschreibung={e.summary.slice(0, 300)}>
      <header style={st("background: var(--f); color: #fff; margin: 10px clamp(8px, 1.4vw, 20px) 0; border-radius: 28px; padding: clamp(48px, 7vw, 104px) 0 clamp(40px, 5vw, 72px)")}>
        <div className="w" style={st("display: flex; flex-wrap: wrap; gap: clamp(28px, 5vw, 80px); align-items: center")}>
          <div style={st("flex: 6 1 380px; min-width: 0")}>
            <p className="e">
              <Link to="/tickets" style={st("color: inherit")}>Tickets</Link> · {stand}
            </p>
            <h1 className="x" style={st("margin-top: 18px; font-size: clamp(3.2rem, 8vw, 8rem); color: #ffd23f")}>
              Magic Dinner
              <span style={st("display: block; color: #fff; font-size: .5em; margin-top: .15em")}>{e.dateLabel}</span>
            </h1>
            <p style={st("margin: 22px 0 0; max-width: 30em; font-size: clamp(1.1rem, 1.5vw, 1.3rem)")}>
              Im {e.venue.name} in {e.venue.regionHint}: {e.heroLine}
            </p>
            <div style={st("display: flex; flex-wrap: wrap; gap: 12px; margin-top: 26px")}>
              {kaufen}
              <a className="b" href="#abend" style={st("border: 2px solid #fff; color: #fff")}>Der Abend</a>
            </div>
          </div>
          <div style={st("flex: 5 1 320px; min-width: 0")}>
            {e.video ? (
              <video controls preload="none" playsInline poster={e.video.posterWide} style={st("display: block; width: 100%; aspect-ratio: 16 / 9; border-radius: 18px; background: #000")}>
                <source src={e.video.wide} type="video/mp4" />
              </video>
            ) : (
              <img src={e.images.wide} alt={`Magic Dinner am ${e.dateLabel} im ${e.venue.name}`} style={st("display: block; width: 100%; aspect-ratio: 16 / 9; object-fit: cover; border-radius: 18px")} />
            )}
          </div>
        </div>
        <dl className="w" style={st("display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 24px clamp(24px, 4vw, 56px); margin-top: clamp(40px, 5vw, 72px); margin-bottom: 0")}>
          {eckdaten.map(([k, v]) => (
            <div key={k}>
              <dt className="e" style={st("color: #ffd23f")}>{k}</dt>
              <dd className="h" style={st("margin: 8px 0 0; font-size: 1.5rem")}>{v}</dd>
            </div>
          ))}
        </dl>
      </header>

      <section id="abend" style={st("padding: clamp(56px, 7vw, 110px) 0; scroll-margin-top: 64px")}>
        <div className="w">
          <div className="kap rv">
            <span>01</span>
            <span>Der Abend</span>
          </div>
          <div style={st("display: flex; flex-wrap: wrap; gap: clamp(24px, 5vw, 80px); margin-top: clamp(28px, 4vw, 56px)")}>
            <div className="rv" style={st("flex: 6 1 380px; min-width: 0")}>
              <h2 className="h" style={st("font-size: clamp(2.1rem, 4.6vw, 3.9rem)")}>Drei Gänge, dazwischen Zauberei.</h2>
              {e.description.map((a) => (
                <p key={a} style={st("margin: 20px 0 0; max-width: 34em; font-size: 1.15rem; line-height: 1.6")}>{a}</p>
              ))}
            </div>
            <ul className="rv" style={st("flex: 5 1 320px; min-width: 0; list-style: none; margin: 0; padding: 0")}>
              {e.highlights.map((h, i) => (
                <li key={h} style={st("display: flex; gap: 18px; align-items: baseline; padding: 12px 0")}>
                  <span className="x" style={st("flex: none; width: 1.6em; font-size: 1.5rem; color: var(--f)")}>{String(i + 1).padStart(2, "0")}</span>
                  <span className="h" style={st("font-size: 1.3rem; line-height: 1.25")}>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="ort" style={st("background: #111; color: #fff; padding: clamp(72px, 9vw, 130px) 0")}>
        <div className="w">
          <div className="kap rv">
            <span>02</span>
            <span>Der Ort</span>
          </div>
          <div style={st("display: flex; flex-wrap: wrap; gap: clamp(28px, 5vw, 80px); align-items: center; margin-top: clamp(28px, 4vw, 56px)")}>
            <div className="rv" style={st("flex: 5 1 320px; min-width: 0")}>
              <h2 className="x" style={st("font-size: clamp(3rem, 6.4vw, 6.4rem); color: #ffd23f")}>{e.venue.name.replace("Restaurant ", "")}</h2>
              <p style={st("margin: 20px 0 0; font-size: 1.2rem")}>
                {e.venue.name}
                <br />
                {e.venue.street}, {e.venue.postalCode} {e.venue.city}
              </p>
              <div style={st("display: flex; flex-wrap: wrap; gap: 12px; margin-top: 24px")}>
                <a className="b" href={karte} target="_blank" rel="noopener noreferrer" style={st("background: #fff; color: #111")}>Route planen</a>
                <a className="b" href={e.venue.url} target="_blank" rel="noopener noreferrer" style={st("border: 2px solid #fff; color: #fff")}>Zum Restaurant</a>
              </div>
            </div>
            <img className="rv" src={e.images.tall} alt={`${e.venue.name}, ${e.venue.regionHint}`} loading="lazy" style={st("flex: 4 1 280px; min-width: 0; width: 100%; max-height: 560px; aspect-ratio: 4 / 5; object-fit: cover; border-radius: 18px")} />
          </div>
        </div>
      </section>

      <section id="fragen" style={st("padding: clamp(56px, 7vw, 110px) 0 clamp(80px, 10vw, 150px)")}>
        <div className="w">
          <div className="kap rv">
            <span>03</span>
            <span>Fragen zum Abend</span>
          </div>
        </div>
        <div className="w" style={st("display: flex; flex-wrap: wrap; gap: clamp(24px, 5vw, 80px); margin-top: clamp(28px, 4vw, 56px)")}>
          <div className="rv" style={st("flex: 4 1 280px")}>
            <h2 className="h" style={st("font-size: clamp(2.1rem, 4.6vw, 3.9rem)")}>Gut zu wissen.</h2>
            <div style={st("margin-top: 24px")}>{kaufbar && <a className="b" href={e.ticketUrl} target="_blank" rel="noopener noreferrer" style={st("background: var(--f); color: #fff")}>Tickets bei {e.ticketProvider}</a>}</div>
          </div>
          <div className="rv" style={st("flex: 7 1 420px; min-width: 0")}>
            {e.faqs.map((f) => (
              <Frage key={f.q} q={f.q} a={f.a} />
            ))}
          </div>
        </div>
      </section>

      <Anfrage nr="04" titel="Lieber auf der eigenen Feier?" text="Emilian zaubert auch auf Hochzeiten, Firmenfeiern und privaten Feiern. Schreiben Sie kurz, was geplant ist." />
    </Seite>
  );
}
