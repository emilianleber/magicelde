import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Seite from "@/s27/Seite";
import { st } from "@/s27/st";
import Anfrage from "@/s27/Anfrage";
import NotFound from "@/pages/NotFound";
import { getWissenTopic, wissenTopics } from "@/data/wissenTopics";
import { SITE_URL, BUSINESS_ID } from "@/lib/schemaHelpers";

/** /wissen/:slug: ein Begriff, kurz erklärt. */
export default function Wissen() {
  const { slug } = useParams<{ slug: string }>();
  const topic = slug ? getWissenTopic(slug) : undefined;

  useEffect(() => {
    if (topic) window.scrollTo(0, 0);
  }, [topic]);

  if (!topic) return <NotFound />;

  const url = `${SITE_URL}/wissen/${topic.slug}`;
  const begriff = topic.title.replace(/^Was ist /, "").replace(/\?$/, "");
  const verwandt = (topic.relatedTopics ?? [])
    .map((s) => wissenTopics.find((t) => t.slug === s))
    .filter((t): t is (typeof wissenTopics)[number] => Boolean(t));

  return (
    <Seite pfad={`/wissen/${topic.slug}`} farbe="#2438ff" titel={topic.metaTitle} beschreibung={topic.metaDescription}>
      <Helmet>
        <meta property="og:type" content="article" />
        <meta property="og:url" content={url} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: topic.title,
            description: topic.shortDefinition,
            url,
            image: `${SITE_URL}/og-image.jpg`,
            author: { "@id": `${SITE_URL}/#person` },
            publisher: { "@id": BUSINESS_ID },
            inLanguage: "de-DE",
            mainEntityOfPage: { "@type": "WebPage", "@id": url },
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "DefinedTerm",
            name: begriff,
            description: topic.shortDefinition,
            inDefinedTermSet: `${SITE_URL}/blog`,
            url,
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Start", item: `${SITE_URL}/` },
              { "@type": "ListItem", position: 2, name: "Magazin", item: `${SITE_URL}/blog` },
              { "@type": "ListItem", position: 3, name: topic.title, item: url },
            ],
          })}
        </script>
      </Helmet>

      <article>
        <header style={st("background: var(--f); color: #fff; margin: 10px clamp(8px, 1.4vw, 20px) 0; border-radius: 28px; padding: clamp(56px, 8vw, 120px) 0 clamp(48px, 6vw, 88px)")}>
          <div className="w">
            <p className="e">
              <Link to="/blog" style={st("color: inherit")}>Magazin</Link> · Kurz erklärt
            </p>
            <h1 className="x" style={st("margin-top: 20px; font-size: clamp(3rem, 9vw, 9rem); color: #ffd23f")}>{topic.title}</h1>
            <p className="h" style={st("margin-top: clamp(24px, 3vw, 40px); max-width: 30em; font-size: clamp(1.35rem, 2.2vw, 1.9rem); line-height: 1.25")}>{topic.shortDefinition}</p>
          </div>
        </header>

        <div className="w" style={st("padding-top: clamp(40px, 5vw, 72px); padding-bottom: clamp(72px, 9vw, 130px)")}>
          <div style={st("max-width: 44rem")}>
            {topic.sections.map((s, i) =>
              s.type === "heading" ? (
                <h2 key={i} className="h" style={st("margin: clamp(40px, 5vw, 64px) 0 0; font-size: clamp(1.7rem, 2.8vw, 2.3rem)")}>{s.text}</h2>
              ) : s.type === "list" ? (
                <ul key={i} style={st("margin: 20px 0 0; padding-left: 1.3em; font-size: 1.15rem; line-height: 1.6")}>
                  {(s.items ?? []).map((it) => (
                    <li key={it} style={st("margin-top: 8px")}>{it}</li>
                  ))}
                </ul>
              ) : (
                <p key={i} style={st("margin: 20px 0 0; font-size: 1.15rem; line-height: 1.65")}>{s.text}</p>
              ),
            )}
          </div>

          {(verwandt.length > 0 || (topic.relatedPages?.length ?? 0) > 0) && (
            <div style={st("display: flex; flex-wrap: wrap; gap: clamp(32px, 5vw, 80px); margin-top: clamp(56px, 7vw, 96px)")}>
              {verwandt.length > 0 && (
                <div style={st("flex: 1 1 280px")}>
                  <p className="e" style={st("color: var(--f)")}>Verwandte Begriffe</p>
                  <ul style={st("list-style: none; margin: 8px 0 0; padding: 0")}>
                    {verwandt.map((t) => (
                      <li key={t.slug}>
                        <Link to={`/wissen/${t.slug}`} className="h" style={st("display: inline-flex; align-items: center; min-height: 48px; font-size: 1.3rem; color: inherit; text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 5px")}>{t.title}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {topic.relatedPages && topic.relatedPages.length > 0 && (
                <div style={st("flex: 1 1 280px")}>
                  <p className="e" style={st("color: var(--f)")}>Passt dazu</p>
                  <ul style={st("list-style: none; margin: 8px 0 0; padding: 0")}>
                    {topic.relatedPages.map((r) => (
                      <li key={r.href}>
                        <Link to={r.href} className="h" style={st("display: inline-flex; align-items: center; min-height: 48px; font-size: 1.3rem; color: inherit; text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 5px")}>{r.title}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </article>

      <Anfrage nr="→" />
    </Seite>
  );
}
