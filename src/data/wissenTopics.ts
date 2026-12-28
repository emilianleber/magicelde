/**
 * Wissens-/Glossar-Themen für /wissen/{slug}.
 *
 * Zweck: Definition-Pages für AEO (Answer Engine Optimization),
 * Pages die genau eine Frage ("Was ist X?") in vollständigen Sätzen
 * direkt am Anfang beantworten. Featured-Snippet-tauglich.
 */

export interface WissenSection {
  type: "paragraph" | "heading" | "list";
  text?: string;
  items?: string[];
}

export interface WissenTopic {
  slug: string;
  title: string;
  shortDefinition: string; // 1-2 Sätze, direkt am Anfang, Featured-Snippet-Antwort
  metaTitle: string;
  metaDescription: string;
  sections: WissenSection[];
  relatedTopics?: string[];
  relatedPages?: { title: string; href: string }[];
}

export const wissenTopics: WissenTopic[] = [
  {
    slug: "magic-dinner",
    title: "Was ist ein Magic Dinner?",
    shortDefinition:
      "Ein Magic Dinner ist ein Abend im Restaurant, der ein Menü mit einer Zaubershow verbindet. Bei Emilian Leber ist es ein eigener Abend im Restaurant Wald & Wiese in Sinzing bei Regensburg: ein Menü mit drei Gängen und Showblöcke zwischen den Gängen.",
    metaTitle: "Was ist ein Magic Dinner? Definition und Ablauf | Emilian Leber",
    metaDescription:
      "Magic Dinner einfach erklärt: ein Abend im Restaurant mit Menü und Zaubershow. Definition, Ablauf, Unterschied zur Bühnenshow und der Ort in Sinzing bei Regensburg.",
    sections: [
      {
        type: "heading",
        text: "Definition",
      },
      {
        type: "paragraph",
        text:
          "Ein Magic Dinner verbindet ein Abendessen im Restaurant mit einer Zaubershow. Die Gäste kaufen eine Karte, die Menü und Show enthält. Das Magic Dinner von Emilian Leber ist sein eigener Abend im Restaurant Wald & Wiese in Sinzing bei Regensburg. Die Küche serviert ein Menü mit drei Gängen, zwischen den Gängen zeigt Emilian Showblöcke für den ganzen Raum.",
      },
      {
        type: "heading",
        text: "Wie unterscheidet sich ein Magic Dinner von einer Bühnenshow?",
      },
      {
        type: "paragraph",
        text:
          "Eine Bühnenshow ist ein einzelner Programmpunkt auf einer Feier, die jemand anderes ausrichtet. Beim Magic Dinner ist der ganze Abend das Programm. Die Show ist in mehrere Blöcke geteilt und wechselt sich mit den Gängen ab. Die Gäste bleiben an ihren Tischen sitzen und haben zwischen den Blöcken Zeit zum Essen und Reden.",
      },
      {
        type: "heading",
        text: "Typischer Ablauf",
      },
      {
        type: "list",
        items: [
          "Einlass und Ankunft der Gäste im Restaurant",
          "Die Küche serviert ein Menü mit drei Gängen",
          "Zwischen den Gängen gibt es drei Showblöcke mit Zauberei, Mentalmagie und Comedy",
          "Die Showblöcke sind für den ganzen Raum gedacht, niemand muss den Platz wechseln",
          "Nach der Show mischt sich Emilian unter die Gäste",
        ],
      },
      {
        type: "heading",
        text: "Wo findet das Magic Dinner statt?",
      },
      {
        type: "paragraph",
        text:
          "Das Magic Dinner findet im Restaurant Wald & Wiese in Sinzing bei Regensburg statt. Das Restaurant ist Emilians fester Partner für dieses Format. Die öffentlichen Termine und der Kartenverkauf stehen auf der Ticketseite. Privat gebucht kommt das Magic Dinner auch an den eigenen Veranstaltungsort.",
      },
      {
        type: "heading",
        text: "Für wen geeignet?",
      },
      {
        type: "paragraph",
        text:
          "Das Magic Dinner ist ein öffentlicher Abend mit Kartenverkauf. Es passt für Paare, Familien, Freundeskreise und kleine Gruppen von Kollegen, die gemeinsam essen gehen und dabei eine Show sehen möchten. Für eine eigene Feier lässt sich das Magic Dinner auch privat buchen: als geschlossene Gesellschaft im Wald & Wiese oder am eigenen Veranstaltungsort, etwa für eine Firmenfeier, eine Weihnachtsfeier oder einen Geburtstag.",
      },
    ],
    relatedTopics: ["close-up-magie", "mentalmagie"],
    relatedPages: [
      { title: "Magic Dinner", href: "/magic-dinner" },
    ],
  },
  {
    slug: "close-up-magie",
    title: "Was ist Close-up?",
    shortDefinition:
      "Close-up ist Zauberei direkt bei den Gästen, von Gruppe zu Gruppe, ohne Bühne und ohne Technik. Karten, Münzen und kleine Gegenstände werden unmittelbar vor den Augen und oft in den Händen der Zuschauer verwendet.",
    metaTitle: "Was ist Close-up? Definition und Einsatz | Emilian Leber",
    metaDescription:
      "Close-up erklärt: Zauberei mit Karten, Münzen und Gedanken direkt bei den Gästen. Was gezeigt wird, wo es passt und wie es sich von der Bühnenshow unterscheidet.",
    sections: [
      {
        type: "heading",
        text: "Definition",
      },
      {
        type: "paragraph",
        text:
          "Close-up, auch Tischzauberei genannt, bezeichnet Zauberei in unmittelbarer Nähe zum Publikum. Verwendet werden meist Karten, Münzen und kleine Alltagsgegenstände. Die Zuschauer stehen oder sitzen auf Armlänge und sehen alles aus nächster Nähe.",
      },
      {
        type: "heading",
        text: "Was unterscheidet Close-up von der Bühnenshow?",
      },
      {
        type: "paragraph",
        text:
          "Eine Bühnenshow richtet sich an den ganzen Raum und hat einen festen Zeitpunkt im Ablauf. Close-up kommt mit kleinen, oft geliehenen Gegenständen aus und findet dort statt, wo die Gäste gerade stehen oder sitzen. Der Zauberer geht von Gruppe zu Gruppe, eine Bühne und Technik braucht es nicht.",
      },
      {
        type: "heading",
        text: "Typische Routinen",
      },
      {
        type: "list",
        items: [
          "Kartenzauberei, zum Beispiel mit einer frei gewählten Karte",
          "Zauberei mit Münzen, die wandern, verschwinden oder sich verwandeln",
          "Zauberei mit geliehenen Gegenständen wie Ring, Schlüssel oder Geldschein",
          "Mentalmagie, bei der der Zauberer scheinbar Gedanken errät oder eine Wahl vorhersagt",
        ],
      },
      {
        type: "heading",
        text: "Wo wird Close-up eingesetzt?",
      },
      {
        type: "paragraph",
        text:
          "Typische Anlässe sind der Sektempfang einer Hochzeit, der Empfang einer Firmenfeier, ein Abendessen im kleinen Kreis und private Geburtstage. Beim Empfang geht der Zauberer von Gruppe zu Gruppe. Während des Essens kommt er zwischen den Gängen an die Tische.",
      },
      {
        type: "heading",
        text: "Wie viele Gäste erreicht eine Stunde Close-up?",
      },
      {
        type: "paragraph",
        text:
          "Emilian bleibt etwa 5 bis 7 Minuten bei einer Gruppe oder an einem Tisch. In einer Stunde sind das rund 8 bis 10 Gruppen. Wie viele Gäste er damit erreicht, hängt von der Größe der Gruppen ab. Bei vielen Gästen wird mehr Zeit eingeplant. Die passende Dauer klärt Emilian im Erstgespräch.",
      },
    ],
    relatedTopics: ["magic-dinner", "mentalmagie"],
    relatedPages: [
      { title: "Close-up", href: "/close-up" },
      { title: "Hochzeitszauberer", href: "/hochzeit" },
    ],
  },
  {
    slug: "mentalmagie",
    title: "Was ist Mentalmagie?",
    shortDefinition:
      "Mentalmagie ist der Teil der Zauberkunst, der mit Gedanken arbeitet: Vorhersagen, scheinbares Gedankenlesen und beeinflusste Entscheidungen. Es handelt sich um eine Illusion und nicht um übernatürliche Fähigkeiten.",
    metaTitle: "Was ist Mentalmagie? Definition und Effekte | Emilian Leber",
    metaDescription:
      "Mentalmagie erklärt: Definition, typische Effekte und der Unterschied zu Hypnose und Hellsehen. Warum Vorhersagen und scheinbares Gedankenlesen so persönlich wirken.",
    sections: [
      {
        type: "heading",
        text: "Definition",
      },
      {
        type: "paragraph",
        text:
          "Mentalmagie, englisch Mentalism, ist die Richtung der Zauberkunst, die den Eindruck von Telepathie, Vorhersage und Gedankenkontrolle erzeugt. Die Effekte wirken wie übersinnliche Fähigkeiten. Ein seriöser Mentalist behauptet aber nicht, solche Fähigkeiten zu besitzen.",
      },
      {
        type: "heading",
        text: "Wie funktioniert Mentalmagie?",
      },
      {
        type: "paragraph",
        text:
          "Mentalmagier verbinden Psychologie, Beobachtung und Suggestion mit klassischer Zaubertechnik. Es geht nicht um echtes Gedankenlesen, sondern um die sorgfältig aufgebaute Illusion davon. Der Zuschauer hat das Gefühl, frei zu entscheiden. Tatsächlich wurde seine Wahl unauffällig gelenkt.",
      },
      {
        type: "heading",
        text: "Typische Effekte",
      },
      {
        type: "list",
        items: [
          "Vorhersage: Der Mentalist schreibt etwas auf, bevor der Zuschauer seine Wahl trifft",
          "Buchtest: Der Zuschauer wählt eine Seite in einem Buch, der Mentalist nennt ein Wort daraus",
          "Beschreibung einer Person: Der Mentalist beschreibt jemanden treffend, den er nicht kennt",
          "Zahlen und Wörter: Eine Vorhersage liegt von Beginn an verschlossen bereit und wird am Ende geöffnet",
        ],
      },
      {
        type: "heading",
        text: "Warum wirkt Mentalmagie so stark?",
      },
      {
        type: "paragraph",
        text:
          "Klassische Zauberei wird oft als Trick wahrgenommen. Mentalmagie wirkt persönlicher, weil der Effekt scheinbar im eigenen Kopf stattfindet. Es geht um eine Zahl, einen Namen oder einen Gedanken, den nur der Zuschauer selbst kennen kann. Darum passt Mentalmagie gut zu Firmenfeiern, Abendessen im kleinen Kreis und Hochzeiten.",
      },
      {
        type: "heading",
        text: "Mentalmagie, Hypnose und Hellsehen im Vergleich",
      },
      {
        type: "paragraph",
        text:
          "Hypnose versetzt Menschen in einen veränderten Bewusstseinszustand. Hellseher behaupten, echte übersinnliche Fähigkeiten zu haben. Mentalmagie tut beides nicht. Sie nutzt Technik und Darstellung, um den Eindruck zu erzeugen, dass etwas Unerklärliches geschieht.",
      },
    ],
    relatedTopics: ["close-up-magie", "buehnenshow"],
    relatedPages: [
      { title: "Bühnenshow", href: "/buehnenshow" },
      { title: "Über Emilian", href: "/ueber-mich" },
    ],
  },
  {
    slug: "buehnenshow",
    title: "Was ist eine Bühnenshow (Zauber)?",
    shortDefinition:
      "Eine Bühnenshow ist ein zusammenhängendes Zauberprogramm, das für den ganzen Raum gespielt wird und alle Gäste gleichzeitig erreicht. Bei Emilian Leber dauert sie 15, 30 oder 45 Minuten und verbindet Zauberei, Mentalmagie und Comedy.",
    metaTitle: "Was ist eine Bühnenshow? Aufbau und Dauer | Emilian Leber",
    metaDescription:
      "Bühnenshow erklärt: Definition, Aufbau, Dauer von 15, 30 oder 45 Minuten, Unterschied zu Close-up und was der Raum braucht. Für Firmenfeiern, Hochzeiten und Galas.",
    sections: [
      {
        type: "heading",
        text: "Definition",
      },
      {
        type: "paragraph",
        text:
          "Bei einer Bühnenshow steht der Künstler vorn und das Publikum schaut gemeinsam zu. Anders als Close-up richtet sich die Show an alle Gäste gleichzeitig. Sie hat einen festen Aufbau mit Anfang, Steigerung und Finale. Gäste dürfen mitmachen, niemand muss.",
      },
      {
        type: "heading",
        text: "Typische Längen",
      },
      {
        type: "list",
        items: [
          "15 Minuten: ein kurzer Showblock zwischen anderen Programmpunkten",
          "30 Minuten: die Show als eigener Programmpunkt des Abends",
          "45 Minuten: die lange Fassung, wenn die Show im Mittelpunkt des Abends steht",
        ],
      },
      {
        type: "heading",
        text: "Aufbau einer Show mit 30 Minuten",
      },
      {
        type: "list",
        items: [
          "Einstieg: ein kurzer, klarer Effekt, der die Aufmerksamkeit im Raum bündelt",
          "Mentalmagie mit Beteiligung einzelner Gäste",
          "Eine Routine mit Karten oder anderen Gegenständen, die auf Comedy setzt",
          "Ein längerer Teil mit Mentalmagie, an dem der ganze Saal beteiligt ist",
          "Finale als Abschluss, auf den die Show hinläuft",
        ],
      },
      {
        type: "heading",
        text: "Was der Raum braucht",
      },
      {
        type: "paragraph",
        text:
          "Für die Bühnenshow reichen ein Mikrofon und ein paar Meter Platz, den alle gut sehen. Ist keine Bühne vorhanden, genügt eine freie Fläche im Saal. Ab etwa 80 Gästen ist ein Mikrofon nötig. Raum und Technik bespricht Emilian vorab im Erstgespräch am Telefon.",
      },
      {
        type: "heading",
        text: "Wo wird eine Bühnenshow eingesetzt?",
      },
      {
        type: "paragraph",
        text:
          "Typische Anlässe sind Firmenfeiern, Weihnachtsfeiern, Galas und Hochzeiten, dort zum Beispiel vor der Eröffnung der Tanzfläche. Auch im Saal eines Restaurants funktioniert eine kurze Show. Ein guter Zeitpunkt ist nach dem Hauptgang, wenn die Gäste noch sitzen.",
      },
    ],
    relatedTopics: ["close-up-magie", "mentalmagie"],
    relatedPages: [
      { title: "Bühnenshow", href: "/buehnenshow" },
      { title: "Firmenfeiern", href: "/firmenfeiern" },
    ],
  },
  {
    slug: "zauberer-buchen",
    title: "Was kostet ein Zauberer?",
    shortDefinition:
      "Was ein Zauberer kostet, hängt von Format, Dauer, Gästezahl, Anfahrt sowie Wochentag und Saison ab. Bei Emilian Leber gibt es nach einem kostenlosen Erstgespräch am Telefon ein schriftliches Angebot mit festem Preis.",
    metaTitle: "Was kostet ein Zauberer? Wovon der Preis abhängt | Emilian Leber",
    metaDescription:
      "Was kostet ein Zauberer? Wovon der Preis abhängt, wie ein Angebot entsteht und woran Sie einen seriösen Anbieter erkennen. Mit kostenlosem Erstgespräch am Telefon.",
    sections: [
      {
        type: "heading",
        text: "Was bestimmt den Preis?",
      },
      {
        type: "list",
        items: [
          "Format: Close-up, Bühnenshow oder eine Kombination aus beidem",
          "Dauer: wie lange der Auftritt insgesamt geht",
          "Gästezahl: wie viele Menschen an dem Abend erreicht werden sollen",
          "Anfahrt: die Entfernung zum Veranstaltungsort, Emilian tritt in ganz Bayern auf",
          "Wochentag und Saison: Wochenenden im Sommer und im Dezember sind besonders gefragt",
          "Vorbereitung: Inhalte, die eigens auf den Anlass zugeschnitten werden, brauchen mehr Vorlauf",
        ],
      },
      {
        type: "heading",
        text: "Wie entsteht das Angebot?",
      },
      {
        type: "list",
        items: [
          "Die Anfrage läuft über das Formular, das Büro Emilian Leber meldet sich innerhalb von 24 Stunden",
          "Es folgt ein Erstgespräch am Telefon, etwa 20 Minuten lang und kostenlos",
          "Im Gespräch geht es um Anlass, Ablauf, Raum und Gästezahl",
          "Danach erhalten Sie ein schriftliches Angebot mit festem Preis",
          "Eine pauschale Preisliste gibt es nicht, weil jede Feier andere Voraussetzungen hat",
        ],
      },
      {
        type: "heading",
        text: "Was gehört außerdem ins Angebot?",
      },
      {
        type: "list",
        items: [
          "Anfahrt: Sie richtet sich nach der Entfernung und steht im Angebot",
          "Übernachtung: Sie kann bei weiter Anreise und spätem Ende nötig sein",
          "Umsatzsteuer: Emilian ist Kleinunternehmer nach § 19 UStG, im Angebot wird keine Umsatzsteuer berechnet",
          "Technik: Mikrofon und Ton für die Bühnenshow, falls der Veranstaltungsort nichts stellt",
        ],
      },
      {
        type: "heading",
        text: "Woran erkennen Sie einen seriösen Anbieter?",
      },
      {
        type: "list",
        items: [
          "Ein verständliches Angebot, in dem alle Positionen aufgeführt sind",
          "Ein schriftlicher Vertrag mit einer Regelung zur Stornierung",
          "Ein kostenloses Erstgespräch vor der Buchung",
          "Nachprüfbare Bewertungen, bei Emilian sind es 5,0 Sterne bei Google",
          "Eine ordnungsgemäße Rechnung mit allen Pflichtangaben",
          "Eine Berufshaftpflichtversicherung",
        ],
      },
    ],
    relatedTopics: ["magic-dinner", "close-up-magie"],
    relatedPages: [
      { title: "Anfrage", href: "/buchung" },
      { title: "FAQ", href: "/faq" },
    ],
  },
  {
    slug: "hochzeitszauberer",
    title: "Was ist ein Hochzeitszauberer?",
    shortDefinition:
      "Ein Hochzeitszauberer ist ein Zauberkünstler, der auf Hochzeiten auftritt und die typischen Wartezeiten füllt: den Sektempfang nach der Trauung, die Pausen zwischen den Gängen und die Zeit vor dem Tanz. Mit Close-up und einer Bühnenshow bringt er Gäste ins Gespräch, die sich vorher nicht kannten.",
    metaTitle:
      "Was ist ein Hochzeitszauberer? Aufgaben und Zeitpunkte | Emilian Leber",
    metaDescription:
      "Hochzeitszauberer erklärt: was er macht, wann der Auftritt passt (Sektempfang, Essen, vor dem Tanz) und worauf Sie bei der Auswahl achten sollten.",
    sections: [
      {
        type: "heading",
        text: "Was macht ein Hochzeitszauberer?",
      },
      {
        type: "paragraph",
        text:
          "Ein Hochzeitszauberer füllt die drei typischen Wartezeiten einer Hochzeit: den Sektempfang nach der Trauung, die Pausen zwischen den Gängen und die Zeit vor dem Tanz. Mit Close-up geht er von Gruppe zu Gruppe. Die Gäste haben in dieser Zeit etwas zu erleben, während das Brautpaar zum Beispiel beim Fotografen ist.",
      },
      {
        type: "heading",
        text: "Zu welchen Zeitpunkten ist der Auftritt sinnvoll?",
      },
      {
        type: "list",
        items: [
          "Sektempfang nach der Trauung: 45 bis 60 Minuten Close-up, von Gruppe zu Gruppe",
          "Essen: Zauberei an den Tischen zwischen den Gängen, 5 bis 7 Minuten pro Tisch",
          "Vor dem Tanz: eine Bühnenshow mit 15, 30 oder 45 Minuten für alle Gäste gemeinsam",
        ],
      },
      {
        type: "heading",
        text: "Warum gerade bei Hochzeiten?",
      },
      {
        type: "paragraph",
        text:
          "Auf Hochzeiten gibt es lange Pausen zwischen den Programmpunkten. Dazu kommen Gäste, die sich untereinander nicht kennen: die Familie der Braut, die Familie des Bräutigams und die Freundeskreise. Zauberei hilft bei beidem. Sie füllt die Wartezeit, und wer zusammen staunt, kommt danach leichter ins Gespräch.",
      },
      {
        type: "heading",
        text: "Worauf sollten Sie bei der Auswahl achten?",
      },
      {
        type: "list",
        items: [
          "Erfahrung mit Hochzeiten und ihrem Ablauf",
          "Eine Art, die zum Brautpaar passt, eher elegant oder eher humorvoll",
          "Ein kostenloses Erstgespräch, in dem Ablauf, Wünsche und Tabus besprochen werden",
          "Ein schriftlicher Vertrag mit klarer Regelung zu Anzahlung und Stornierung",
          "Nachprüfbare Bewertungen anderer Brautpaare",
        ],
      },
      {
        type: "heading",
        text: "Was kostet ein Hochzeitszauberer?",
      },
      {
        type: "paragraph",
        text:
          "Der Preis hängt von Format, Dauer, Gästezahl, Anfahrt sowie Wochentag und Saison ab. Close-up nur beim Sektempfang ist ein kleinerer Umfang als eine Begleitung über Empfang, Essen und Bühnenshow. Nach dem Erstgespräch am Telefon erhalten Sie von Emilian ein schriftliches Angebot mit festem Preis.",
      },
    ],
    relatedTopics: ["close-up-magie", "zauberer-buchen"],
    relatedPages: [
      { title: "Zauberer für die Hochzeit", href: "/hochzeit" },
      { title: "Hochzeitszauberer Regensburg", href: "/zauberer-hochzeit/regensburg" },
    ],
  },
];

export function getWissenTopic(slug: string): WissenTopic | undefined {
  return wissenTopics.find((t) => t.slug === slug);
}
