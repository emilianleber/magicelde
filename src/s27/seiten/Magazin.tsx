import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Seite from "@/s27/Seite";
import Held from "@/s27/Held";
import { st } from "@/s27/st";
import Anfrage from "@/s27/Anfrage";
import { blogPosts, CATEGORIES, FEATURED_SLUG, type BlogPost } from "@/data/blogPosts";
import { wissenTopics } from "@/data/wissenTopics";
import { titelbild, datum } from "@/s27/daten/titelbilder";

const nachDatum = (a: BlogPost, b: BlogPost) => b.date.localeCompare(a.date);

/** /blog: Übersicht des Magazins. */
export default function Magazin() {
  const [rubrik, setRubrik] = useState("Alle");
  const alle = useMemo(() => [...blogPosts].sort(nachDatum), []);
  const oben = alle.find((p) => p.slug === FEATURED_SLUG) ?? alle[0];
  const rubriken = CATEGORIES.filter((c) => c === "Alle" || alle.some((p) => p.category === c));
  const liste = alle.filter((p) => p.slug !== oben.slug && (rubrik === "Alle" || p.category === rubrik));

  return (
    <Seite
      pfad="/blog"
      farbe="#2438ff"
      titel="Magazin: Ratgeber rund um Zauberer, Hochzeit und Firmenfeier | Emilian Leber"
      beschreibung="Das Magazin von Zauberer Emilian Leber: Ratgeber zu Hochzeit, Firmenfeier, Weihnachtsfeier und Magic Dinner. Mit Antworten auf die Fragen vor der Buchung."
    >
      <Held
        bild="/b27/dinner.jpg"
        alt="Emilian Leber hält ein Heft und ein herausgerissenes Stück Papier hoch, eine Zuschauerin lacht"
        titel="Das Magazin."
        text="Ratgeber für alle, die eine Feier planen: was ein Zauberer am Abend macht, wann er am besten auftritt und worauf es bei der Buchung ankommt."
        knopf="Termin anfragen"
        zweit={["/faq", "Häufige Fragen"]}
        stimmen="/referenzen"
      />

      <section id="empfohlen" style={st("padding: clamp(56px, 7vw, 110px) 0 0")}>
        <div className="w">
          <div className="kap rv">
            <span>01</span>
            <span>Zuerst lesen</span>
          </div>
          <Link to={`/blog/${oben.slug}`} className="rv" style={st("display: flex; flex-wrap: wrap; gap: clamp(28px, 5vw, 80px); align-items: center; margin-top: clamp(28px, 4vw, 56px); color: inherit; text-decoration: none")}>
            <div style={st("flex: 6 1 380px; min-width: 0; overflow: hidden; border-radius: 18px")}>
              <img src={titelbild(oben.cover)} alt="" style={st("display: block; width: 100%; aspect-ratio: 3 / 2; object-fit: cover")} />
            </div>
            <div style={st("flex: 5 1 340px; min-width: 0")}>
              <p className="e" style={st("color: var(--f)")}>{oben.category} · {oben.readTime}</p>
              <h2 className="h" style={st("margin-top: 14px; font-size: clamp(2.1rem, 4.2vw, 3.6rem)")}>{oben.title}</h2>
              <p style={st("margin: 18px 0 0; max-width: 30em; font-size: 1.15rem")}>{oben.excerpt}</p>
              <span className="b" style={st("margin-top: 24px; background: #111; color: #fff")}>Artikel lesen</span>
            </div>
          </Link>
        </div>
      </section>

      <section id="artikel" style={st("padding: clamp(72px, 9vw, 130px) 0 0; scroll-margin-top: 64px")}>
        <div className="w">
          <div className="kap rv">
            <span>02</span>
            <span>{alle.length} Artikel</span>
          </div>
          <h2 className="x rv" style={st("margin-top: clamp(28px, 4vw, 56px); font-size: clamp(3rem, 9.4vw, 9.4rem); color: var(--f)")}>Alle Artikel</h2>
          <div role="group" aria-label="Rubrik" className="rv" style={st("display: flex; flex-wrap: wrap; gap: 8px; margin-top: clamp(28px, 4vw, 48px)")}>
            {rubriken.map((c) => (
              <button key={c} type="button" aria-pressed={c === rubrik} onClick={() => setRubrik(c)} style={st(`min-height: 48px; padding: 0 20px; border-radius: 999px; border: 2px solid #111; font-weight: 700; font-size: 16px; cursor: pointer; background: ${c === rubrik ? "#111" : "transparent"}; color: ${c === rubrik ? "#fff" : "#111"}`)}>
                {c}
              </button>
            ))}
          </div>
          <ul className="mgl" style={st("list-style: none; margin: clamp(36px, 5vw, 64px) 0 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(min(320px, 100%), 1fr)); gap: clamp(40px, 5vw, 72px) clamp(24px, 3vw, 40px)")}>
            {liste.map((p) => (
              <li key={p.slug}>
                <Link to={`/blog/${p.slug}`} className="mz" style={st("display: block; color: inherit; text-decoration: none")}>
                  <div style={st("overflow: hidden; border-radius: 14px")}>
                    <img src={titelbild(p.cover)} alt="" loading="lazy" style={st("display: block; width: 100%; aspect-ratio: 3 / 2; object-fit: cover")} />
                  </div>
                  <p className="e" style={st("margin-top: 18px; color: var(--f)")}>{p.category}</p>
                  <h3 className="h" style={st("margin-top: 10px; font-size: 1.6rem; line-height: 1.12")}>{p.title}</h3>
                  <p className="m" style={st("margin: 10px 0 0; font-size: 15px")}>{datum(p.date)} · {p.readTime}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="wissen" style={st("padding: clamp(72px, 9vw, 130px) 0 clamp(80px, 10vw, 150px)")}>
        <div className="w">
          <div className="kap rv">
            <span>03</span>
            <span>Kurz erklärt</span>
          </div>
          <div style={st("display: flex; flex-wrap: wrap; gap: clamp(24px, 5vw, 80px); margin-top: clamp(28px, 4vw, 56px)")}>
            <h2 className="h rv" style={st("flex: 4 1 280px; font-size: clamp(2.1rem, 4.6vw, 3.9rem)")}>Begriffe, die bei der Planung fallen.</h2>
            <ul className="rv" style={st("flex: 7 1 420px; min-width: 0; list-style: none; margin: 0; padding: 0")}>
              {wissenTopics.map((t) => (
                <li key={t.slug}>
                  <Link to={`/wissen/${t.slug}`} className="h" style={st("display: flex; align-items: center; justify-content: space-between; gap: 20px; min-height: 68px; font-size: 1.5rem; color: inherit; text-decoration: none")}>
                    {t.title}
                    <svg aria-hidden="true" viewBox="0 0 20 20" width="22" height="22" style={st("flex: none")}>
                      <path d="M4 10h11M10.5 5l5 5-5 5" fill="none" strokeWidth="2.4" style={st("stroke: var(--f)")} />
                    </svg>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Anfrage nr="04" />
    </Seite>
  );
}
