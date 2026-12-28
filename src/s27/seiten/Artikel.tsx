import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Seite from "@/s27/Seite";
import { st } from "@/s27/st";
import Anfrage from "@/s27/Anfrage";
import NotFound from "@/pages/NotFound";
import { blogPosts, getRelatedPosts, type BlogSection } from "@/data/blogPosts";
import { titelbild, datum, marke } from "@/s27/daten/titelbilder";

const SITE = "https://www.magicel.de";

/** Anlass im Formular, passend zur Rubrik. */
const ANLASS: Record<string, string> = { Hochzeit: "Hochzeit", Firmenfeiern: "Firmenfeier" };

function Block({ s }: { s: BlogSection }) {
  switch (s.type) {
    case "heading":
      return (
        <h2 id={s.id ?? marke(s.text)} className="h" style={st("margin: clamp(40px, 5vw, 64px) 0 0; font-size: clamp(1.7rem, 2.8vw, 2.3rem); scroll-margin-top: 84px")}>
          {s.text}
        </h2>
      );
    case "quote":
      return (
        <blockquote style={st("margin: clamp(36px, 5vw, 56px) 0; padding: 0")}>
          <p className="h" style={st("font-size: clamp(1.7rem, 3vw, 2.5rem); line-height: 1.15; color: var(--f)")}>{s.text}</p>
          {s.attribution && <footer className="m" style={st("margin-top: 12px; font-size: 15px")}>{s.attribution}</footer>}
        </blockquote>
      );
    case "list": {
      const L = s.ordered ? "ol" : "ul";
      return (
        <L style={st("margin: 20px 0 0; padding-left: 1.3em; font-size: 1.15rem; line-height: 1.6")}>
          {s.items.map((i) => (
            <li key={i} style={st("margin-top: 8px")}>{i}</li>
          ))}
        </L>
      );
    }
    case "callout":
      return (
        <aside style={st("margin: clamp(36px, 5vw, 56px) 0; padding: clamp(24px, 3vw, 36px); border-radius: 18px; background: #ffd23f; color: #111")}>
          <p className="e">{s.eyebrow}</p>
          <p className="h" style={st("margin-top: 10px; font-size: 1.45rem; line-height: 1.25")}>{s.text}</p>
        </aside>
      );
    default:
      return <p style={st("margin: 20px 0 0; font-size: 1.15rem; line-height: 1.65")}>{s.text}</p>;
  }
}

/** /blog/:slug: ein Magazin-Artikel. */
export default function Artikel() {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);

  useEffect(() => {
    if (post) window.scrollTo(0, 0);
  }, [post]);

  if (!post) return <NotFound />;

  const url = `${SITE}/blog/${post.slug}`;
  const zeit = `${post.date}T09:00:00+01:00`;
  const inhalt = post.sections.filter((s): s is Extract<BlogSection, { type: "heading" }> => s.type === "heading");
  const weitere = getRelatedPosts(post.slug, 3);

  return (
    <Seite pfad={`/blog/${post.slug}`} farbe="#2438ff" titel={post.title.length > 44 ? post.title : `${post.title} | Emilian Leber`} beschreibung={post.excerpt.slice(0, 160)}>
      <Helmet>
        <meta property="og:type" content="article" />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={`${SITE}/og-image.jpg`} />
        <meta property="article:published_time" content={zeit} />
        <meta property="article:author" content={post.author.name} />
        <meta property="article:section" content={post.category} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.excerpt,
            image: `${SITE}/og-image.jpg`,
            datePublished: zeit,
            dateModified: zeit,
            author: { "@type": "Person", name: post.author.name, url: `${SITE}/ueber-mich` },
            publisher: { "@type": "Person", name: "Emilian Leber", url: SITE },
            mainEntityOfPage: { "@type": "WebPage", "@id": url },
            keywords: post.tags.join(", "),
            articleSection: post.category,
            wordCount: post.words,
            inLanguage: "de-DE",
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Start", item: `${SITE}/` },
              { "@type": "ListItem", position: 2, name: "Magazin", item: `${SITE}/blog` },
              { "@type": "ListItem", position: 3, name: post.title, item: url },
            ],
          })}
        </script>
      </Helmet>

      <article>
        <header className="w" style={st("padding-top: clamp(40px, 6vw, 88px)")}>
          <p className="e">
            <Link to="/blog" style={st("color: inherit")}>Magazin</Link>
            <span style={st("color: var(--f)")}> · {post.category}</span>
          </p>
          <h1 className="h" style={st("margin-top: 18px; max-width: 17em; font-size: clamp(2.5rem, 6vw, 5.2rem); line-height: 1.02")}>{post.title}</h1>
          <p style={st("margin: 24px 0 0; max-width: 34em; font-size: clamp(1.15rem, 1.6vw, 1.4rem); line-height: 1.5")}>{post.excerpt}</p>
          <p className="m" style={st("margin: 20px 0 0; font-size: 15px")}>
            {post.author.name} · {datum(post.date)} · {post.readTime} Lesezeit
          </p>
          <img src={titelbild(post.cover)} alt="" style={st("display: block; width: 100%; aspect-ratio: 21 / 9; object-fit: cover; border-radius: 22px; margin-top: clamp(32px, 4vw, 56px)")} />
        </header>

        <div className="w" style={st("display: flex; flex-wrap: wrap; gap: clamp(24px, 5vw, 80px); padding-top: clamp(40px, 5vw, 72px); padding-bottom: clamp(72px, 9vw, 130px)")}>
          {inhalt.length > 1 && (
            <nav aria-label="Inhalt" style={st("flex: 3 1 220px; align-self: flex-start")}>
              <p className="e" style={st("color: var(--f)")}>Inhalt</p>
              <ol style={st("list-style: none; margin: 12px 0 0; padding: 0")}>
                {inhalt.map((h) => (
                  <li key={h.text}>
                    <a href={`#${h.id ?? marke(h.text)}`} style={st("display: flex; align-items: center; min-height: 44px; color: inherit; text-decoration: none; font-weight: 600; line-height: 1.3")}>
                      {h.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <div style={st("flex: 8 1 480px; min-width: 0; max-width: 44rem")}>
            {post.sections.map((s, i) => (
              <Block key={i} s={s} />
            ))}
            {post.relatedPages && post.relatedPages.length > 0 && (
              <div style={st("margin-top: clamp(40px, 5vw, 64px)")}>
                <p className="e" style={st("color: var(--f)")}>Passt dazu</p>
                <ul style={st("list-style: none; margin: 8px 0 0; padding: 0")}>
                  {post.relatedPages.map((r) => (
                    <li key={r.href}>
                      <Link to={r.href} className="h" style={st("display: inline-flex; align-items: center; min-height: 48px; font-size: 1.3rem; color: inherit; text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 5px")}>
                        {r.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </article>

      <section aria-label="Weitere Artikel" style={st("background: #111; color: #fff; padding: clamp(72px, 9vw, 130px) 0")}>
        <div className="w">
          <div className="kap">
            <span>→</span>
            <span>Weiterlesen</span>
          </div>
          <ul style={st("list-style: none; margin: clamp(32px, 4vw, 56px) 0 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr)); gap: clamp(36px, 4vw, 48px) clamp(24px, 3vw, 40px)")}>
            {weitere.map((p) => (
              <li key={p.slug}>
                <Link to={`/blog/${p.slug}`} className="mz" style={st("display: block; color: inherit; text-decoration: none")}>
                  <div style={st("overflow: hidden; border-radius: 14px")}>
                    <img src={titelbild(p.cover)} alt="" loading="lazy" style={st("display: block; width: 100%; aspect-ratio: 3 / 2; object-fit: cover")} />
                  </div>
                  <p className="e" style={st("margin-top: 18px; color: #ffd23f")}>{p.category}</p>
                  <h3 className="h" style={st("margin-top: 10px; font-size: 1.5rem; line-height: 1.12")}>{p.title}</h3>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Anfrage nr="→" anlass={ANLASS[post.category]} />
    </Seite>
  );
}
