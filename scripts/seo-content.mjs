/**
 * SEO-Content-Generator für den Prerender-Build.
 *
 * Hintergrund: magicel.de ist eine Vite-SPA. Ohne JS sieht ein Crawler nur
 * <div id="root"></div> — kein Text, keine Headings, kein JSON-LD, keine Links.
 * Das kostet bei AEO-/AI-Crawlern (ChatGPT, Claude, Perplexity) fast alle
 * Body-Punkte (substantial text, headings, structured data, internal/external
 * links, FAQ).
 *
 * Lösung: Wir rendern pro Route einen statischen, semantischen <main>-Block
 * PLUS JSON-LD und stecken beides INNERHALB von <div id="root">. Weil
 * main.tsx mit createRoot().render() (kein hydrateRoot) mountet, leert React
 * #root beim Mount restlos:
 *   - No-JS-Crawler (AEO-Scanner) lesen den vollen statischen Inhalt.
 *   - Googlebot (führt JS aus) verwirft ihn und nutzt die per react-helmet
 *     injizierte Version → kein doppeltes Markup (vgl. index.html).
 *
 * Single Source of Truth = die .ts-Datendateien. Sie werden hier via esbuild
 * transpiliert und per data:-URL importiert (kein TS-Compile-Step, keine
 * fragilen Regex über verschachtelte Objekte). esbuild ist als Vite-Dep immer
 * vorhanden.
 */

import { readFileSync } from "fs";
import { join } from "path";
import { transform } from "esbuild";

const ROOT = process.cwd();
export const SITE_URL = "https://www.magicel.de";
const BUSINESS_ID = `${SITE_URL}/#business`;
const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const PROVENEXPERT = "https://www.provenexpert.com/emilian-leber";
const INSTAGRAM = "https://www.instagram.com/_magicel/";
const GOOGLE_PROFIL = "https://www.google.com/maps?cid=3431118569872614898";
/** Alle eigenen Profile. TikTok ergänzen, sobald der Link da ist (auch in src/s27/daten/kanaele.ts). */
const KANAELE = [
  INSTAGRAM,
  "https://www.youtube.com/channel/UCDm5lC0Dq3b8vhJpwRJcXCA",
  "https://www.facebook.com/people/Emilian-Leber-Zauberer-Mentalist/61582946450467/",
  "https://de.linkedin.com/in/emilian-leber-3b3414369",
  PROVENEXPERT,
];
// Echte, verifizierte externe Zitations-Quellen (AEO: external citation links).
const YOUTUBE_TVA = "https://youtu.be/R0_mXGxzC9E"; // TV-Auftritt TVA 2025
const WIKI_ZAUBERKUNST = "https://de.wikipedia.org/wiki/Zauberkunst";
const RESTAURANT_WALDWIESE = "https://restaurant-waldwiese.de"; // Magic-Dinner-Hauspartner

/* ─────────────────────────────────────────────────────────────
   Daten laden (esbuild transform → data:-URL import)
   ───────────────────────────────────────────────────────────── */

async function loadTs(rel) {
  // Bild-Importe (import x from "@/assets/…") gibt es im Build-Skript nicht:
  // durch leere Konstanten ersetzen, es zählt hier nur der Text.
  const src = readFileSync(join(ROOT, rel), "utf-8").replace(
    /^import\s+(\w+)\s+from\s+["'][^"']+["'];?\s*$/gm,
    'const $1 = "";'
  );
  const { code } = await transform(src, { loader: "ts", format: "esm" });
  const url =
    "data:text/javascript;base64," + Buffer.from(code).toString("base64");
  return import(url);
}

/** Texte der Website 2027, von loadSeoData() gefüllt. */
let TXT = null;

export async function loadSeoData() {
  const [st, sf, w, b, ev, st27, fs, fm, fr, rf, vo, sti] = await Promise.all([
    loadTs("src/data/staedte.ts"),
    loadTs("src/data/serviceFormats.ts"),
    loadTs("src/data/wissenTopics.ts"),
    loadTs("src/data/blogPosts.ts"),
    loadTs("src/data/events.ts"),
    // Texte der Website 2027 (dritte Person, Sie, ohne Preise): dieselben
    // Dateien, aus denen die sichtbaren Seiten gebaut werden.
    loadTs("src/data/staedte27.ts"),
    loadTs("src/s27/daten/formatStadt.ts"),
    loadTs("src/s27/daten/formate.ts"),
    loadTs("src/s27/daten/fragen.ts"),
    loadTs("src/s27/daten/referenzen.ts"),
    loadTs("src/s27/daten/vorab.ts"),
    loadTs("src/s27/daten/stimmen.ts"),
  ]);
  TXT = {
    stadt: st27.stadtTexte,
    formatStadt: fs.FORMAT_STADT,
    formate: { "/messe-magier": fm.MESSE, "/moderation": fm.MODERATION, "/comedy-zauberei": fm.COMEDY },
    fragen: fr.FRAGEN,
    faelle: rf.FAELLE,
    weitere: rf.WEITERE,
    vorab: vo.VORAB,
    bio: vo.BIO,
    stimmen: sti.STIMMEN,
    allgemein: vo.ALLGEMEINE_FRAGEN,
  };
  const cities = st.staedte;
  const formats = sf.SERVICE_FORMATS;
  const wissen = w.wissenTopics;
  const blog = b.blogPosts;
  return {
    cities,
    /** Format×Stadt-Seiten nur fuer diese Staedte (staedte.ts). */
    serviceCitySlugs: st.SERVICE_STADT_SLUGS,
    citiesBySlug: Object.fromEntries(cities.map((c) => [c.slug, c])),
    formats,
    formatsBySlug: Object.fromEntries(formats.map((f) => [f.slug, f])),
    wissen,
    wissenBySlug: Object.fromEntries(wissen.map((t) => [t.slug, t])),
    blog,
    blogBySlug: Object.fromEntries(blog.map((p) => [p.slug, p])),
    /** Öffentliche Termine (src/data/events.ts) — alle, auch vergangene. */
    events: ev.EVENTS,
    eventsByPath: Object.fromEntries(ev.EVENTS.map((e) => [e.path, e])),
    /** Zum Build-Zeitpunkt noch anstehend, nach Datum sortiert. */
    upcomingEvents: ev.upcomingEvents(),
    /** Anstehend und nicht ausverkauft — „nächster Termin" in Teasern/FAQs. */
    bookableEvents: ev.bookableEvents(),
  };
}

/* ─────────────────────────────────────────────────────────────
   HTML-Helpers (inline-styles, da Tailwind-Klassen im Build
   gepurged werden — der Block wird ohnehin von React entfernt)
   ───────────────────────────────────────────────────────────── */

function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const S = {
  main: "min-height:100vh;background:#f4efe4;color:#111;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;padding:7vh 24px 12vh;line-height:1.65;",
  article: "max-width:780px;margin:0 auto;",
  h1: "font-size:clamp(1.9rem,5vw,2.8rem);line-height:1.12;margin:0 0 1.1rem;color:#111;font-weight:800;letter-spacing:-0.02em;",
  lead: "font-size:1.15rem;color:#111;margin:0 0 1.6rem;",
  h2: "font-size:1.45rem;margin:2.2rem 0 .7rem;color:#111;font-weight:700;",
  h3: "font-size:1.12rem;margin:1.3rem 0 .35rem;color:#111;font-weight:600;",
  p: "margin:0 0 1rem;",
  ul: "margin:0 0 1.1rem;padding-left:1.25rem;",
  li: "margin:0 0 .4rem;",
  quote: "margin:0 0 1.2rem;padding-left:1rem;border-left:3px solid #2438ff;color:#111;",
  links: "margin:1.8rem 0 .6rem;font-size:.95rem;",
  a: 'style="color:#2438ff;text-decoration:underline;"',
};

const p = (t) => `<p style="${S.p}">${esc(t)}</p>`;
const h2 = (t) => `<h2 style="${S.h2}">${esc(t)}</h2>`;
const h3 = (t) => `<h3 style="${S.h3}">${esc(t)}</h3>`;
const ul = (items) =>
  `<ul style="${S.ul}">${items
    .map((i) => `<li style="${S.li}">${esc(i)}</li>`)
    .join("")}</ul>`;
const ilink = (href, label) => `<a href="${esc(href)}" ${S.a}>${esc(label)}</a>`;
const xlink = (href, label) =>
  `<a href="${esc(href)}" rel="noopener" ${S.a}>${esc(label)}</a>`;

/** Interner Link-Block (zählt als contextual body links — kein <nav>). */
function internalLinksBlock(pairs) {
  return `<p style="${S.links}"><strong>Weitere Seiten:</strong> ${pairs
    .map(([href, label]) => ilink(href, label))
    .join(" &middot; ")}</p>`;
}

/** Externe Zitations-Links (review-Plattform, Social, TV/Presse, Referenz). */
function externalLinksBlock(extra = []) {
  const items = [
    xlink(PROVENEXPERT, "Bewertungen auf ProvenExpert"),
    xlink(INSTAGRAM, "Emilian Leber auf Instagram"),
    xlink(YOUTUBE_TVA, "TV-Auftritt im TVA (YouTube)"),
    xlink(WIKI_ZAUBERKUNST, "Zauberkunst (Wikipedia)"),
    ...extra.map(([href, label]) => xlink(href, label)),
  ];
  return `<p style="${S.links}"><strong>Mehr &amp; externe Quellen:</strong> ${items.join(
    " &middot; "
  )}</p>`;
}

function wikipediaCity(city) {
  const slug = encodeURIComponent(city.name.replace(/ /g, "_"));
  return [`https://de.wikipedia.org/wiki/${slug}`, `${city.name} bei Wikipedia`];
}

/** FAQ-Section: rendert H2 + (H3-Frage / Antwort) und liefert das Schema. */
function faqSection(faqs) {
  if (!faqs || !faqs.length) return { html: "", schema: null };
  const html = `<section><h2 style="${S.h2}">Häufige Fragen</h2>${faqs
    .map((f) => `${h3(f.q)}${p(f.a)}`)
    .join("")}</section>`;
  return { html, schema: faqPageSchema(faqs) };
}

/** FAQ-Seite: Fragen in Gruppen (H2 je Gruppe), ein gemeinsames Schema. */
function faqGruppen(gruppen) {
  const html = gruppen
    .map(
      (g) =>
        `<section><h2 style="${S.h2}">${esc(g.titel)}</h2>${g.fragen
          .map((f) => `${h3(f.q)}${p(f.a)}`)
          .join("")}</section>`
    )
    .join("");
  return { html, schema: faqPageSchema(gruppen.flatMap((g) => g.fragen)) };
}

/* ─────────────────────────────────────────────────────────────
   JSON-LD-Builder (spiegelt src/lib/schemaHelpers.ts)
   ───────────────────────────────────────────────────────────── */

/* Bewusst KEIN AggregateRating/Review-Markup: Bewertungen, die das Unternehmen
   selbst auf der eigenen Seite einbindet (bzw. von Google/ProvenExpert
   übernimmt), sind laut Google-Richtlinien für Review-Snippets nicht
   zulässig ("self-serving reviews"). Die echten Werte (Stand 22.09.2026:
   Google 5,0★ bei 16 Rezensionen, ProvenExpert 4,97/5 bei 7) stehen nur im
   sichtbaren Text. */

function personSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: "Emilian Leber",
    jobTitle: "Zauberkünstler · Mentalmagier · Magic-Dinner-Spezialist",
    description:
      "Zauberkünstler aus Regensburg. Seit 2016 über 200 Auftritte, Finalist bei Greatest Talent und Talents of Magic, TV-Auftritt im TVA.",
    url: SITE_URL,
    image: `${SITE_URL}/og-image.jpg`,
    worksFor: { "@id": BUSINESS_ID },
    award: [
      "Greatest Talent Finalist 2023",
      "Talents of Magic Finalist + Kreativpreis 2024",
      "Deutsche Jugendmeisterschaft Magie Top 30 (2024)",
    ],
    knowsAbout: [
      "Zauberkunst",
      "Mentalmagie",
      "Close-up-Zauberei",
      "Tischzauberei",
      "Bühnenzauberei",
      "Magic Dinner",
      "Comedy-Zauberei",
      "Event-Entertainment",
      "Moderation",
    ],
    memberOf: { "@type": "Organization", name: "Magischer Zirkel von Deutschland" },
    sameAs: KANAELE,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Reichsstiftstraße 18",
      postalCode: "93055",
      addressLocality: "Regensburg",
      addressRegion: "Bayern",
      addressCountry: "DE",
    },
  };
}

function localBusinessSchema(areaServed) {
  const areas = areaServed || [
    "Deutschland",
    "Bayern",
    "Regensburg",
    "München",
    "Nürnberg",
  ];
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "EntertainmentBusiness"],
    "@id": BUSINESS_ID,
    name: "Emilian Leber, Zauberer und Mentalist",
    url: SITE_URL,
    image: `${SITE_URL}/og-image.jpg`,
    logo: `${SITE_URL}/og-image.jpg`,
    email: "el@magicel.de",
    telephone: "+4915563744696",
    founder: { "@id": PERSON_ID },
    hasMap: GOOGLE_PROFIL,
    sameAs: KANAELE,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Terminanfragen",
      telephone: "+4915563744696",
      email: "el@magicel.de",
      url: `${SITE_URL}/buchung`,
      availableLanguage: ["de", "en"],
    },
    priceRange: "€€-€€€",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Reichsstiftstraße 18",
      postalCode: "93055",
      addressLocality: "Regensburg",
      addressRegion: "Bayern",
      addressCountry: "DE",
    },
    areaServed: areas.map((name) => ({
      "@type": "AdministrativeArea",
      name,
    })),
  };
}

function webSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: "Emilian Leber, Zauberer und Mentalist",
    publisher: { "@id": BUSINESS_ID },
    inLanguage: "de-DE",
  };
}

function serviceSchema({ name, description, url, serviceType, areaServed }) {
  // Kein Rating-/Review-Markup (siehe Hinweis oben bei personSchema).
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType: serviceType || name,
    url,
    provider: { "@id": BUSINESS_ID },
    areaServed: (areaServed || ["Deutschland", "Bayern"]).map((a) => ({
      "@type": "AdministrativeArea",
      name: a,
    })),
  };
}

function faqPageSchema(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

function articleSchema({ headline, description, url, datePublished, wordCount }) {
  const obj = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline,
    description,
    url,
    author: { "@id": PERSON_ID },
    publisher: { "@id": BUSINESS_ID },
    mainEntityOfPage: url,
  };
  if (datePublished) obj.datePublished = datePublished;
  if (wordCount) obj.wordCount = wordCount;
  return obj;
}

/** Event-Schema (FoodEvent = Dinner mit Programm). Nur Fakten aus events.ts. */
function eventSchema(e) {
  const url = `${SITE_URL}${e.path}`;
  return {
    "@context": "https://schema.org",
    "@type": "FoodEvent",
    "@id": `${url}#event`,
    name: e.name,
    description: e.summary,
    url,
    inLanguage: "de-DE",
    startDate: e.startDate,
    doorTime: e.doorTime,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    isAccessibleForFree: false,
    image: [e.images.wide, e.images.plakat, e.images.tall].map((i) => `${SITE_URL}${i}`),
    location: {
      "@type": "Restaurant",
      name: e.venue.name,
      url: e.venue.url,
      address: {
        "@type": "PostalAddress",
        streetAddress: e.venue.street,
        postalCode: e.venue.postalCode,
        addressLocality: e.venue.city,
        addressRegion: e.venue.region,
        addressCountry: "DE",
      },
    },
    performer: { "@type": "Person", "@id": PERSON_ID, name: "Emilian Leber", url: SITE_URL },
    organizer: [
      { "@type": "Organization", name: "magicEL, Emilian Leber", url: SITE_URL },
      { "@type": "Restaurant", name: e.venue.name, url: e.venue.url },
    ],
    offers: {
      "@type": "Offer",
      // Ausverkauft: alten Ticketlink nicht mehr bewerben → Eventseite
      url: e.soldOut ? url : e.ticketUrl,
      price: e.price.toFixed(2),
      priceCurrency: "EUR",
      availability: e.soldOut
        ? "https://schema.org/SoldOut"
        : new Date(e.salesStart) <= new Date()
          ? "https://schema.org/InStock"
          : "https://schema.org/PreSale",
      validFrom: e.salesStart,
      description: e.priceIncludes,
    },
    ...(e.video ? { subjectOf: { "@id": `${url}#video` } } : {}),
  };
}

/** VideoObject für den Trailer (Video-Rich-Results + KI-Zitate). */
function eventVideoSchema(e) {
  if (!e.video) return null;
  const url = `${SITE_URL}${e.path}`;
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "@id": `${url}#video`,
    name: e.video.name,
    description: e.video.description,
    thumbnailUrl: [`${SITE_URL}${e.video.posterWide}`, `${SITE_URL}${e.video.posterTall}`],
    uploadDate: e.video.uploadDate,
    duration: e.video.durationIso,
    contentUrl: `${SITE_URL}${e.video.wide}`,
    inLanguage: "de-DE",
    publisher: { "@id": BUSINESS_ID },
  };
}

/** Serialisiert Schema-Objekte zu sicheren <script>-Tags (< → <). */
function schemasToHtml(schemas) {
  return schemas
    .filter(Boolean)
    .map(
      (s) =>
        `<script type="application/ld+json">${JSON.stringify(s).replace(
          /</g,
          "\\u003c"
        )}</script>`
    )
    .join("");
}

/* ─────────────────────────────────────────────────────────────
   Gemeinsame Link-Sets
   ───────────────────────────────────────────────────────────── */

const FORMAT_LINKS = [
  ["/buehnenshow", "Bühnenshow"],
  ["/close-up", "Close-up"],
  ["/magic-dinner", "Magic Dinner"],
];
const OCCASION_LINKS = [
  ["/hochzeit", "Hochzeit"],
  ["/firmenfeiern", "Firmenfeier"],
  ["/zauberer-weihnachtsfeier", "Weihnachtsfeier"],
  ["/geburtstage", "Geburtstag und Jubiläum"],
];
const TRUST_LINKS = [
  ["/referenzen", "Referenzen"],
  ["/ueber-mich", "Über Emilian Leber"],
  ["/faq", "FAQ"],
  ["/kontakt", "Kontakt und Anfrage"],
];

const bioSection = () => h2("Über Emilian Leber") + p(TXT.bio);

/* ─────────────────────────────────────────────────────────────
   Statische Seiten: Texte aus den Datendateien der Website 2027
   ───────────────────────────────────────────────────────────── */

const SERVICE_NAMEN = {
  "/messe-magier": { name: "Zauberer für Messen", serviceType: "Messe-Entertainment" },
  "/moderation": { name: "Moderation mit Zauberei", serviceType: "Moderation" },
  "/comedy-zauberei": { name: "Comedy-Zauberei", serviceType: "Comedy-Zaubershow" },
};
const FORMAT_H1 = {
  "/messe-magier": "Zauberer für Messen: Close-up am Messestand",
  "/moderation": "Moderator und Zauberer für Veranstaltungen",
  "/comedy-zauberei": "Comedy-Zauberei: Bühnenshow mit Emilian Leber",
};

/** Rechtstexte: nur ein neutraler Hinweis, der Wortlaut steht auf der Seite. */
const RECHT = {
  "/datenschutz": {
    h1: "Datenschutzerklärung",
    lead: "Datenschutzerklärung von Emilian Leber, Zauberkünstler aus Regensburg: Informationen zur Verarbeitung personenbezogener Daten auf dieser Website.",
    sections: [{ h2: "Verantwortlicher", body: "Verantwortlich für die Datenverarbeitung auf dieser Website ist Emilian Leber, Reichsstiftstraße 18, 93055 Regensburg. Fragen zum Datenschutz beantwortet er per E-Mail an el@magicel.de." }],
  },
  "/impressum": {
    h1: "Impressum",
    lead: "Impressum und rechtliche Angaben von Emilian Leber, Zauberkünstler aus Regensburg.",
    sections: [{ h2: "Angaben gemäß § 5 TMG", body: "Emilian Leber, MagicEL Entertainment, Reichsstiftstraße 18, 93055 Regensburg. Kontakt: el@magicel.de. Kleinunternehmer im Sinne von § 19 UStG." }],
  },
  "/agb": {
    h1: "Allgemeine Geschäftsbedingungen",
    lead: "Allgemeine Geschäftsbedingungen von Emilian Leber für Auftritte, Shows und Moderationen: Vertragsschluss, Leistung, Zahlung und Stornierung.",
    sections: [{ h2: "Geltungsbereich", body: "Die Bedingungen gelten für alle Verträge zwischen Emilian Leber und seinen Auftraggebern über künstlerische Leistungen. Der vollständige Wortlaut steht auf dieser Seite." }],
  },
};

/** Liefert { h1, lead, sections, faqs, service } für einen statischen Pfad. */
function staticContent(path) {
  if (TXT.vorab[path]) return TXT.vorab[path];
  if (RECHT[path]) return RECHT[path];

  const f = TXT.formate[path];
  if (f) {
    return {
      h1: FORMAT_H1[path],
      lead: f.heldText,
      sections: [
        ...f.kurz.map((body, i) => ({ h2: i === 0 ? f.kurzTitel : undefined, body })),
        { h2: f.nutzenTitel, bullets: f.nutzen.map((n) => `${n.t}: ${n.text}`) },
        { h2: f.ablaufTitel, bullets: f.ablauf.map((a) => `${a.t}: ${a.text}`) },
        { h2: f.passtTitel, bullets: f.passt },
      ],
      faqs: f.fragen,
      service: SERVICE_NAMEN[path],
    };
  }

  if (path === "/faq") {
    return {
      h1: "Häufige Fragen: Zauberer buchen",
      lead: "Antworten auf die Fragen, die vor einer Buchung von Emilian Leber am häufigsten gestellt werden: Ablauf, Formate, Technik und Kosten.",
      sections: [],
      gruppen: TXT.fragen,
      faqs: TXT.fragen.flatMap((g) => g.fragen),
    };
  }

  if (path === "/referenzen") {
    return {
      h1: "Referenzen von Emilian Leber: Firmen, Städte und Veranstalter",
      lead: "Eine Auswahl der Unternehmen, Städte und Veranstalter, für die Emilian Leber gezaubert hat, mit Anlass, Format und Stimmen aus Google-Rezensionen.",
      sections: [
        ...TXT.faelle.map((r) => ({
          h2: `${r.name}: ${r.zeile}`,
          body: [r.format ? `Format: ${r.format}.` : "", r.ort ? `Ort: ${r.ort}, ${r.jahr}.` : "", r.text].filter(Boolean).join(" "),
          quote: r.zitat ? { text: r.zitat, von: r.zitatVon } : null,
        })),
        { h2: "Weitere Auftraggeber", bullets: TXT.weitere.map((r) => `${r.name}: ${r.zeile}`) },
      ],
      faqs: [],
    };
  }
  return null;
}

/* ─────────────────────────────────────────────────────────────
   Render-Bausteine
   ───────────────────────────────────────────────────────────── */

function renderSections(sections) {
  return (sections || [])
    .map((s) => {
      let out = "";
      if (s.h2) out += h2(s.h2);
      if (s.body) out += p(s.body);
      if (s.bullets) out += ul(s.bullets);
      if (s.quote)
        out += `<blockquote style="${S.quote}">${esc(s.quote.text)}${
          s.quote.von ? ` (${esc(s.quote.von)})` : ""
        }</blockquote>`;
      return out;
    })
    .join("");
}

function wrap(inner) {
  return `<main data-vorab style="${S.main}"><article style="${S.article}">${inner}</article></main>`;
}

const EMPTY = { jsonLd: "", body: "" };

/**
 * Liefert die zwei Injektions-Teile getrennt:
 *   - jsonLd: <script type="application/ld+json"> → kommt in den <head>
 *     (persistent, sichtbar für No-JS-Crawler UND Googlebot).
 *   - body:   <main>…</main> → kommt in #root (von React beim Mount geleert).
 */
function assemble({ inner, schemas }) {
  return { jsonLd: schemasToHtml(schemas), body: wrap(inner) };
}

/* ─────────────────────────────────────────────────────────────
   Per-Kind-Renderer
   ───────────────────────────────────────────────────────────── */

/** Der Imagefilm steht sichtbar auf der Startseite (src/s27/teile/Imagefilm.tsx). */
function filmSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "@id": `${SITE_URL}/#imagefilm`,
    name: "Emilian Leber, Zauberer aus Regensburg: der Film",
    description: "Ausschnitte aus Auftritten von Emilian Leber: Close-up bei den Gästen, Bühnenshow und Magic Dinner.",
    thumbnailUrl: [`${SITE_URL}/b27/imagefilm-poster.jpg`],
    uploadDate: "2026-12-30T12:00:00+01:00",
    duration: "PT25S",
    contentUrl: `${SITE_URL}/videos/imagefilm-2027.mp4`,
    inLanguage: "de-DE",
    publisher: { "@id": BUSINESS_ID },
  };
}

/** Dieselben Google-Rezensionen wie auf der sichtbaren Seite. Bewusst ohne Review-Schema (siehe oben). */
function stimmenBlock(welche) {
  const liste = (welche || Object.keys(TXT.stimmen)).map((k) => TXT.stimmen[k]);
  return (
    h2("Was Gastgeber nach dem Abend schreiben") +
    p("5,0 Sterne aus 16 Rezensionen bei Google (Stand Dezember 2026).") +
    liste.map((s) => `<blockquote style="${S.p}">„${esc(s.text)}“ <cite>${esc(s.name)}, ${esc(s.rolle)}</cite></blockquote>`).join("")
  );
}

function renderHome() {
  const c = TXT.vorab["/"];
  const { html: faqHtml, schema: faqSchema } = faqSection(c.faqs.length ? c.faqs : TXT.allgemein);
  const inner = [
    `<h1 style="${S.h1}">${esc(c.h1)}</h1>`,
    `<p style="${S.lead}">${esc(c.lead)}</p>`,
    renderSections(c.sections),
    stimmenBlock(),
    bioSection(),
    faqHtml,
    internalLinksBlock([...FORMAT_LINKS, ...OCCASION_LINKS, ...TRUST_LINKS]),
    externalLinksBlock(),
  ].join("");
  return assemble({
    inner,
    schemas: [personSchema(), localBusinessSchema(), webSiteSchema(), filmSchema(), faqSchema],
  });
}

function renderServiceDetail(format, path, upcoming = []) {
  const url = `${SITE_URL}${path}`;
  const c = TXT.vorab[path];
  const nextDinner = format.slug === "magic-dinner" ? upcoming[0] : null;
  const { html: faqHtml, schema: faqSchema } = faqSection(c.faqs);
  const otherFormats = FORMAT_LINKS.filter(([href]) => href !== format.detailHref);
  const inner = [
    `<h1 style="${S.h1}">${esc(c.h1)}</h1>`,
    `<p style="${S.lead}">${esc(c.lead)}</p>`,
    nextDinner
      ? h2(`Nächster öffentlicher Termin: ${nextDinner.weekdayShort}`) +
        p(nextDinner.summary) +
        `<p style="${S.p}">${ilink(nextDinner.path, "Alles zum Abend")} &middot; ${xlink(nextDinner.ticketUrl, `Tickets bei ${nextDinner.ticketProvider}`)}</p>`
      : "",
    renderSections(c.sections),
    bioSection(),
    faqHtml,
    internalLinksBlock([
      ...otherFormats,
      ...OCCASION_LINKS,
      ["/referenzen", "Referenzen"],
      ["/kontakt", "Kontakt und Anfrage"],
    ]),
    externalLinksBlock(
      format.slug === "magic-dinner"
        ? [[RESTAURANT_WALDWIESE, "Restaurant Wald & Wiese"]]
        : []
    ),
  ].join("");
  return assemble({
    inner,
    schemas: [
      serviceSchema({
        name: (c.service && c.service.name) || format.name,
        description: c.lead,
        url,
        serviceType: (c.service && c.service.serviceType) || format.name,
      }),
      localBusinessSchema(),
      nextDinner ? eventSchema(nextDinner) : null,
      faqSchema,
      breadcrumbSchema([
        { name: "Start", url: SITE_URL + "/" },
        { name: format.name, url },
      ]),
    ],
  });
}

function renderServiceCity(format, city, urlPath, upcoming = []) {
  const url = `${SITE_URL}${urlPath}`;
  const d = TXT.formatStadt[format.slug];
  if (!d) return EMPTY;
  const nextDinner = format.slug === "magic-dinner" ? upcoming[0] : null;
  const { html: faqHtml, schema: faqSchema } = faqSection(d.fragen);
  const inner = [
    `<h1 style="${S.h1}">${esc(`${d.heldTitel.replace(/\.$/, "")}: Zauberer Emilian Leber`)}</h1>`,
    `<p style="${S.lead}">${esc(d.heldText)}</p>`,
    nextDinner
      ? h2(`Öffentliches Magic Dinner: ${nextDinner.weekdayShort}`) +
        p(nextDinner.summary) +
        `<p style="${S.p}">${ilink(nextDinner.path, "Alles zum Abend")} &middot; ${xlink(nextDinner.ticketUrl, `Tickets bei ${nextDinner.ticketProvider}`)}</p>`
      : "",
    h2(d.kurzTitel),
    ...d.kurz.map(p),
    h2(d.punkteTitel),
    ...d.punkte.map((x) => `${h3(x.t)}${p(x.text)}`),
    h2(d.ablaufTitel),
    ...d.ablauf.map((x) => `${h3(x.t)}${p(x.text)}`),
    h2(d.ortTitel),
    ...d.ort.map(p),
    faqHtml,
    internalLinksBlock([
      [format.detailHref, `${format.name} im Detail`],
      [`/zauberer/${city.slug}`, `Zauberer in ${city.name}`],
      ...FORMAT_LINKS.filter(([href]) => href !== format.detailHref),
      ["/referenzen", "Referenzen"],
    ]),
    externalLinksBlock(
      format.slug === "magic-dinner"
        ? [wikipediaCity(city), [RESTAURANT_WALDWIESE, "Restaurant Wald & Wiese"]]
        : [wikipediaCity(city)]
    ),
  ].join("");
  return assemble({
    inner,
    schemas: [
      serviceSchema({
        name: `${format.name} in ${city.name}`,
        description: d.heldText,
        url,
        serviceType: format.name,
        areaServed: [city.name, city.region],
      }),
      localBusinessSchema([city.name, "Bayern"]),
      nextDinner ? eventSchema(nextDinner) : null,
      faqSchema,
      breadcrumbSchema([
        { name: "Start", url: SITE_URL + "/" },
        { name: format.name, url: SITE_URL + format.detailHref },
        { name: city.name, url },
      ]),
    ],
  });
}

function renderCity(city, serviceCitySlugs = []) {
  const url = `${SITE_URL}/zauberer/${city.slug}`;
  const t = TXT.stadt[city.slug];
  if (!t) return EMPTY;
  // Format×Stadt-Seiten gibt es nur fuer SERVICE_STADT_SLUGS — sonst auf die
  // allgemeinen Format-/Anlass-Seiten verlinken (keine Links auf Redirects).
  const hasServicePages = serviceCitySlugs.includes(city.slug);
  const faqs = t.faq && t.faq.length ? t.faq : TXT.allgemein;
  const { html: faqHtml, schema: faqSchema } = faqSection(faqs);

  const parts = [
    `<h1 style="${S.h1}">Zauberer in ${esc(city.name)}: Emilian Leber</h1>`,
    `<p style="${S.lead}">${esc(t.einleitung)}</p>`,
    p(t.besonderheit),
  ];
  parts.push(h2(`Formate für Ihre Feier in ${city.name}`));
  const L = hasServicePages
    ? {
        dinner: `/magic-dinner-${city.slug}`,
        show: `/zaubershow-${city.slug}`,
        closeup: `/zauberer-close-up/${city.slug}`,
        hochzeit: `/zauberer-hochzeit/${city.slug}`,
        firma: `/zauberer-firmenfeier/${city.slug}`,
      }
    : {
        dinner: "/magic-dinner",
        show: "/buehnenshow",
        closeup: "/close-up",
        hochzeit: "/hochzeit",
        firma: "/firmenfeiern",
      };
  parts.push(
    `<p style="${S.p}">Emilian Leber zeigt ${ilink(
      L.closeup,
      "Close-up direkt bei den Gästen"
    )} und eine ${ilink(L.show, "Bühnenshow")} mit 15, 30 oder 45 Minuten, einzeln oder kombiniert. Sein eigenes ${ilink(
      L.dinner,
      "Magic Dinner"
    )} veranstaltet er im Restaurant Wald & Wiese in Sinzing bei Regensburg. Mehr zu den Anlässen: ${ilink(
      L.hochzeit,
      "Zauberer für die Hochzeit"
    )} und ${ilink(L.firma, "Zauberer für die Firmenfeier")}.</p>`
  );
  parts.push(h2(`${city.name}: Anlässe, Anfahrt und Ablauf`));
  t.absaetze.forEach((para) => parts.push(p(para)));
  if (city.bekannteLocations && city.bekannteLocations.length) {
    parts.push(h3(`Bekannte Veranstaltungsorte in ${city.name}`));
    parts.push(
      p(
        `Die Namen dienen nur der Orientierung. Emilian Leber kommt zu jedem Veranstaltungsort in ${city.name} und Umgebung.`
      )
    );
    parts.push(ul(city.bekannteLocations));
  }
  parts.push(faqHtml);
  parts.push(
    internalLinksBlock([...FORMAT_LINKS, ...OCCASION_LINKS, ["/referenzen", "Referenzen"]])
  );
  parts.push(externalLinksBlock([wikipediaCity(city)]));

  return assemble({
    inner: parts.join(""),
    schemas: [
      localBusinessSchema([city.name, "Bayern"]),
      serviceSchema({
        name: `Zauberer in ${city.name}`,
        description: t.einleitung,
        url,
        serviceType: "Zauberkünstler",
        areaServed: [city.name, city.region],
      }),
      faqSchema,
      breadcrumbSchema([
        { name: "Start", url: SITE_URL + "/" },
        { name: `Zauberer ${city.name}`, url },
      ]),
    ],
  });
}

function renderWissenSections(sections) {
  return (sections || [])
    .map((s) => {
      if (s.type === "heading") return h2(s.text);
      if (s.type === "paragraph") return p(s.text);
      if (s.type === "list") return ul(s.items || []);
      return "";
    })
    .join("");
}

function renderWissen(topic) {
  const url = `${SITE_URL}/wissen/${topic.slug}`;
  const related = (topic.relatedPages || []).map((r) => [r.href, r.title]);
  const relatedTopics = (topic.relatedTopics || []).map((slug) => [
    `/wissen/${slug}`,
    slug.replace(/-/g, " "),
  ]);
  const inner = [
    `<h1 style="${S.h1}">${esc(topic.title)}</h1>`,
    `<p style="${S.lead}">${esc(topic.shortDefinition)}</p>`,
    renderWissenSections(topic.sections),
    internalLinksBlock([
      ...related,
      ...relatedTopics,
      ...FORMAT_LINKS,
      ["/faq", "FAQ"],
    ]),
    externalLinksBlock(),
  ].join("");
  return assemble({
    inner,
    schemas: [
      faqPageSchema([{ q: topic.title, a: topic.shortDefinition }]),
      breadcrumbSchema([
        { name: "Start", url: SITE_URL + "/" },
        { name: "Wissen", url: SITE_URL + "/wissen" },
        { name: topic.title, url },
      ]),
    ],
  });
}

function renderBlogSections(sections) {
  return (sections || [])
    .map((s) => {
      if (s.type === "heading") return h2(s.text);
      if (s.type === "paragraph") return p(s.text);
      if (s.type === "list") return ul(s.items || []);
      if (s.type === "quote")
        return `<blockquote style="${S.quote}">${esc(s.text)}${
          s.attribution ? ` (${esc(s.attribution)})` : ""
        }</blockquote>`;
      if (s.type === "callout") return `${h3(s.eyebrow)}${p(s.text)}`;
      return "";
    })
    .join("");
}

function renderBlog(post) {
  const url = `${SITE_URL}/blog/${post.slug}`;
  const inner = [
    `<h1 style="${S.h1}">${esc(post.title)}${
      post.titleAccent ? " " + esc(post.titleAccent) : ""
    }</h1>`,
    `<p style="${S.lead}">${esc(post.excerpt)}</p>`,
    renderBlogSections(post.sections),
    internalLinksBlock([
      ...(post.relatedPages || []).map((r) => [r.href, r.title]),
      ["/blog", "Mehr im Magazin"],
      ...FORMAT_LINKS,
      ...OCCASION_LINKS,
      ["/kontakt", "Kontakt & Anfrage"],
    ]),
    externalLinksBlock(),
  ].join("");
  return assemble({
    inner,
    schemas: [
      articleSchema({
        headline: post.title,
        description: post.excerpt,
        url,
        datePublished: post.date,
        wordCount: post.words,
      }),
      breadcrumbSchema([
        { name: "Start", url: SITE_URL + "/" },
        { name: "Magazin", url: SITE_URL + "/blog" },
        { name: post.title, url },
      ]),
    ],
  });
}

/** Fakten-Liste eines Termins (Text, zitierfähig). */
const eventFacts = (e) => [
  `Datum: ${e.dateLabel}`,
  `Einlass: ${e.doorLabel} · Beginn: ${e.startLabel}`,
  `Ort: ${e.venue.name}, ${e.venue.street}, ${e.venue.postalCode} ${e.venue.city} (${e.venue.regionHint})`,
  `Preis: ${e.priceLabel} pro Person, darin enthalten: ${e.priceIncludes}`,
  e.soldOut
    ? "Tickets: ausverkauft"
    : new Date(e.salesStart) <= new Date()
      ? `Tickets: online bei ${e.ticketProvider}`
      : `Vorverkauf: ab ${e.salesStartLabel} online bei ${e.ticketProvider}`,
  "Künstler: Emilian Leber, Zauberkünstler aus Regensburg",
];

function renderTickets(upcoming, bookable = upcoming.filter((e) => !e.soldOut)) {
  const next = bookable[0];
  const faqs = next
    ? [
        { q: "Wann ist der nächste öffentliche Termin?", a: `${next.name}: ${next.dateLabel} im ${next.venue.name}, ${next.venue.street}, ${next.venue.postalCode} ${next.venue.city}. Einlass ${next.doorLabel}, Beginn ${next.startLabel}.` },
        { q: "Was kostet ein Ticket?", a: `${next.priceLabel} pro Person, darin enthalten: ${next.priceIncludes}.` },
        { q: "Wo und ab wann gibt es Tickets?", a: new Date(next.salesStart) <= new Date() ? `Online bei ${next.ticketProvider}, der Vorverkauf läuft.` : `Online bei ${next.ticketProvider}. Der Vorverkauf startet am ${next.salesStartLabel}.` },
        { q: "Lässt sich Emilian auch für eine eigene Feier buchen?", a: "Ja, unabhängig von den öffentlichen Terminen: für Hochzeiten, Firmenfeiern, Weihnachtsfeiern und private Feiern. Das Büro Emilian Leber meldet sich innerhalb von 24 Stunden auf eine Anfrage." },
      ]
    : TXT.allgemein;
  const { html: faqHtml, schema: faqSchema } = faqSection(faqs);
  const eventsHtml = upcoming.length
    ? upcoming
        .map(
          (e) =>
            h3(`${e.name}: ${e.weekdayShort}, ${e.venue.regionHint}${e.soldOut ? " (ausverkauft)" : ""}`) +
            p(e.summary) +
            ul(eventFacts(e)) +
            `<p style="${S.p}">${ilink(e.path, "Alles zum Abend")}${e.soldOut ? "" : ` &middot; ${xlink(e.ticketUrl, `Tickets bei ${e.ticketProvider}`)}`}</p>`
        )
        .join("")
    : p("Derzeit steht kein öffentlicher Termin an. Sobald wieder ein Abend feststeht, erscheint er auf dieser Seite. Für eine eigene Feier lässt sich Emilian Leber unabhängig davon jederzeit anfragen.");
  const inner = [
    `<h1 style="${S.h1}">${esc(next ? "Tickets und Termine: Magic Dinner bei Regensburg" : "Tickets und Termine: aktuell kein öffentlicher Abend")}</h1>`,
    `<p style="${S.lead}">${esc(
      next
        ? `Nächster öffentlicher Abend mit Zauberkünstler Emilian Leber: ${next.summary}`
        : "Aktuell sind keine öffentlichen Veranstaltungen geplant. Neue Termine von Emilian Leber erscheinen zuerst hier."
    )}</p>`,
    h2("Die nächsten Abende"),
    eventsHtml,
    bioSection(),
    faqHtml,
    internalLinksBlock([...FORMAT_LINKS, ...OCCASION_LINKS, ...TRUST_LINKS]),
    externalLinksBlock(next ? [[RESTAURANT_WALDWIESE, "Restaurant Wald & Wiese"]] : []),
  ].join("");
  return assemble({
    inner,
    schemas: [
      localBusinessSchema(),
      ...upcoming.map(eventSchema),
      faqSchema,
      breadcrumbSchema([
        { name: "Start", url: SITE_URL + "/" },
        { name: "Tickets", url: `${SITE_URL}/tickets` },
      ]),
    ],
  });
}

function renderEvent(e) {
  const url = `${SITE_URL}${e.path}`;
  const { html: faqHtml, schema: faqSchema } = faqSection(e.faqs);
  const inner = [
    `<p style="${S.p}">${ilink("/", "Start")} › ${ilink("/tickets", "Tickets")} › Magic Dinner ${esc(e.weekdayShort)}</p>`,
    `<h1 style="${S.h1}">${esc(`Magic Dinner: Eine Show in 3 Gängen, ${e.weekdayShort}, ${e.venue.regionHint}`)}</h1>`,
    `<p style="${S.lead}">${esc(e.summary)}</p>`,
    e.soldOut
      ? `<p style="${S.p}"><strong>Ausverkauft.</strong> ${ilink("/tickets", "Zusatztermin und alle Termine")}</p>`
      : `<p style="${S.p}"><strong>${xlink(e.ticketUrl, `Tickets bei ${e.ticketProvider}, ${e.priceLabel} pro Person`)}</strong></p>`,
    h2("Alle Fakten auf einen Blick"),
    ul(eventFacts(e)),
    h2("Der Abend"),
    ...e.description.map(p),
    h2("Das erwartet Sie"),
    ul(e.highlights),
    h2(`Der Ort: ${e.venue.name}`),
    `<p style="${S.p}">${esc(`${e.venue.street}, ${e.venue.postalCode} ${e.venue.city}, im Landkreis Regensburg direkt neben der Stadt. Im Wald & Wiese veranstaltet Emilian Leber sein eigenes Magic Dinner.`)} ${xlink(e.venue.url, "Website des Restaurants")}</p>`,
    e.video ? h2("Trailer") : "",
    e.video ? p(e.video.description) : "",
    e.video ? `<p style="${S.p}">${xlink(`${SITE_URL}${e.video.wide}`, "Trailer ansehen (MP4, 42 Sekunden)")}</p>` : "",
    h2("Was Gastgeber sagen"),
    `<blockquote style="${S.quote}">„Die Show war professionell, unterhaltsam und bei unseren Gästen durchweg sehr gut angekommen." (Restaurant-Partner, Magic Dinner im Wald & Wiese, ProvenExpert)</blockquote>`,
    bioSection(),
    faqHtml,
    h2("Emilian Leber für die eigene Feier"),
    `<p style="${S.p}">Emilian Leber zaubert auch auf Ihrer eigenen Feier: ${ilink("/firmenfeiern", "Firmenfeier")}, ${ilink("/zauberer-weihnachtsfeier", "Weihnachtsfeier")}, ${ilink("/geburtstage", "Geburtstag")} oder ${ilink("/hochzeit", "Hochzeit")}. Mehr unter ${ilink("/magic-dinner", "Magic Dinner")} und ${ilink("/magic-dinner-regensburg", "Magic Dinner in Regensburg")}, Anfrage über ${ilink("/buchung", "das Formular")}.</p>`,
    internalLinksBlock([["/tickets", "Alle Termine"], ...FORMAT_LINKS, ...TRUST_LINKS]),
    externalLinksBlock([[RESTAURANT_WALDWIESE, "Restaurant Wald & Wiese"], ...(e.soldOut ? [] : [[e.ticketUrl, `Tickets bei ${e.ticketProvider}`]])]),
  ].join("");
  return assemble({
    inner,
    schemas: [
      eventSchema(e),
      eventVideoSchema(e),
      faqSchema,
      breadcrumbSchema([
        { name: "Start", url: SITE_URL + "/" },
        { name: "Tickets", url: `${SITE_URL}/tickets` },
        { name: `Magic Dinner ${e.weekdayShort}`, url },
      ]),
    ],
  });
}

function renderStatic(path, route) {
  const c = staticContent(path);
  // Fallback für nicht gepflegte statische Routen: Titel/Description nutzen.
  if (!c) {
    const cleanTitle = (route.ogTitle || route.title || "Emilian Leber")
      .replace(/^★\s*/, "");
    const inner = [
      `<h1 style="${S.h1}">${esc(cleanTitle)}</h1>`,
      `<p style="${S.lead}">${esc(route.description || "")}</p>`,
      h2("Mehr von Emilian Leber"),
      `<p style="${S.p}">${esc(TXT.bio)}</p>`,
      internalLinksBlock([...FORMAT_LINKS, ...OCCASION_LINKS, ...TRUST_LINKS]),
      externalLinksBlock(),
    ].join("");
    return assemble({ inner, schemas: [localBusinessSchema()] });
  }

  const { html: faqHtml, schema: faqSchema } = c.gruppen ? faqGruppen(c.gruppen) : faqSection(c.faqs);
  const inner = [
    `<h1 style="${S.h1}">${esc(c.h1)}</h1>`,
    `<p style="${S.lead}">${esc(c.lead)}</p>`,
    renderSections(c.sections),
    path === "/referenzen" ? stimmenBlock() : "",
    RECHT[path] ? "" : bioSection(),
    faqHtml,
    internalLinksBlock([...FORMAT_LINKS, ...OCCASION_LINKS, ...TRUST_LINKS]),
    externalLinksBlock(),
  ].join("");

  const schemas = [localBusinessSchema()];
  if (c.service) {
    schemas.push(
      serviceSchema({
        name: c.service.name,
        description: c.lead,
        url: `${SITE_URL}${path}`,
        serviceType: c.service.serviceType,
      })
    );
  }
  if (faqSchema) schemas.push(faqSchema);
  schemas.push(breadcrumbSchema([{ name: "Start", url: SITE_URL + "/" }, { name: c.h1, url: `${SITE_URL}${path}` }]));
  return assemble({ inner, schemas });
}

/* ─────────────────────────────────────────────────────────────
   Öffentliche API: createRenderer()
   ───────────────────────────────────────────────────────────── */

const SERVICE_DETAIL_PATHS = {
  "/hochzeit": "hochzeit",
  "/firmenfeiern": "firmenfeier",
  "/magic-dinner": "magic-dinner",
  "/buehnenshow": "buehnenshow",
  "/close-up": "close-up",
};

export async function createRenderer() {
  const data = await loadSeoData();

  return {
    data,
    /**
     * descriptor:
     *   { kind:'home' }
     *   { kind:'static', path, route }
     *   { kind:'city', citySlug }
     *   { kind:'serviceCity', formatSlug, citySlug, urlPath }
     *   { kind:'wissen', slug }
     *   { kind:'blog', slug }
     * Liefert { jsonLd, body } — jsonLd kommt in den <head>, body in #root.
     * Bei fehlenden Daten EMPTY ({jsonLd:"",body:""}) → Injektion no-op.
     */
    render(descriptor) {
      try {
        switch (descriptor.kind) {
          case "home":
            return renderHome();
          case "static": {
            if (descriptor.path === "/tickets") {
              return renderTickets(data.upcomingEvents, data.bookableEvents);
            }
            const ev = data.eventsByPath[descriptor.path];
            if (ev) return renderEvent(ev);
            const fmtSlug = SERVICE_DETAIL_PATHS[descriptor.path];
            if (fmtSlug && data.formatsBySlug[fmtSlug]) {
              return renderServiceDetail(
                data.formatsBySlug[fmtSlug],
                descriptor.path,
                data.bookableEvents
              );
            }
            return renderStatic(descriptor.path, descriptor.route || {});
          }
          case "city": {
            const city = data.citiesBySlug[descriptor.citySlug];
            return city ? renderCity(city, data.serviceCitySlugs || []) : EMPTY;
          }
          case "serviceCity": {
            const format = data.formatsBySlug[descriptor.formatSlug];
            const city = data.citiesBySlug[descriptor.citySlug];
            return format && city
              ? renderServiceCity(format, city, descriptor.urlPath, data.bookableEvents)
              : EMPTY;
          }
          case "wissen": {
            const topic = data.wissenBySlug[descriptor.slug];
            return topic ? renderWissen(topic) : EMPTY;
          }
          case "blog": {
            const post = data.blogBySlug[descriptor.slug];
            return post ? renderBlog(post) : EMPTY;
          }
          default:
            return EMPTY;
        }
      } catch (err) {
        // Niemals den Build wegen Content-Rendering brechen — Meta-Tags
        // (der bestehende Nutzen) bleiben in jedem Fall erhalten.
        console.warn(
          `⚠ seo-content: render(${descriptor.kind}) fehlgeschlagen:`,
          err.message
        );
        return EMPTY;
      }
    },
  };
}
