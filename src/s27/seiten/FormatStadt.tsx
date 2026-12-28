import { Link, useLocation, useParams } from "react-router-dom";
import Seite from "@/s27/Seite";
import Held from "@/s27/Held";
import { st } from "@/s27/st";
import Anfrage from "@/s27/Anfrage";
import Frage from "@/s27/Frage";
import Stimmen from "@/s27/teile/Stimmen";
import Fehlt from "./Fehlt";
import { getServiceFormat } from "@/data/serviceFormats";
import { staedte, SERVICE_STADT_SLUGS } from "@/data/staedte";
import { bookableEvents } from "@/data/events";
import { FORMAT_STADT } from "@/s27/daten/formatStadt";
import nah from "@/assets/hero-closeup.jpg";
import haende from "@/assets/haende-interaktion.jpg";

/** Bild, Farbe und Anlass je Format. */
const BILD: Record<string, { held: string; alt: string; farbe: string; anlass?: string; breit: string }> = {
  hochzeit: { held: "/b27/hochzeit.jpg", alt: "Emilian Leber zaubert für ein Brautpaar und seine Gäste", farbe: "#d63a5a", anlass: "Hochzeit", breit: haende },
  firmenfeier: { held: "/b27/firma.jpg", alt: "Emilian Leber zaubert auf einer Firmenfeier", farbe: "#2438ff", anlass: "Firmenfeier", breit: "/b27/buehne.jpg" },
  "magic-dinner": { held: "/b27/dinnerraum.jpg", alt: "Gäste beim Magic Dinner im Restaurant Wald & Wiese", farbe: "#111", breit: "/b27/dinner.jpg" },
  "close-up": { held: nah, alt: "Emilian Leber zeigt ein Kunststück direkt bei den Gästen", farbe: "#e0452c", breit: "/b27/firma.jpg" },
  buehnenshow: { held: "/b27/buehne.jpg", alt: "Emilian Leber auf der Bühne vor Publikum", farbe: "#0a7d8c", breit: "/b27/buehne2.jpg" },
};

/** /zauberer-<format>/<stadt>, /magic-dinner-<stadt>, /zaubershow-<stadt>. Service-, FAQ- und Breadcrumb-Schema schreibt der Prerender (seo-content.mjs) aus denselben Texten. */
function formatAusPfad(pathname: string): string | undefined {
  const alt = pathname.match(/^\/zauberer-([a-z-]+)\/[^/]+\/?$/);
  if (alt) return alt[1];
  if (/^\/magic-dinner-[^/]+\/?$/.test(pathname)) return "magic-dinner";
  if (/^\/zaubershow-[^/]+\/?$/.test(pathname)) return "buehnenshow";
  return undefined;
}

export default function FormatStadt() {
  const params = useParams<{ stadt: string }>();
  const { pathname } = useLocation();
  const stadtSlug = params.stadt ?? pathname.match(/^\/(?:magic-dinner|zaubershow)-([^/]+)\/?$/)?.[1];
  const slug = formatAusPfad(pathname);
  const format = slug ? getServiceFormat(slug) : undefined;
  const stadt = stadtSlug && SERVICE_STADT_SLUGS.includes(stadtSlug) ? staedte.find((s) => s.slug === stadtSlug) : undefined;
  const d = slug ? FORMAT_STADT[slug] : undefined;
  if (!format || !stadt || !d || !slug) return <Fehlt />;

  const b = BILD[slug];
  const pfad = format.canonicalPrefix ? `${format.canonicalPrefix}-${stadt.slug}` : `${format.routePrefix}/${stadt.slug}`;
  const titel = format.hero.metaTitle.replace("{stadt}", stadt.name);
  const beschreibung = format.hero.metaDescription.replace("{stadt}", stadt.name);
  const termin = slug === "magic-dinner" ? bookableEvents()[0] : undefined;
  const dunkel = b.farbe === "#111";

  return (
    <Seite pfad={pfad} farbe={dunkel ? "#2438ff" : b.farbe} titel={titel} beschreibung={beschreibung}>
      <Held bild={b.held} alt={b.alt} titel={d.heldTitel} text={d.heldText} zweit={[format.detailHref, `Mehr zu ${format.shortName}`]} />

      {termin && (
        <section style={st("background: #ffd23f; color: #111; padding: clamp(28px, 3.4vw, 44px) 0")}>
          <div className="w" style={st("display: flex; flex-wrap: wrap; gap: 16px 40px; align-items: center; justify-content: space-between")}>
            <p className="h" style={st("font-size: clamp(1.4rem, 2.4vw, 2rem); max-width: 22em")}>
              Nächster Abend mit freien Plätzen: {termin.dateLabel} im {termin.venue.name}.
            </p>
            <Link className="b" to={termin.path} style={st("background: #111; color: #fff")}>Zum Termin</Link>
          </div>
        </section>
      )}

      <section id="kurz" style={st("padding: clamp(56px, 7vw, 110px) 0")}>
        <div className="w">
          <div className="kap rv">
            <span>01</span>
            <span>{format.name} in {stadt.name}</span>
          </div>
          <div style={st("display: flex; flex-wrap: wrap; gap: clamp(28px, 5vw, 80px); align-items: center; margin-top: clamp(28px, 4vw, 56px)")}>
            <div className="rv" style={st("flex: 6 1 380px; min-width: 0")}>
              <h2 className="h" style={st("font-size: clamp(2.1rem, 4.6vw, 3.9rem); max-width: 13em")}>{d.kurzTitel}</h2>
              {d.kurz.map((a) => (
                <p key={a} style={st("margin: 20px 0 0; max-width: 34em; font-size: 1.15rem; line-height: 1.6")}>{a}</p>
              ))}
              <a className="b" href="#anfrage" style={st("margin-top: 28px; background: var(--f); color: #fff")}>Termin anfragen</a>
            </div>
            <img className="rv" src={b.breit} alt="" loading="lazy" style={st("flex: 5 1 320px; min-width: 0; width: 100%; aspect-ratio: 4 / 5; max-height: 620px; object-fit: cover; border-radius: 18px")} />
          </div>
        </div>
      </section>

      <section id="punkte" style={st("background: var(--f); color: #fff; padding: clamp(72px, 9vw, 130px) 0")}>
        <div className="w">
          <div className="kap rv">
            <span>02</span>
            <span>Was Sie bekommen</span>
          </div>
          <h2 className="x rv" style={st("margin-top: clamp(28px, 4vw, 56px); font-size: clamp(3rem, 9.4vw, 9.4rem); color: #ffd23f")}>{d.punkteTitel}</h2>
          <ul style={st(`list-style: none; margin: clamp(36px, 5vw, 72px) 0 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(${d.punkte.length % 3 === 0 ? 340 : 440}px, 100%), 1fr)); gap: clamp(36px, 5vw, 64px) clamp(32px, 6vw, 96px)`)}>
            {d.punkte.map((n, k) => (
              <li key={n.t} className="rv" style={st("display: flex; gap: clamp(16px, 2vw, 28px); align-items: baseline")}>
                <span className="x" style={st("flex: none; font-size: clamp(2.4rem, 4vw, 3.6rem); color: #ffd23f")}>{String(k + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="h" style={st("font-size: 1.7rem")}>{n.t}</h3>
                  <p style={st("margin: 10px 0 0; max-width: 26em; font-size: 1.1rem")}>{n.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="ablauf" style={st("padding: clamp(72px, 9vw, 130px) 0")}>
        <div className="w">
          <div className="kap rv">
            <span>03</span>
            <span>Ablauf</span>
          </div>
          <div style={st("display: flex; flex-wrap: wrap; gap: clamp(28px, 5vw, 80px); margin-top: clamp(28px, 4vw, 56px)")}>
            <h2 className="x rv" style={st("flex: 5 1 320px; min-width: 0; font-size: clamp(3rem, 6.4vw, 6.4rem); color: var(--f)")}>{d.ablaufTitel}</h2>
            <ol className="rv" style={st("flex: 6 1 380px; min-width: 0; list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: clamp(28px, 3.5vw, 44px)")}>
              {d.ablauf.map((s, k) => (
                <li key={s.t}>
                  <p className="e" style={st("color: var(--f)")}>Schritt {k + 1}</p>
                  <h3 className="h" style={st("margin-top: 8px; font-size: clamp(1.6rem, 2.4vw, 2.1rem)")}>{s.t}</h3>
                  <p style={st("margin: 10px 0 0; max-width: 30em; font-size: 1.1rem")}>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="ort" style={st("background: #111; color: #fff; padding: clamp(72px, 9vw, 130px) 0")}>
        <div className="w">
          <div className="kap rv">
            <span>04</span>
            <span>{stadt.name} und Umland</span>
          </div>
          <div style={st("display: flex; flex-wrap: wrap; gap: clamp(28px, 5vw, 80px); margin-top: clamp(28px, 4vw, 56px)")}>
            <h2 className="h rv" style={st("flex: 5 1 320px; min-width: 0; font-size: clamp(2.1rem, 4.6vw, 3.9rem)")}>{d.ortTitel}</h2>
            <div className="rv" style={st("flex: 6 1 380px; min-width: 0")}>
              {d.ort.map((a, i) => (
                <p key={a} style={st(`margin: ${i ? "20px" : "0"} 0 0; max-width: 34em; font-size: 1.15rem; line-height: 1.6`)}>{a}</p>
              ))}
              <div style={st("display: flex; flex-wrap: wrap; gap: 12px; margin-top: 28px")}>
                <Link className="b" to={`/zauberer/${stadt.slug}`} style={st("background: #ffd23f; color: #111")}>Zauberer in {stadt.name}</Link>
                <Link className="b" to={format.detailHref} style={st("border: 2px solid #fff; color: #fff")}>Mehr zu {format.shortName}</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Stimmen nr="05" />

      <section id="fragen" style={st("padding: clamp(56px, 7vw, 110px) 0 clamp(80px, 10vw, 150px)")}>
        <div className="w">
          <div className="kap rv">
            <span>06</span>
            <span>Häufige Fragen</span>
          </div>
        </div>
        <div className="w" style={st("display: flex; flex-wrap: wrap; gap: clamp(24px, 5vw, 80px); margin-top: clamp(28px, 4vw, 56px)")}>
          <h2 className="h rv" style={st("flex: 4 1 280px; font-size: clamp(2.1rem, 4.6vw, 3.9rem)")}>Gut zu wissen.</h2>
          <div className="rv" style={st("flex: 7 1 420px; min-width: 0")}>
            {d.fragen.map((f) => (
              <Frage key={f.q} q={f.q} a={f.a} />
            ))}
          </div>
        </div>
      </section>

      <Anfrage nr="07" titel={d.anfrageTitel} anlass={b.anlass} />
    </Seite>
  );
}
