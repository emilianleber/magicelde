/**
 * Öffentliche Termine — Single Source für /tickets, die Event-Detailseite,
 * den Prerender (scripts/seo-content.mjs: Event-/VideoObject-Schema) und die
 * Sitemap. Nur Fakten aus Ticketseite + Plakat eintragen, nichts dazudichten
 * (vgl. Commit 03dd93d „erfundene Abend-Details entfernen").
 *
 * Ein Termin verschwindet automatisch aus „Anstehende Events", sobald
 * startDate vorbei ist (upcomingEvents). Die Detailseite bleibt erreichbar.
 */

export interface PublicEvent {
  slug: string;
  /** Route der Detailseite */
  path: string;
  name: string;
  tagline: string;
  /** ISO 8601 mit Zeitzone */
  startDate: string;
  doorTime: string;
  /** Vorverkaufsstart, ISO 8601 */
  salesStart: string;
  dateLabel: string;
  weekdayShort: string;
  doorLabel: string;
  startLabel: string;
  salesStartLabel: string;
  /** Ausverkauft: kein Kaufknopf, schema.org availability SoldOut. */
  soldOut?: boolean;
  price: number;
  priceLabel: string;
  priceIncludes: string;
  ticketUrl: string;
  ticketProvider: string;
  venue: {
    name: string;
    street: string;
    postalCode: string;
    city: string;
    region: string;
    regionHint: string;
    url: string;
  };
  /** Hero-Satz auf der Detailseite, nach „{Datum} im {Ort} in {Region}:" */
  heroLine: string;
  /** Satz auf der Event-Karte (/tickets) nach Preis und Leistung */
  cardLine: string;
  /** Kurz, zitierfähig (Meta, Karten, llms) */
  summary: string;
  /** Langtext, Absätze */
  description: string[];
  highlights: string[];
  /** Bilder unter /public — absolute Pfade */
  images: { plakat: string; wide: string; tall: string };
  /** Plakat-Grafik mit Datum (src/assets/magic-dinner-2027-plakat*.webp) gehört zu diesem Termin */
  hasPlakat?: boolean;
  /** Trailer — nur, wenn er zu diesem Termin passt (der 2027-Trailer zeigt das Datum 20.02.) */
  video?: {
    wide: string;
    tall: string;
    posterWide: string;
    posterTall: string;
    durationIso: string;
    uploadDate: string;
    name: string;
    description: string;
  };
  faqs: { q: string; a: string }[];
}

export const EVENTS: PublicEvent[] = [
  {
    slug: "magic-dinner-regensburg-sinzing-2027",
    path: "/tickets/magic-dinner-regensburg-sinzing-2027",
    name: "Magic Dinner · Eine Show in 3 Gängen",
    tagline: "Eine Show in 3 Gängen",
    startDate: "2027-02-20T18:00:00+01:00",
    doorTime: "2027-02-20T17:00:00+01:00",
    salesStart: "2026-10-18T00:00:00+02:00",
    dateLabel: "Samstag, 20. Februar 2027",
    weekdayShort: "Sa 20.02.2027",
    doorLabel: "17:00 Uhr",
    startLabel: "18:00 Uhr",
    salesStartLabel: "18. Oktober 2026",
    soldOut: true,
    price: 89.9,
    priceLabel: "89,90 €",
    priceIncludes: "3-Gänge-Menü + Show",
    ticketUrl:
      "https://okticket.de/tickets-magic-dinner-eine-show-in-3-gaengen-sinzing-wald-wiese-2027-02-20-e60557",
    ticketProvider: "okticket",
    venue: {
      name: "Restaurant Wald & Wiese",
      street: "Bruckdorfer Str. 42",
      postalCode: "93161",
      city: "Sinzing",
      region: "Bayern",
      regionHint: "Sinzing bei Regensburg",
      url: "https://restaurant-waldwiese.de",
    },
    heroLine: "ein 3-Gänge-Menü — und zwischen den Gängen Zauberei und Comedy von Emilian Leber direkt an eurem Tisch.",
    cardLine: "Zwischen den Gängen kommt die Magie direkt an euren Tisch.",
    summary:
      "Magic Dinner am Samstag, 20. Februar 2027 im Restaurant Wald & Wiese in Sinzing bei Regensburg: 3-Gänge-Menü und Zaubershow mit Emilian Leber für 89,90 € pro Person. Einlass 17 Uhr, Beginn 18 Uhr. Der Abend ist ausverkauft — Zusatztermin am Samstag, 27.02.2027.",
    description: [
      "Am Samstag, 20. Februar 2027 wird das Restaurant Wald & Wiese in Sinzing bei Regensburg zum Schauplatz für einen Abend voller Magie. Die Küche serviert ein 3-Gänge-Menü — und zwischen den Gängen kommt Zauberkünstler Emilian Leber mit Close-Up-Magie und Comedy direkt an den Tisch.",
      "Kein Abstand zur Bühne, kein Zuschauen aus der letzten Reihe: Die Wunder passieren 30 Zentimeter vor euren Augen und oft in euren eigenen Händen. Live, hautnah, unvergesslich — ein Abend zum Lachen, Staunen und Genießen.",
      "Emilian Leber ist Finalist bei Greatest Talent und Talents of Magic, stand 2025 im TVA-Studio und hat seit 2016 über 200 Events gespielt. Das Magic Dinner ist sein Signature-Format — gemeinsam mit seinem Hauspartner Wald & Wiese.",
    ],
    highlights: [
      "3-Gänge-Menü aus der Küche des Wald & Wiese",
      "Close-Up-Magie und Comedy direkt am Tisch, zwischen den Gängen",
      "Emilian Leber — Finalist bei Greatest Talent und Talents of Magic",
      "Einlass 17:00 Uhr, Beginn 18:00 Uhr",
      "89,90 € pro Person für Menü und Show",
    ],
    images: {
      plakat: "/events/magic-dinner-2027-02-20-plakat.jpg",
      wide: "/events/magic-dinner-2027-02-20-16x9.jpg",
      tall: "/events/magic-dinner-2027-02-20-hochformat.jpg",
    },
    hasPlakat: true,
    video: {
      wide: "/videos/magic-dinner-showreel-16x9.mp4",
      tall: "/videos/magic-dinner-showreel-9x16.mp4",
      posterWide: "/videos/magic-dinner-showreel-16x9.jpg",
      posterTall: "/videos/magic-dinner-showreel-9x16.jpg",
      durationIso: "PT42S",
      uploadDate: "2026-10-16",
      name: "Magic Dinner · Eine Show in 3 Gängen — Trailer",
      description:
        "Trailer zum Magic Dinner mit Zauberkünstler Emilian Leber im Restaurant Wald & Wiese, Sinzing bei Regensburg: 3 Gänge, Close-Up-Magie live am Tisch. Samstag, 20.02.2027.",
    },
    faqs: [
      {
        q: "Wann und wo findet das Magic Dinner statt?",
        a: "Am Samstag, 20. Februar 2027 im Restaurant Wald & Wiese, Bruckdorfer Str. 42, 93161 Sinzing bei Regensburg. Einlass ist um 17:00 Uhr, Beginn um 18:00 Uhr.",
      },
      {
        q: "Was kostet ein Ticket für das Magic Dinner?",
        a: "Ein Ticket kostet 89,90 € pro Person. Enthalten sind laut Ticket das 3-Gänge-Menü und die Show.",
      },
      {
        q: "Gibt es noch Tickets?",
        a: "Nein, der 20. Februar 2027 ist ausverkauft. Es gibt einen Zusatztermin am Samstag, 27. Februar 2027 im Wald & Wiese — Tickets dafür gibt es online bei okticket (magicel.de/tickets).",
      },
      {
        q: "Was passiert an dem Abend?",
        a: "Die Küche des Wald & Wiese serviert drei Gänge. Zwischen den Gängen kommt Emilian Leber mit Close-Up-Magie und Comedy direkt an den Tisch — die Effekte passieren aus nächster Nähe, oft in den Händen der Gäste.",
      },
      {
        q: "Wer ist Emilian Leber?",
        a: "Emilian Leber ist Zauberkünstler und Mentalist aus Regensburg. Er ist Finalist bei Greatest Talent (2023) und Talents of Magic (2024, mit Kreativpreis), hatte 2025 einen TV-Auftritt im TVA und spielt seit 2016 — über 200 Events, 5,0 Sterne bei 16 Google-Rezensionen.",
      },
      {
        q: "Wo liegt das Restaurant Wald & Wiese?",
        a: "In Sinzing im Landkreis Regensburg, direkt vor den Toren der Stadt Regensburg. Adresse: Bruckdorfer Str. 42, 93161 Sinzing.",
      },
      {
        q: "Wen kann ich bei Fragen zu Menü oder Unverträglichkeiten fragen?",
        a: "Fragen zur Küche beantwortet das Restaurant Wald & Wiese direkt (restaurant-waldwiese.de). Fragen zur Show beantwortet Emilian Leber unter el@magicel.de.",
      },
      {
        q: "Kann ich ein Magic Dinner auch für meine eigene Feier buchen?",
        a: "Ja. Neben diesem öffentlichen Abend ist das Magic Dinner als privates Format buchbar — für Firmenfeiern, Weihnachtsfeiern, Geburtstage oder Hochzeiten, im Wald & Wiese oder in eurer Location. Anfrage über magicel.de/buchung.",
      },
    ],
  },
  {
    slug: "magic-dinner-regensburg-sinzing-2027-02-27",
    path: "/tickets/magic-dinner-regensburg-sinzing-2027-02-27",
    name: "Magic Dinner · Eine Show in 3 Gängen",
    tagline: "Zusatztermin · Eine Show in 3 Gängen",
    startDate: "2027-02-27T18:00:00+01:00",
    doorTime: "2027-02-27T17:00:00+01:00",
    salesStart: "2026-12-11T00:00:00+01:00",
    dateLabel: "Samstag, 27. Februar 2027",
    weekdayShort: "Sa 27.02.2027",
    doorLabel: "17:00 Uhr",
    startLabel: "18:00 Uhr",
    salesStartLabel: "11. Dezember 2026",
    price: 89.9,
    priceLabel: "89,90 €",
    priceIncludes: "3-Gänge-Menü + Show",
    ticketUrl:
      "https://okticket.de/tickets-magic-dinner-eine-show-in-3-gaengen-sinzing-wald-wiese-2027-02-27-e62249",
    ticketProvider: "okticket",
    venue: {
      name: "Restaurant Wald & Wiese",
      street: "Bruckdorfer Str. 42",
      postalCode: "93161",
      city: "Sinzing",
      region: "Bayern",
      regionHint: "Sinzing bei Regensburg",
      url: "https://restaurant-waldwiese.de",
    },
    heroLine: "ein 3-Gänge-Menü — und zwischen den Gängen drei Showblöcke mit Zauberei, Mentalmagie & Comedy für den ganzen Raum.",
    cardLine: "Zwischen den Gängen drei Showblöcke mit Zauberei, Mentalmagie & Comedy für den ganzen Raum.",
    summary:
      "Zusatztermin Magic Dinner am Samstag, 27. Februar 2027 im Restaurant Wald & Wiese in Sinzing bei Regensburg: 3-Gänge-Menü (Fleisch, vegetarisch oder vegan) und Show mit Emilian Leber für 89,90 € pro Person. Einlass 17 Uhr, Beginn 18 Uhr, Tickets bei okticket.",
    description: [
      "Der 20. Februar ist ausverkauft — deshalb gibt es einen Zusatztermin: Am Samstag, 27. Februar 2027 serviert das Restaurant Wald & Wiese in Sinzing bei Regensburg ein 3-Gänge-Menü, wahlweise mit Fleisch, vegetarisch oder vegan.",
      "Zwischen den Gängen gibt es drei Showblöcke mit Zauberei, Mentalmagie & Comedy für den ganzen Raum. Danach mischt sich Emilian Leber unter die Gäste.",
      "Emilian Leber ist Finalist bei Greatest Talent und Talents of Magic, stand 2025 im TVA-Studio und hat seit 2016 über 200 Events gespielt. Das Magic Dinner ist sein Signature-Format — gemeinsam mit seinem Hauspartner Wald & Wiese.",
    ],
    highlights: [
      "3-Gänge-Menü aus der Küche des Wald & Wiese — Fleisch, vegetarisch oder vegan",
      "Drei Showblöcke zwischen den Gängen: Zauberei, Mentalmagie & Comedy für den ganzen Raum",
      "Danach mischt sich Emilian unter die Gäste",
      "Emilian Leber — Finalist bei Greatest Talent und Talents of Magic",
      "Einlass 17:00 Uhr, Beginn 18:00 Uhr",
      "89,90 € pro Person für Menü und Show",
    ],
    images: {
      plakat: "/events/magic-dinner-2027-02-27-16x9.jpg",
      wide: "/events/magic-dinner-2027-02-27-16x9.jpg",
      tall: "/events/magic-dinner-2027-02-27-hochformat.jpg",
    },
    faqs: [
      {
        q: "Wann und wo findet der Zusatztermin statt?",
        a: "Am Samstag, 27. Februar 2027 im Restaurant Wald & Wiese, Bruckdorfer Str. 42, 93161 Sinzing bei Regensburg. Einlass ist um 17:00 Uhr, Beginn um 18:00 Uhr.",
      },
      {
        q: "Was kostet ein Ticket für das Magic Dinner?",
        a: "Ein Ticket kostet 89,90 € pro Person, inklusive 3-Gänge-Menü (Fleisch, vegetarisch oder vegan) und Show.",
      },
      {
        q: "Wo gibt es Tickets?",
        a: "Online bei okticket — der Link steht auf dieser Seite.",
      },
      {
        q: "Was passiert an dem Abend?",
        a: "Die Küche des Wald & Wiese serviert drei Gänge. Zwischen den Gängen gibt es drei Showblöcke mit Zauberei, Mentalmagie & Comedy für den ganzen Raum. Danach mischt sich Emilian Leber unter die Gäste.",
      },
      {
        q: "Wer ist Emilian Leber?",
        a: "Emilian Leber ist Zauberkünstler und Mentalist aus Regensburg. Er ist Finalist bei Greatest Talent (2023) und Talents of Magic (2024, mit Kreativpreis), hatte 2025 einen TV-Auftritt im TVA und spielt seit 2016 — über 200 Events, 5,0 Sterne bei 16 Google-Rezensionen.",
      },
      {
        q: "Wo liegt das Restaurant Wald & Wiese?",
        a: "In Sinzing im Landkreis Regensburg, direkt vor den Toren der Stadt Regensburg. Adresse: Bruckdorfer Str. 42, 93161 Sinzing.",
      },
      {
        q: "Wen kann ich bei Fragen zu Menü oder Unverträglichkeiten fragen?",
        a: "Fragen zur Küche beantwortet das Restaurant Wald & Wiese direkt (restaurant-waldwiese.de). Fragen zur Show beantwortet Emilian Leber unter el@magicel.de.",
      },
      {
        q: "Kann ich ein Magic Dinner auch für meine eigene Feier buchen?",
        a: "Ja. Neben diesem öffentlichen Abend ist das Magic Dinner als privates Format buchbar — für Firmenfeiern, Weihnachtsfeiern, Geburtstage oder Hochzeiten, im Wald & Wiese oder in eurer Location. Anfrage über magicel.de/buchung.",
      },
    ],
  },
];

export const eventByPath = (path: string) => EVENTS.find((e) => e.path === path);

/** Termine, die noch nicht begonnen haben — sortiert nach Datum. */
export const upcomingEvents = (now: Date = new Date()) =>
  EVENTS.filter((e) => new Date(e.startDate) > now).sort(
    (a, b) => +new Date(a.startDate) - +new Date(b.startDate),
  );

/** Anstehend und nicht ausverkauft — „nächster Termin" in Teasern, FAQs, Hero. */
export const bookableEvents = (now: Date = new Date()) =>
  upcomingEvents(now).filter((e) => !e.soldOut);

/** Vorverkauf schon gestartet? */
export const salesOpen = (e: PublicEvent, now: Date = new Date()) =>
  new Date(e.salesStart) <= now;
