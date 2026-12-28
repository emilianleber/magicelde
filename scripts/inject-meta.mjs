/**
 * Post-build: schreibt route-spezifische dist/<path>/index.html mit
 *   - korrektem <title>, <meta description>, <link canonical>, og:*, twitter:*
 *   - JSON-LD im <head> (Single Source — react-helmet-async@3 rendert keine
 *     <script>-Tags; siehe scripts/seo-content.mjs)
 *   - statischem Body-Content (H1/H2/H3, Text, interne+externe Links, FAQ)
 *     INNERHALB #root, damit No-JS-/AI-Crawler echten Inhalt sehen.
 *
 * Vercel serviert statische Dateien vor den SPA-Rewrites — funktioniert out-of-the-box.
 *
 * Daten (Single Source of Truth = .ts-Files) werden via esbuild voll geladen
 * (createRenderer().data, siehe seo-content.mjs) — kein fragiles Regex.
 *
 * Output: Hauptseiten + Region-Staedte (staedte.ts) + Format×Stadt nur fuer
 *   SERVICE_STADT_SLUGS + Blog + Wissen (deckungsgleich mit sitemap.xml).
 */
import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { join } from 'path';
import { createRenderer } from './seo-content.mjs';

// Single Source fuer Titel/Beschreibung — dieselbe Datei liest VoltageShell im
// Browser. Vorher gab es pro Seite zwei verschiedene Titel (22.09.2026).
const SEO_META = JSON.parse(readFileSync(join(process.cwd(), 'src/data/seoMeta.json'), 'utf8'));

const BASE = 'https://www.magicel.de';
const ROOT = process.cwd();
const DIST = join(ROOT, 'dist');

/* ────────────────────────────────────────────────────────────
   Daten kommen aus createRenderer().data (siehe scripts/seo-content.mjs).
   Dort werden die .ts-Datendateien via esbuild voll-fidelity geladen —
   kein fragiles Regex-Parsing über verschachtelte Objekte. Das fixt u.a.
   die fehlerhafte canonicalPrefix-Heuristik der alten Regex-Loader, die
   hochzeit/firmenfeier/close-up faelschlich auf /magic-dinner- bzw.
   /zaubershow- umbog (Kollision → 327 Service-Stadt-Seiten fehlten).
   ──────────────────────────────────────────────────────────── */

/* ────────────────────────────────────────────────────────────
   Statische Routen (Single Source of Truth — synchronisiert
   mit scripts/generate-sitemap.mjs)
   ──────────────────────────────────────────────────────────── */

const staticRoutes = [
  {
    path: '/',
    title: '★ Emilian Leber · Zauberer für Hochzeit + Firmenfeier',
    description: 'Emilian Leber — Zauberer für Hochzeiten, Firmenfeiern und Events. Comedy, Mentalmagie, Magic Dinner. 200+ Events seit 2016. 5,0★ bei Google. Jetzt unverbindlich anfragen.',
    ogTitle: 'Emilian Leber — Zauberer · 5,0★ bei Google',
  },
  {
    path: '/hochzeit',
    title: '★ Hochzeitszauberer — Emilian Leber · Sektempfang + Show',
    description: 'Hochzeitszauberer Emilian Leber: Close-Up beim Sektempfang, Tisch-zu-Tisch beim Dinner, Bühnen-Highlight vor dem Tanz. 100+ Hochzeiten begleitet. 5,0★ bei Google.',
    ogTitle: 'Hochzeitszauberer — 100+ Hochzeiten · 5,0★ bei Google',
  },
  {
    path: '/firmenfeiern',
    title: '★ Zauberer Firmenfeier — Emilian Leber · Premium-Entertainment',
    description: 'Zauberer für Firmenfeiern: Vorstandsdinner, Weihnachtsfeier, Gala. DAX-Konzerne bis Mittelstand. Insider-Pointen aus dem Briefing. 200+ Events. 5,0★ bei Google.',
    ogTitle: 'Zauberer Firmenfeier — 200+ Events · 5,0★ bei Google',
  },
  {
    path: '/zauberer-weihnachtsfeier',
    title: 'Zauberer Weihnachtsfeier — Regensburg & Bayern | Emilian Leber',
    description: '',
    ogTitle: '',
  },
  // Design 2027: neue Seiten (Titel/Beschreibung aus seoMeta.json)
  { path: '/zauberer-sommerfest', title: 'Zauberer fürs Sommerfest | Emilian Leber', description: '', ogTitle: '' },
  { path: '/show-planer', title: 'Show-Planer | Emilian Leber', description: '', ogTitle: '' },
  {
    path: '/magic-dinner',
    title: '★ Magic Dinner — Emilian Leber · Close-Up am Tisch',
    description: 'Magic Dinner mit Emilian Leber: Mehrgänge-Abend mit Close-Up-Magie direkt am Tisch. Spezialgebiet seit 2023. Hauspartner Wald & Wiese in Sinzing. 5,0★ bei Google.',
    ogTitle: 'Magic Dinner — Spezialgebiet seit 2023 · 5,0★ bei Google',
  },
  {
    path: '/tickets',
    title: 'Tickets & Termine | Emilian Leber',
    description: 'Öffentliche Termine von Zauberkünstler Emilian Leber — Tickets direkt online.',
    ogTitle: 'Tickets & Termine — Emilian Leber',
    ogImage: '/events/magic-dinner-2027-02-27-16x9.jpg',
  },
  // Event-Detailseiten (src/data/events.ts) — Titel/Beschreibung aus seoMeta.json
  {
    path: '/tickets/magic-dinner-regensburg-sinzing-2027',
    title: 'Magic Dinner bei Regensburg: 20.02.2027 – ausverkauft',
    description: 'Magic Dinner am 20.02.2027 im Wald & Wiese, Sinzing bei Regensburg — ausverkauft. Zusatztermin am 27.02.2027.',
    ogTitle: 'Magic Dinner · Eine Show in 3 Gängen — Sa 20.02.2027 · ausverkauft',
    ogImage: '/events/magic-dinner-2027-02-20-16x9.jpg',
  },
  {
    path: '/tickets/magic-dinner-regensburg-sinzing-2027-02-27',
    title: 'Magic Dinner bei Regensburg: 27.02.2027 – Tickets',
    description: 'Zusatztermin: Magic Dinner am 27.02.2027 im Wald & Wiese, Sinzing bei Regensburg.',
    ogTitle: 'Magic Dinner · Eine Show in 3 Gängen — Zusatztermin Sa 27.02.2027',
    ogImage: '/events/magic-dinner-2027-02-27-16x9.jpg',
  },
  {
    path: '/buchung',
    title: 'Zauberer buchen – Emilian Leber | Unverbindlich anfragen',
    description: 'Zauberer buchen: Emilian Leber kostenlos und unverbindlich anfragen. Für Firmenfeiern, Hochzeiten, Geburtstage und Events deutschlandweit.',
    ogTitle: 'Zauberer buchen – Emilian Leber',
  },
  {
    path: '/event-agenturen',
    title: 'Zauberer für Event-Agenturen – Emilian Leber | White-Label & Premium-Acts',
    description: 'Event-Agenturen: Verlässlicher Showact mit Pressekit, Tech-Rider und kurzen Reaktionszeiten. Über 100 Firmenevents, deutschlandweit buchbar — Emilian Leber.',
    ogTitle: 'Zauberer für Event-Agenturen – Emilian Leber',
  },
  {
    path: '/messe-magier',
    title: 'Messe-Magier – Emilian Leber | Standmagie & Lead-Magnet',
    description: 'Messe-Magier Emilian Leber: Standmagie, die Besucher anzieht und Gespräche eröffnet. Branded Routinen, professioneller Auftritt, messbarer Lead-Effekt.',
    ogTitle: 'Messe-Magier – Emilian Leber | Standmagie',
  },
  {
    path: '/buehnenshow',
    title: '★ Zaubershow — Emilian Leber · Comedy + Mental',
    description: 'Bühnenshow von Emilian Leber: 30-60 Min Comedy-Zaubershow mit Mentalmagie und Standing-Ovation-Finale. Greatest-Talent-Finalist. 5,0★ bei Google.',
    ogTitle: 'Bühnenshow — Greatest-Talent-Finalist · 5,0★ bei Google',
  },
  {
    path: '/close-up',
    title: '★ Close-Up Magie — Emilian Leber · Tischzauberei',
    description: 'Close-Up Magie von Emilian Leber: Karten in eurer Hand, Münzen, Mentaleffekte. Walk-Around beim Empfang, Tisch-zu-Tisch beim Dinner. 100+ Close-Up-Auftritte. 5,0★ bei Google.',
    ogTitle: 'Close-Up Magie — 100+ Auftritte · 5,0★ bei Google',
  },
  {
    path: '/geburtstage',
    title: '★ Zauberer Geburtstag — Emilian Leber · Runder Tag',
    description: 'Zauberer für runde Geburtstage: Close-Up am Tisch + Comedy-Bühnenshow für Erwachsene. 80+ Geburtstage von 30er bis Goldene. 5,0★ bei Google.',
    ogTitle: 'Zauberer für Geburtstage — 80+ Feiern · 5,0★ bei Google',
  },
  {
    path: '/comedy-zauberei',
    title: 'Comedy-Zauberei – Emilian Leber | Wenn Magie auf Pointe trifft',
    description: 'Comedy-Zauberei von Emilian Leber: Magie und Humor verschmelzen — Routinen, die nicht nur staunen lassen, sondern lachen. Für Firmenfeiern, Galas und Events.',
    ogTitle: 'Comedy-Zauberei – Emilian Leber',
  },
  {
    path: '/moderation',
    title: 'Moderator & Zauberer – Emilian Leber | Event-Moderation',
    description: 'Emilian Leber als Moderator und Zauberer: Professionelle Event-Moderation mit magischen Elementen für Firmenfeiern, Galas und Preisverleihungen.',
    ogTitle: 'Moderator & Zauberer – Emilian Leber',
  },
  {
    path: '/referenzen',
    title: '★ Referenzen — Emilian Leber · 18 Kunden-Cases',
    description: 'Referenzen Emilian Leber: VKB, STRABAG, XXXLutz, Sparkasse, Stadt Regensburg, Stadt Deggendorf u.v.m. Jeder Case mit Anlass, Konzept und Story. 5,0★ bei Google.',
    ogTitle: 'Referenzen — 18 Kunden-Cases · 5,0★ bei Google',
  },
  {
    path: '/ueber-mich',
    title: 'Über Emilian Leber – Zauberer & Showkünstler aus Regensburg',
    description: 'Emilian Leber – professioneller Zauberer und Showkünstler aus Regensburg. Modernes Entertainment für Firmenfeiern, Hochzeiten und Events deutschlandweit.',
    ogTitle: 'Über Emilian Leber – Zauberer & Showkünstler',
  },
  {
    path: '/kontakt',
    title: 'Kontakt – Emilian Leber | Zauberer anfragen',
    description: 'Kontaktieren Sie Emilian Leber für eine unverbindliche Anfrage. Zauberer für Firmenfeiern, Hochzeiten und Events – deutschlandweit buchbar.',
    ogTitle: 'Kontakt – Emilian Leber | Zauberer anfragen',
  },
  {
    path: '/presse',
    title: 'Presse: Fotos, Texte und Fakten | Emilian Leber',
    description: 'Pressematerial zu Emilian Leber, Zauberkünstler aus Regensburg: Fotos, Biografie in drei Längen und Fakten für Medien und Veranstalter.',
    ogTitle: '',
  },
  {
    path: '/blog',
    title: 'Magazin: Zauberer buchen, Hochzeit, Firmenfeier | Emilian Leber',
    description: 'Das Magazin von Emilian Leber: Artikel zu Zauberei auf Hochzeit, Firmenfeier und Weihnachtsfeier, zum Magic Dinner und zur Bühnenshow.',
    ogTitle: '',
  },
  {
    path: '/faq',
    title: 'FAQ – Häufige Fragen zum Zauberer buchen | Emilian Leber',
    description: 'Häufige Fragen zum Zauberer buchen: Kosten, Ablauf, Formate und mehr. Emilian Leber beantwortet alle Fragen rund um Close-Up Magie, Bühnenshow und Magic Dinner.',
    ogTitle: 'FAQ – Zauberer buchen | Emilian Leber',
  },
  {
    path: '/datenschutz',
    title: 'Datenschutz | Emilian Leber',
    description: 'Datenschutzerklärung von Emilian Leber, Zauberkünstler aus Regensburg.',
    ogTitle: '',
  },
  {
    path: '/impressum',
    title: 'Impressum | Emilian Leber',
    description: 'Impressum und rechtliche Angaben von Emilian Leber, Zauberkünstler aus Regensburg.',
    ogTitle: '',
  },
  {
    path: '/agb',
    title: 'AGB | Emilian Leber',
    description: 'Allgemeine Geschäftsbedingungen von Emilian Leber für Auftritte, Shows und Moderationen.',
    ogTitle: '',
  },
];

/* ────────────────────────────────────────────────────────────
   Meta-Injection in dist/index.html-Shell
   ──────────────────────────────────────────────────────────── */

function esc(s) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function injectMeta(html, { title, description, canonical, ogTitle, ogImage }) {
  const img = ogImage ? (ogImage.startsWith('http') ? ogImage : `${BASE}${ogImage}`) : null;
  const withImg = (h) =>
    img
      ? h
          .replace(/(<meta\s+property="og:image"\s+content=")[^"]*(")/, `$1${esc(img)}$2`)
          .replace(/(<meta\s+name="twitter:image"\s+content=")[^"]*(")/, `$1${esc(img)}$2`)
      : h;
  return withImg(html)
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/,
      `$1${esc(description)}$2`)
    .replace(/(<link\s+rel="canonical"\s+href=")[^"]*(")/,
      `$1${esc(canonical)}$2`)
    .replace(/(<meta\s+property="og:url"\s+content=")[^"]*(")/,
      `$1${esc(canonical)}$2`)
    .replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/,
      `$1${esc(ogTitle || title)}$2`)
    .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/,
      `$1${esc(description.substring(0, 200))}$2`)
    .replace(/(<meta\s+name="twitter:title"\s+content=")[^"]*(")/,
      `$1${esc(ogTitle || title)}$2`);
}

/**
 * Injiziert die zwei statischen SEO-Teile:
 *   - parts.jsonLd → vor </head> (persistent; sichtbar für No-JS-Crawler
 *     UND Googlebot). react-helmet-async@3 rendert <script>-Tags nicht,
 *     deshalb ist dieses Build-time-JSON-LD die Single Source of Truth.
 *     Kein Rating-/Review-Markup (selbst eingebundene Bewertungen
 *     sind für Google nicht zulässig, siehe seo-content.mjs).
 *   - parts.body → INNERHALB #root. React (createRoot, kein hydrateRoot)
 *     leert #root beim Mount → kein doppelter sichtbarer Inhalt für JS-User.
 * Replacement-Funktion statt String, damit '$' im Content nicht als
 * Replace-Pattern ($&, $1 …) interpretiert wird.
 */
function injectStatic(html, parts) {
  if (!parts || (!parts.jsonLd && !parts.body)) return html;
  let out = html;
  if (parts.jsonLd) {
    out = out.replace('</head>', () => `    ${parts.jsonLd}\n  </head>`);
  }
  if (parts.body) {
    out = out.replace(
      '<div id="root"></div>',
      () => `<div id="root">${parts.body}</div>`
    );
  }
  return out;
}

function writeRoute(routePath, html) {
  if (routePath === '/') {
    writeFileSync(join(DIST, 'index.html'), html);
  } else {
    const dir = join(DIST, routePath.slice(1));
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'index.html'), html);
  }
}

/* ────────────────────────────────────────────────────────────
   Main
   ──────────────────────────────────────────────────────────── */

const baseHtml = readFileSync(join(DIST, 'index.html'), 'utf-8');
const renderer = await createRenderer();
let count = 0;

// 1) Statische Hauptseiten (23)
for (const route of staticRoutes) {
  const m = SEO_META.pages[route.path];
  const r = m ? { ...route, title: m.title, description: m.description, ogTitle: m.title } : route;
  const canonical = `${BASE}${r.path}`;
  const html = injectMeta(baseHtml, { ...r, canonical });
  const injection =
    r.path === '/'
      ? renderer.render({ kind: 'home' })
      : renderer.render({ kind: 'static', path: r.path, route: r });
  writeRoute(r.path, injectStatic(html, injection));
  count++;
}

// 2) Stadt-Pages /zauberer/:stadt (Einsatzgebiet, staedte.ts)
const cities = renderer.data.cities;
if (cities.length === 0) throw new Error('inject-meta: keine Städte aus staedte.ts geladen');
for (const c of cities) {
  const canonical = `${BASE}/zauberer/${c.slug}`;
  const title = SEO_META.city.title.replace(/\{stadt\}/g, c.name);
  const description = SEO_META.city.description.replace(/\{stadt\}/g, c.name);
  const ogTitle = title;
  const html = injectMeta(baseHtml, { title, description, canonical, ogTitle });
  const injection = renderer.render({ kind: 'city', citySlug: c.slug });
  writeRoute(`/zauberer/${c.slug}`, injectStatic(html, injection));
  count++;
}

const serviceCities = cities.filter((c) => renderer.data.serviceCitySlugs.includes(c.slug));
// 3) Service-Stadt-Kombis /zauberer-{service}/{stadt} — nur SERVICE_STADT_SLUGS
// Ausnahme: Formate mit canonicalPrefix (z.B. magic-dinner) werden unter
// /magic-dinner-{stadt} prerendert statt unter /zauberer-magic-dinner/{stadt}.
// Die Alt-URL wird per Vercel-301 auf die Neu-URL weitergeleitet (vercel.json).
const formats = renderer.data.formats;
if (formats.length === 0) throw new Error('inject-meta: keine Service-Formate aus serviceFormats.ts geladen');
for (const f of formats) {
  for (const c of serviceCities) {
    const urlPath = f.canonicalPrefix
      ? `${f.canonicalPrefix}-${c.slug}`
      : `${f.routePrefix}/${c.slug}`;
    const canonical = `${BASE}${urlPath}`;
    const title = f.hero.metaTitle.replace(/\{stadt\}/g, c.name);
    const description = f.hero.metaDescription.replace(/\{stadt\}/g, c.name);
    const html = injectMeta(baseHtml, { title, description, canonical, ogTitle: title });
    const injection = renderer.render({
      kind: 'serviceCity',
      formatSlug: f.slug,
      citySlug: c.slug,
      urlPath,
    });
    writeRoute(urlPath, injectStatic(html, injection));
    count++;
  }
}

// 4) Blog-Posts /blog/:slug (18)
const posts = renderer.data.blog;
if (posts.length === 0) throw new Error('inject-meta: keine Blog-Posts aus blogPosts.ts geladen');
for (const p of posts) {
  const canonical = `${BASE}/blog/${p.slug}`;
  const title = p.title.length > 44 ? p.title : `${p.title} | Emilian Leber`;
  const ogTitle = p.title;
  const html = injectMeta(baseHtml, { title, description: p.excerpt, canonical, ogTitle });
  const injection = renderer.render({ kind: 'blog', slug: p.slug });
  writeRoute(`/blog/${p.slug}`, injectStatic(html, injection));
  count++;
}

// 5) Wissen-Pages /wissen/:slug (8)
const topics = renderer.data.wissen;
if (topics.length === 0) throw new Error('inject-meta: keine Wissen-Topics aus wissenTopics.ts geladen');
for (const w of topics) {
  const canonical = `${BASE}/wissen/${w.slug}`;
  const html = injectMeta(baseHtml, {
    title: w.metaTitle,
    description: w.metaDescription,
    canonical,
    ogTitle: w.metaTitle,
  });
  const injection = renderer.render({ kind: 'wissen', slug: w.slug });
  writeRoute(`/wissen/${w.slug}`, injectStatic(html, injection));
  count++;
}

// 6) 404.html — Vercel liefert sie mit echtem Status 404 aus, wenn keine Datei
// und kein Rewrite passt. Inhalt ist die normale App-Hülle (zeigt NotFound).
// Neue Routen brauchen deshalb eine vorgerenderte Seite oben ODER einen
// eigenen Rewrite in vercel.json (wie /danke).
writeFileSync(
  join(DIST, '404.html'),
  baseHtml
    .replace(/<title>[^<]*<\/title>/, '<title>Seite nicht gefunden | Emilian Leber</title>')
    .replace(/\s*<link\s+rel="canonical"[^>]*>/, '\n    <meta name="robots" content="noindex, follow" />'),
);

console.log(`✓ Prerendered ${count} routes (${staticRoutes.length} static + ${cities.length} cities + ${formats.length * serviceCities.length} service-cities + ${posts.length} blog + ${topics.length} wissen)`);
