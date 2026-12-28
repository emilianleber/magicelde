/**
 * Magazin-Daten — Editorial-Posts mit strukturiertem Body.
 *
 * Jeder Post hat:
 *  - meta (slug, title, excerpt, kategorie, datum, lesezeit, autor, cover-image)
 *  - sections: Array typed Blöcke. Renderer in BlogPost.tsx baut daraus
 *    den Editorial-Reading-Flow (Paragraph, Heading, Quote, Image, List).
 *
 * Hinweis: KEINE deutschen Anführungszeichen (>>...<<) in JS-Strings —
 * SWC bricht sonst beim Vite-Build. Eckige Klammern verwenden.
 */

export type BlogSection =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string; id?: string }
  | { type: "quote"; text: string; attribution?: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "callout"; eyebrow: string; text: string };

export interface BlogPost {
  slug: string;
  title: string;
  titleAccent?: string;
  excerpt: string;
  category: string;
  tags: string[];
  date: string;
  readTime: string;
  words: number;
  author: {
    name: string;
    role: string;
  };
  cover: string;
  featured?: boolean;
  sections: BlogSection[];
  /** Interne Weiterführungs-Links (gleiche Form wie relatedPages in wissenTopics.ts). */
  relatedPages?: { title: string; href: string }[];
}

const EMILIAN = {
  name: "Emilian Leber",
  role: "Zauberkünstler",
};

export const blogPosts: BlogPost[] = [
  // ── Neue Artikel zur Ausrichtung 2027 (dritte Person, ohne Preise) ──
  {
    slug: "zauberer-weihnachtsfeier-ablauf-abend",
    title: "Zauberer für die Weihnachtsfeier: So läuft der Abend ab",
    excerpt:
      "Empfang, Essen, Show: wie ein Zauberer in den Ablauf einer Weihnachtsfeier passt und warum sich eine Anfrage schon im Frühjahr lohnt.",
    category: "Firmenfeiern",
    tags: [
      "Zauberer Weihnachtsfeier",
      "Weihnachtsfeier Ablauf",
      "Close-up",
      "Bühnenshow",
      "Firmenfeier Bayern",
    ],
    date: "2026-12-10",
    readTime: "6 Min.",
    words: 730,
    author: EMILIAN,
    cover: "firmenfeier",
    sections: [
      {
        type: "paragraph",
        text:
          "Viele Weihnachtsfeiern folgen demselben Muster: Essen, Rede, nach Hause. Das ist nicht schlecht, aber es bleibt wenig davon hängen. Ein Zauberer gibt dem Abend einen gemeinsamen Programmpunkt, ohne dass der Ablauf umgebaut werden muss.",
      },
      {
        type: "paragraph",
        text:
          "Emilian Leber ist Zauberer aus Regensburg und im Dezember am häufigsten gebucht. Er zaubert direkt an den Tischen und als Show für das ganze Team. Dieser Beitrag zeigt, wie sich das auf einen Abend verteilt und wann eine Anfrage sinnvoll ist.",
      },
      {
        type: "heading",
        text: "Der Empfang: Close-up beim Glühwein",
        id: "empfang",
      },
      {
        type: "paragraph",
        text:
          "Die erste halbe Stunde ist auf jeder Feier die schwierigste. Die Gäste kommen nach und nach, viele stehen bei den Kollegen, die sie ohnehin jeden Tag sehen. Genau hier beginnt Emilian mit Close-up. Das heißt: Zauberei direkt bei den Gästen, von Gruppe zu Gruppe, ohne Bühne und ohne Technik.",
      },
      {
        type: "paragraph",
        text:
          "Es passiert vor den Augen der Gäste, oft in ihren eigenen Händen. Wer zusammen staunt, redet danach miteinander. Das gilt auch für Kolleginnen und Kollegen, die sich sonst nur vom Flur kennen. Bis alle sitzen, ist das Eis gebrochen.",
      },
      {
        type: "heading",
        text: "Das Essen: Zauberei zwischen den Gängen",
        id: "essen",
      },
      {
        type: "paragraph",
        text:
          "Während des Essens geht Emilian von Tisch zu Tisch. Er bleibt 5 bis 7 Minuten an einem Tisch und kommt dann, wenn gerade wenig passiert: nach der Vorspeise oder bevor der Hauptgang serviert wird. Niemand muss den Platz wechseln oder das Gespräch lange unterbrechen.",
      },
      {
        type: "paragraph",
        text:
          "Für dieses Format braucht es keine Bühne. Es funktioniert im Restaurant genauso wie im Saal oder in den eigenen Firmenräumen. Ein halber Quadratmeter Tischfläche genügt. Sinnvoll ist eine kurze Absprache mit der Küche, damit Zauberei und Service nicht am selben Tisch zusammentreffen.",
      },
      {
        type: "heading",
        text: "Die Show: ein Programmpunkt für alle",
        id: "show",
      },
      {
        type: "paragraph",
        text:
          "Die Bühnenshow gibt es mit 15, 30 oder 45 Minuten. Sie ist der Moment, in dem der ganze Raum in eine Richtung schaut. Gäste dürfen mit auf die Bühne, niemand muss. Wer nicht mitmachen möchte, schaut einfach zu.",
      },
      {
        type: "paragraph",
        text:
          "Ein guter Platz für die Show ist nach dem Hauptgang. Die Gäste sind satt, sitzen noch und sind aufmerksam. Nach dem Finale hat der Abend ein Thema, über das bis zum Schluss geredet wird. Vom Azubi bis zur Geschäftsführung lachen alle über dasselbe.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Empfang: Close-up beim Glühwein, von Gruppe zu Gruppe.",
          "Essen: Zauberei am Tisch zwischen den Gängen.",
          "Show: 15, 30 oder 45 Minuten für alle im Raum, zum Beispiel nach dem Hauptgang.",
          "Danach: Der Abend läuft weiter, die Gäste haben ein gemeinsames Thema.",
        ],
      },
      {
        type: "paragraph",
        text:
          "Das ist ein Beispielablauf. Im Erstgespräch wird er an die jeweilige Feier angepasst. Bei kleinen Runden geht vieles ohne Bühne: Bei einer Weihnachtsfeier mit rund 30 Gästen an einer langen Tafel reichen Zauberei direkt am Platz und ein gemeinsamer Moment für alle.",
      },
      {
        type: "heading",
        text: "Ein Beispiel aus Regensburg",
        id: "beispiel",
      },
      {
        type: "paragraph",
        text:
          "Für die Weihnachtsfeier von STRABAG in Regensburg mit 80 Gästen war zuerst eine reine Bühnenshow im Restaurant angefragt. Nach einem Blick auf Raum und Tische empfahl Emilian etwas anderes: Close-up beim Glühweinempfang, Zauberei an den Tischen während des Essens und die Show nach dem Hauptgang. So wurde aus einem einzelnen Auftritt ein Programm über den ganzen Abend.",
      },
      {
        type: "quote",
        text:
          "Wir fanden es richtig cool und auch unsere Gäste waren begeistert. Eine tolle Unterhaltung und ein echtes Highlight unserer Feier.",
        attribution: "Julia Weiß, Holz Weiß Schreinerei",
      },
      {
        type: "heading",
        text: "Was der Raum braucht",
        id: "raum",
      },
      {
        type: "paragraph",
        text:
          "Für Close-up braucht Emilian nichts. Für die Bühnenshow reichen ein Mikrofon und ein paar Meter Platz, den jeder gut sieht. Ist keine Bühne vorhanden, genügt eine markierte Fläche im Saal. Ab etwa 80 Gästen ist ein Mikrofon nötig, sonst gehen Pointen verloren.",
      },
      {
        type: "paragraph",
        text:
          "Für Aufbau und Tonprobe plant Emilian zusammen etwa eine Stunde vor Showbeginn ein. Bei reinem Close-up genügen 15 Minuten. Ablauf, Raum und Technik bespricht er vorab am Telefon, damit am Abend niemand aus dem Team etwas organisieren muss.",
      },
      {
        type: "heading",
        text: "Wann Sie anfragen sollten",
        id: "anfragen",
      },
      {
        type: "paragraph",
        text:
          "Die Dezembertermine sind zuerst vergeben, vor allem die Freitage und Samstage. Wer einen dieser Tage möchte, fragt am besten schon im Frühjahr an. Für Wochenenden in der Hochsaison sind 8 bis 12 Wochen Vorlauf das Mindeste, mit dem Sie planen sollten. Kurzfristige Anfragen werden trotzdem geprüft.",
      },
      {
        type: "callout",
        eyebrow: "Gut zu wissen.",
        text:
          "Ein Wochentag erhöht die Chance auf einen freien Termin deutlich. Wenn das Datum noch nicht feststeht, nennen Sie in der Anfrage ruhig zwei oder drei mögliche Tage.",
      },
      {
        type: "paragraph",
        text:
          "Die Anfrage läuft über das Formular. Datum, Ort, Anlass und die ungefähre Gästezahl genügen. Das Büro Emilian Leber meldet sich innerhalb von 24 Stunden. Danach folgt ein Erstgespräch am Telefon, etwa 20 Minuten lang und kostenlos. Im Anschluss erhalten Sie ein schriftliches Angebot mit festem Preis.",
      },
    ],
    relatedPages: [
      { title: "Zauberer für die Weihnachtsfeier", href: "/weihnachtsfeier" },
      { title: "Zauberer für Firmenfeiern", href: "/firmenfeiern" },
      { title: "Termin anfragen", href: "/buchung" },
    ],
  },
  {
    slug: "zauberer-sommerfest-draussen-tageslicht",
    title: "Zauberer fürs Sommerfest: Was draußen und bei Tageslicht funktioniert",
    excerpt:
      "Kein fester Ablauf, kein Saal, helles Licht: Welche Zauberei auf einem Sommerfest im Freien funktioniert und worauf Sie bei der Planung achten.",
    category: "Firmenfeiern",
    tags: [
      "Zauberer Sommerfest",
      "Sommerfest Firma",
      "Close-up",
      "Feier im Freien",
      "Showact Bayern",
    ],
    date: "2026-12-14",
    readTime: "6 Min.",
    words: 710,
    author: EMILIAN,
    cover: "emotionen",
    sections: [
      {
        type: "paragraph",
        text:
          "Ein Sommerfest hat selten einen festen Ablauf. Die Gäste stehen am Stehtisch, sitzen an der Bierbank oder verteilen sich über die Wiese. Es gibt keinen Saal, kein Bühnenlicht und oft keinen Moment, in dem alle gleichzeitig zuhören. Für ein klassisches Bühnenprogramm ist das eine schwierige Ausgangslage.",
      },
      {
        type: "paragraph",
        text:
          "Für Zauberei aus nächster Nähe ist es dagegen ideal. Emilian Leber tritt auf Sommerfesten in ganz Bayern auf und zaubert dort mitten unter den Gästen. Dieser Beitrag erklärt, was im Freien gut funktioniert und wo die Grenzen liegen.",
      },
      {
        type: "heading",
        text: "Warum Close-up zum Sommerfest passt",
        id: "close-up",
      },
      {
        type: "paragraph",
        text:
          "Close-up heißt: Zauberei direkt bei den Gästen, von Gruppe zu Gruppe. Emilian kommt dorthin, wo die Menschen ohnehin stehen. Niemand muss den Platz wechseln oder ein Gespräch abbrechen. Das Format braucht keine Bühne, keinen Strom und keine Pause im Programm.",
      },
      {
        type: "paragraph",
        text:
          "Gezaubert wird mit Karten, Münzen und geliehenen Gegenständen, oft in den Händen der Gäste selbst. Ein Tisch ist dafür nicht nötig. Im Stehen spielt sich alles in den Händen ab. Wichtig ist nur, dass die Gruppe im Halbkreis stehen kann und alle gut sehen.",
      },
      {
        type: "heading",
        text: "Tageslicht ist kein Nachteil",
        id: "tageslicht",
      },
      {
        type: "paragraph",
        text:
          "Auf der Bühne hilft ein abgedunkelter Saal, die Aufmerksamkeit zu bündeln. Close-up braucht das nicht. Die Gäste stehen wenige Zentimeter entfernt und sehen alles. Helles Licht macht den Moment eher stärker, weil nichts verborgen wirkt.",
      },
      {
        type: "paragraph",
        text:
          "Praktisch heißt das für die Planung: Ein schattiger Bereich ist angenehm für die Gäste und für die Zauberei. Dort bleiben die Gruppen länger stehen, und niemand muss gegen die Sonne blinzeln.",
      },
      {
        type: "heading",
        text: "Lockere Gruppen, kein Zwang",
        id: "gruppen",
      },
      {
        type: "paragraph",
        text:
          "Auf einem Sommerfest sind die Gruppen in Bewegung. Jemand holt Getränke, Kinder laufen durch, am Grill bildet sich eine Schlange. Emilian richtet sich danach. Er beginnt bei einer kleinen Runde, und wer dazukommt, schaut zu. Jede Gruppe bekommt ihre eigenen Minuten.",
      },
      {
        type: "paragraph",
        text:
          "Mitmachen muss niemand. Wer Lust hat, hält eine Karte oder leiht einen Gegenstand, alle anderen schauen zu. Der Effekt für das Fest ist trotzdem derselbe: Wer gerade gemeinsam gestaunt hat, kommt leicht ins Gespräch, auch über Abteilungen hinweg. Bei Familienfesten bezieht Emilian jüngere Gäste gern mit ein.",
      },
      {
        type: "paragraph",
        text:
          "Für die Planung hilft eine Größenordnung: In 90 Minuten erreicht Emilian mit Close-up etwa 50 bis 80 Gäste. Bei größeren Festen plant er mehr Zeit ein oder ergänzt eine Show für alle. Auch laute und enge Feste sind kein Hindernis. Close-up braucht kein Mikrofon und kommt an jede Bierbank.",
      },
      {
        type: "paragraph",
        text:
          "Die Wirkung hält über den Tag hinaus. Die Frage, wie er das gemacht hat, wird am nächsten Arbeitstag in der Kaffeeküche weiterdiskutiert.",
      },
      {
        type: "heading",
        text: "Die Show im Freien: kurz und windgeschützt",
        id: "show",
      },
      {
        type: "paragraph",
        text:
          "Viele Gastgeber wünschen sich zusätzlich einen gemeinsamen Moment für alle. Dafür gibt es auf dem Sommerfest eine kurze Show mit 15, 30 oder 45 Minuten. Sie passt gut an eine Stelle, an der ohnehin alle zusammenkommen, etwa nach der Begrüßung oder vor dem Essen.",
      },
      {
        type: "paragraph",
        text:
          "Im Freien hat die Show zwei Bedingungen. Das Wetter muss trocken sein, und der Platz sollte windgeschützt liegen, weil Wind die Kartenstücke erschwert. Ab etwa 80 Gästen braucht es außerdem ein Mikrofon. Gibt es keinen Strom, ist eine Show mit Akkulautsprecher möglich.",
      },
      {
        type: "list",
        items: [
          "Close-up funktioniert im Garten, im Hof, auf der Terrasse und auf der Wiese.",
          "Für die Show einen windgeschützten Platz wählen, an dem alle in eine Richtung schauen können.",
          "Einen Schattenbereich einplanen, in dem Gruppen gern stehen bleiben.",
          "Für schlechtes Wetter vorab klären, ob es einen überdachten Bereich gibt.",
          "Den Zeitpunkt der Show mit Begrüßung und Essen abstimmen.",
        ],
      },
      {
        type: "callout",
        eyebrow: "Faustregel.",
        text:
          "Je offener das Fest, desto mehr Gewicht bekommt Close-up. Die Show lohnt sich, wenn es einen Moment gibt, in dem ohnehin alle an einem Ort sind.",
      },
      {
        type: "heading",
        text: "Anfrage und Vorlauf",
        id: "anfrage",
      },
      {
        type: "paragraph",
        text:
          "Die Monate Mai bis September gehören zur Hochsaison. Für ein Sommerfest im Juni oder Juli fragen Sie am besten im Frühjahr an. Für Wochenenden sind 8 bis 12 Wochen Vorlauf sinnvoll, für andere Termine reichen meist 4 bis 6 Wochen.",
      },
      {
        type: "paragraph",
        text:
          "Die Anfrage läuft über das Formular. Das Büro Emilian Leber meldet sich innerhalb von 24 Stunden. Im Erstgespräch am Telefon, etwa 20 Minuten lang und kostenlos, geht es dann um das Gelände, den groben Zeitplan und die Frage, was bei Regen passiert. Danach erhalten Sie ein schriftliches Angebot mit festem Preis.",
      },
      {
        type: "paragraph",
        text:
          "Hilfreich ist, wenn Sie vor dem Gespräch wissen, wie viele Gäste ungefähr kommen und ob Familien eingeladen sind. Daraus ergibt sich, wie lange Close-up sinnvoll ist und ob eine Show für alle dazukommen sollte.",
      },
    ],
    relatedPages: [
      { title: "Zauberer fürs Sommerfest", href: "/zauberer-sommerfest" },
      { title: "Close-up-Zauberei", href: "/close-up" },
      { title: "Termin anfragen", href: "/buchung" },
    ],
  },
  {
    slug: "erstgespraech-zauberer-telefon",
    title: "Erstgespräch mit dem Zauberer: Was in 20 Minuten am Telefon geklärt wird",
    excerpt:
      "Vor jedem Angebot steht ein Telefonat mit Emilian. Worum es in den 20 Minuten geht und welche Angaben Sie vorher bereithalten sollten.",
    category: "Buchung",
    tags: [
      "Zauberer buchen",
      "Erstgespräch",
      "Buchungsablauf",
      "Angebot",
      "Veranstaltung planen",
    ],
    date: "2026-12-17",
    readTime: "6 Min.",
    words: 710,
    author: EMILIAN,
    cover: "portrait-karten",
    sections: [
      {
        type: "paragraph",
        text:
          "Wer Emilian Leber anfragt, bekommt nicht sofort eine Preisliste zurück. Zuerst wird telefoniert. Eine direkte Buchung ohne Erstgespräch gibt es bewusst nicht. Der Grund ist einfach: Ein kurzer Auftritt im Nachbarort ist etwas anderes als ein ganzer Abend mit Anreise. Ein Angebot, das passt, braucht ein paar Angaben mehr als ein Datum.",
      },
      {
        type: "paragraph",
        text:
          "Das Gespräch dauert etwa 20 Minuten und ist kostenlos. Dieser Beitrag beschreibt, wie es dazu kommt, was besprochen wird und wie Sie sich mit wenig Aufwand vorbereiten.",
      },
      {
        type: "heading",
        text: "Der Weg zum Gespräch",
        id: "weg",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Sie stellen Ihre Anfrage über das Formular. Datum, Ort, Anlass und die ungefähre Gästezahl genügen.",
          "Das Büro Emilian Leber prüft den Termin und meldet sich innerhalb von 24 Stunden.",
          "Es folgt das Erstgespräch am Telefon mit Emilian selbst.",
          "Danach erhalten Sie ein schriftliches Angebot mit festem Preis.",
        ],
      },
      {
        type: "paragraph",
        text:
          "An Werktagen kommt die Rückmeldung des Büros meist deutlich schneller, oft noch am selben Vormittag. Die Anfrage ist unverbindlich. Verbindlich wird es erst, wenn Sie das schriftliche Angebot bestätigen. Bis dahin ist der Termin nur vorgemerkt.",
      },
      {
        type: "heading",
        text: "Was in den 20 Minuten besprochen wird",
        id: "inhalt",
      },
      {
        type: "paragraph",
        text:
          "Am Anfang stehen die Eckdaten: Anlass, Gästezahl und Ort. Daraus ergibt sich das Format. Close-up heißt Zauberei direkt bei den Gästen, von Gruppe zu Gruppe. Die Bühnenshow ist ein fester Programmpunkt für alle und dauert 15, 30 oder 45 Minuten. Oft ist eine Verbindung aus beidem sinnvoll, etwa Close-up beim Empfang und die Show später am Abend.",
      },
      {
        type: "paragraph",
        text:
          "Danach geht es um den Ablauf. Emilian fragt, wann die Gäste ankommen, wann gegessen wird und ob Reden geplant sind. Sie erzählen, er macht Vorschläge. Dabei kann auch etwas anderes herauskommen als ursprünglich gedacht. Bei einer Weihnachtsfeier in Regensburg war eine reine Bühnenshow angefragt. Nach einem Blick auf Raum und Tische wurde daraus ein Programm mit Close-up beim Empfang, Zauberei am Tisch und einer Show nach dem Hauptgang.",
      },
      {
        type: "heading",
        text: "Ton und Tabuthemen",
        id: "ton",
      },
      {
        type: "paragraph",
        text:
          "Ein wichtiger Teil des Gesprächs ist der gewünschte Ton. Der Anteil an Humor lässt sich anpassen, von zurückhaltend mit feinen Pointen bis zu einem Programm, bei dem viel gelacht wird. Eine Vorstandsgala verlangt etwas anderes als ein runder Geburtstag. Die Zauberkunst bleibt in beiden Fällen dieselbe.",
      },
      {
        type: "paragraph",
        text:
          "Grundsätzlich tabu sind bei Emilian religiöse Witze, Politik, anzüglicher Humor und alles, was auf Kosten einzelner Gäste geht. Dazu kommen Ihre eigenen Tabus. Das kann die Krankheit eines Gastes sein oder eine Trennung in der Familie. Solche Dinge gehören ins Erstgespräch, damit am Abend niemand in eine unangenehme Lage gerät.",
      },
      {
        type: "heading",
        text: "Raum und Technik",
        id: "technik",
      },
      {
        type: "paragraph",
        text:
          "Für Close-up braucht Emilian nichts. Für die Bühnenshow reichen ein Mikrofon und ein paar Meter Platz, den jeder gut sieht. Im Gespräch wird geklärt, ob es vor Ort eine Tonanlage gibt und ob eine Bühne oder eine freie Fläche vorhanden ist. Bei Feiern im Freien kommt die Frage nach einem windgeschützten Platz dazu.",
      },
      {
        type: "paragraph",
        text:
          "Diese Punkte klären sich meist in wenigen Sätzen. Sie haben aber eine große Wirkung: Wenn Ablauf, Raum und Technik vorab besprochen sind, muss am Abend niemand aus Ihrem Kreis etwas organisieren.",
      },
      {
        type: "heading",
        text: "Was Sie vorher wissen sollten",
        id: "vorbereitung",
      },
      {
        type: "paragraph",
        text:
          "Sie müssen nichts ausarbeiten. Ein paar Angaben machen das Gespräch aber deutlich ergiebiger.",
      },
      {
        type: "list",
        items: [
          "Datum, Uhrzeit und Veranstaltungsort, soweit schon bekannt.",
          "Die ungefähre Gästezahl und wer kommt: Kollegen, Kunden, Familie, Kinder.",
          "Den groben Ablauf mit Empfang, Essen und Reden.",
          "Ob der Auftritt eine Überraschung sein soll und wer eingeweiht ist.",
          "Themen, die an diesem Abend nicht vorkommen sollen.",
          "Was es am Ort an Tontechnik und Platz gibt.",
        ],
      },
      {
        type: "callout",
        eyebrow: "Offen ansprechen.",
        text:
          "Wenn Sie parallel andere Künstler anfragen, sagen Sie es im Gespräch einfach. Das ist völlig in Ordnung und hilft bei der Einordnung des Angebots.",
      },
      {
        type: "heading",
        text: "Nach dem Gespräch",
        id: "danach",
      },
      {
        type: "paragraph",
        text:
          "Auf der Grundlage des Telefonats entsteht das schriftliche Angebot. Es nennt einen festen Preis und enthält alles, was besprochen wurde. Der Preis hängt von Format, Dauer und Anfahrt ab. Eine Anfahrt über weitere Strecken steht als eigene Position im Angebot, sodass Sie sehen, was wofür anfällt.",
      },
      {
        type: "paragraph",
        text:
          "Bestätigen Sie das Angebot, folgt ein schriftlicher Vertrag per E-Mail. Er hält Datum, Uhrzeit, Format und Dauer fest, dazu die technischen Anforderungen und die besprochenen Tabuthemen. Was am Telefon vereinbart wurde, steht damit auch auf Papier.",
      },
      {
        type: "paragraph",
        text:
          "Offene Punkte dürfen offen bleiben. Steht die Gästezahl noch nicht fest oder ist der Raum noch nicht gebucht, lässt sich das später ergänzen. Im Erstgespräch ist Zeit für jede Frage, auch für die, die erst während des Telefonats entsteht.",
      },
    ],
    relatedPages: [
      { title: "Termin anfragen", href: "/buchung" },
      { title: "Häufige Fragen", href: "/faq" },
      { title: "Show-Planer", href: "/show-planer" },
    ],
  },
  {
    slug: "hochzeit-close-up-sektempfang-oder-show",
    title: "Zauberer auf der Hochzeit: Close-up beim Sektempfang oder Show am Abend",
    excerpt:
      "Zwei Formate, zwei Aufgaben: wann Close-up beim Sektempfang genügt, wann eine Show am Abend passt und wann sich beides lohnt.",
    category: "Hochzeit",
    tags: [
      "Hochzeitszauberer",
      "Sektempfang",
      "Close-up",
      "Bühnenshow",
      "Hochzeit planen",
    ],
    date: "2026-12-21",
    readTime: "6 Min.",
    words: 730,
    author: EMILIAN,
    cover: "hochzeit-stock",
    sections: [
      {
        type: "paragraph",
        text:
          "Brautpaare stellen bei der Anfrage fast immer dieselbe Frage: lieber Zauberei beim Sektempfang oder eine Show am Abend. Eine allgemeine Antwort gibt es nicht, aber die Entscheidung ist leichter als gedacht. Beide Formate lösen unterschiedliche Aufgaben im Tagesablauf.",
      },
      {
        type: "paragraph",
        text:
          "Emilian Leber tritt auf Hochzeiten in ganz Bayern auf. Er zaubert beim Sektempfang direkt zwischen den Gästen und am Abend als Show für die ganze Gesellschaft. Dieser Beitrag hilft Ihnen, das Passende für Ihre Feier zu finden.",
      },
      {
        type: "heading",
        text: "Close-up beim Sektempfang",
        id: "sektempfang",
      },
      {
        type: "paragraph",
        text:
          "Der Sektempfang ist die längste Wartezeit des Tages. Das Brautpaar ist beim Fotografen, der Saal wird umgebaut, und die Gäste stehen mit einem Glas in der Hand. Auf einer Hochzeit treffen Familien, Freunde und Kollegen aufeinander, die sich oft nicht kennen.",
      },
      {
        type: "paragraph",
        text:
          "Genau dann zaubert Emilian zwischen den Gästen. Close-up heißt: Zauberei direkt bei den Menschen, von Gruppe zu Gruppe, mit Karten, Münzen und geliehenen Gegenständen. Die Gäste müssen nichts können und nichts vorbereiten. Oft halten sie die Karten selbst in der Hand.",
      },
      {
        type: "paragraph",
        text:
          "Die Wirkung geht über die Unterhaltung hinaus. Die Großmutter, der Trauzeuge und die Studienfreunde lachen über dasselbe. Danach kennt man sich. Wer zusammen gestaunt hat, findet beim Essen leichter ins Gespräch.",
      },
      {
        type: "heading",
        text: "Die Show am Abend",
        id: "show",
      },
      {
        type: "paragraph",
        text:
          "Die Show ist ein Auftritt für die ganze Gesellschaft. Sie hat einen festen Platz im Ablauf, zum Beispiel vor dem ersten Tanz. Für ein paar Minuten gibt es im ganzen Raum nur ein Thema. Die Bühnenshow gibt es mit 15, 30 oder 45 Minuten. Auf einer Hochzeit, an der schon Reden und Spiele geplant sind, ist die kurze Fassung oft die richtige.",
      },
      {
        type: "paragraph",
        text:
          "Ein Effekt am Abend ist für das Brautpaar gemacht. Welcher das ist, bleibt bis dahin geheim. Gäste dürfen mit auf die Bühne, niemand muss, und niemand wird vorgeführt.",
      },
      {
        type: "paragraph",
        text:
          "Für die Show braucht es ein Mikrofon und ein paar Meter Platz, den jeder gut sieht. Am Tag selbst ist Emilian früh da und stimmt sich mit dem Veranstaltungsort und dem DJ ab.",
      },
      {
        type: "heading",
        text: "Die Entscheidung in Kürze",
        id: "entscheidung",
      },
      {
        type: "list",
        items: [
          "Close-up passt, wenn es eine lange Pause gibt: Fotos, Umbau, Zeit zwischen den Gängen.",
          "Close-up passt, wenn sich viele Gäste noch nicht kennen.",
          "Die Show passt, wenn Sie einen gemeinsamen Moment für alle wünschen.",
          "Die Show passt, wenn der Abend einen Übergang braucht, etwa vom Essen zum Tanz.",
          "Beides zusammen passt, wenn der Tag lang ist und die Gesellschaft groß.",
        ],
      },
      {
        type: "heading",
        text: "Wann beides sinnvoll ist",
        id: "beides",
      },
      {
        type: "paragraph",
        text:
          "Viele Paare entscheiden sich für die Verbindung: tagsüber nah bei den Gästen, abends der gemeinsame Höhepunkt. Der Ablauf sieht dann zum Beispiel so aus. Während der Fotos zaubert Emilian beim Empfang. Beim Essen kommt er zwischen den Gängen an die Tische, sodass niemand auf den nächsten Teller wartet. Vor dem Tanz folgt ein kurzer Auftritt für alle, mit dem Moment für das Brautpaar.",
      },
      {
        type: "paragraph",
        text:
          "Bei großen Gesellschaften hat das einen praktischen Grund. Close-up erreicht jede Gruppe einzeln und braucht dafür Zeit. Bei vielen Gästen plant Emilian deshalb mehr Zeit ein oder ergänzt eine Show, damit wirklich alle etwas erleben.",
      },
      {
        type: "paragraph",
        text:
          "Zur Einordnung: An einem Tisch bleibt Emilian 5 bis 7 Minuten. In 90 Minuten erreicht er so etwa 50 bis 80 Gäste. Daraus lässt sich im Erstgespräch gut ableiten, wie viel Zeit für Empfang und Essen sinnvoll ist.",
      },
      {
        type: "paragraph",
        text:
          "Bei kleinen Hochzeiten im engen Kreis genügt dagegen oft Close-up allein. Es kommt ohne Mikrofon und ohne Bühne aus, die Wirkung entsteht durch Nähe. Eine Bühnenshow entfaltet sich erst ab etwa 30 Gästen richtig.",
      },
      {
        type: "callout",
        eyebrow: "Überraschung geplant?",
        text:
          "Emilian kann auch als Überraschung für die Gäste oder für das Brautpaar auftreten. Im Erstgespräch wird geklärt, wer eingeweiht ist und wann er dazukommt.",
      },
      {
        type: "heading",
        text: "Feiern im Freien",
        id: "draussen",
      },
      {
        type: "paragraph",
        text:
          "Viele Sektempfänge finden im Garten oder im Hof statt. Für Close-up ist das kein Problem, es funktioniert draußen ohne Einschränkung. Die Show ist im Freien nur bei trockenem Wetter und an einem windgeschützten Platz sinnvoll. In den meisten Fällen findet sie deshalb am Abend im Saal statt.",
      },
      {
        type: "heading",
        text: "So fragen Sie an",
        id: "anfrage",
      },
      {
        type: "paragraph",
        text:
          "Die Samstage im Sommer sind früh vergeben. Fragen Sie am besten einige Monate vorher an. Datum, Ort und Anlass genügen für das Formular. Das Büro Emilian Leber meldet sich innerhalb von 24 Stunden mit einem Termin für das Telefonat.",
      },
      {
        type: "paragraph",
        text:
          "Das Erstgespräch mit Emilian dauert etwa 20 Minuten und ist kostenlos. Sie erzählen von Ihrem Tag, er macht Vorschläge. Hier ist auch Platz für besondere Wünsche, etwa einen Auftritt auf Englisch für Gäste aus dem Ausland. Sie müssen sich vorher nicht auf ein Format festlegen. Danach erhalten Sie ein schriftliches Angebot mit festem Preis.",
      },
    ],
    relatedPages: [
      { title: "Zauberer für die Hochzeit", href: "/hochzeit" },
      { title: "Close-up-Zauberei", href: "/close-up" },
      { title: "Bühnenshow", href: "/buehnenshow" },
    ],
  },
  {
    slug: "buehnenshow-laenge-15-30-45-minuten",
    title: "Bühnenshow mit 15, 30 oder 45 Minuten: Welche Länge zu welchem Abend passt",
    excerpt:
      "Die Bühnenshow von Emilian Leber gibt es in drei Längen. Eine Orientierung, welche Fassung zu Ablauf, Gästen und Raum Ihrer Feier passt.",
    category: "Buchung",
    tags: [
      "Bühnenshow",
      "Showlänge",
      "Zaubershow",
      "Firmenfeier",
      "Abendprogramm",
    ],
    date: "2026-12-27",
    readTime: "6 Min.",
    words: 710,
    author: EMILIAN,
    cover: "stage-show",
    sections: [
      {
        type: "paragraph",
        text:
          "Die Bühnenshow von Emilian Leber ist ein fester Programmpunkt für die ganze Gesellschaft. Es gibt sie in drei Längen: 15, 30 oder 45 Minuten. Die Frage nach der richtigen Länge kommt in fast jedem Erstgespräch. Länger ist dabei nicht automatisch besser. Entscheidend ist, was an dem Abend sonst noch passiert.",
      },
      {
        type: "paragraph",
        text:
          "Jede Länge hat einen eigenen Aufbau mit Spannungsbogen, Humor und Finale. Die kurze Fassung ist also keine gekürzte lange, und die lange ist kein Aneinanderreihen einzelner Kunststücke. Die folgende Einordnung dient als Orientierung für Ihre Planung.",
      },
      {
        type: "heading",
        text: "15 Minuten: der kurze Höhepunkt",
        id: "fuenfzehn",
      },
      {
        type: "paragraph",
        text:
          "Die kurze Fassung passt zu Abenden, die schon gut gefüllt sind. Das gilt für viele Hochzeiten mit Reden, Spielen und erstem Tanz. Es gilt auch für Feiern ohne festen Ablauf wie ein Sommerfest, bei dem die Gäste nur für einen Moment zusammenkommen.",
      },
      {
        type: "paragraph",
        text:
          "In 15 Minuten bündelt die Show die Aufmerksamkeit des Raums und setzt einen klaren Punkt. Sie lässt sich gut mit Close-up verbinden. Dann erleben die Gäste die Zauberei erst aus der Nähe und später noch einmal gemeinsam.",
      },
      {
        type: "heading",
        text: "30 Minuten: die Mitte für die meisten Feiern",
        id: "dreissig",
      },
      {
        type: "paragraph",
        text:
          "Eine halbe Stunde ist lang genug für einen vollständigen Bogen und kurz genug für jeden Zeitplan. Sie passt zu Firmenfeiern und Weihnachtsfeiern, bei denen die Show der eine Programmpunkt des Abends ist. Ein bewährter Platz liegt zwischen Rede und Buffet oder nach dem Hauptgang.",
      },
      {
        type: "paragraph",
        text: "Der Aufbau der 30 Minuten sieht so aus:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Minute 1 bis 3: der Einstieg, der die Aufmerksamkeit holt.",
          "Minute 4 bis 8: ein Mentalstück mit Beteiligung des Publikums.",
          "Minute 9 bis 18: eine Kartenfolge mit Humor.",
          "Minute 19 bis 25: Mentalmagie mit dem ganzen Saal.",
          "Die letzten 5 Minuten: das Finale.",
        ],
      },
      {
        type: "paragraph",
        text:
          "Pro Show werden 5 bis 10 Gäste eingebunden, immer freiwillig. Niemand wird vorgeführt. Wer nicht mitmachen möchte, schaut zu.",
      },
      {
        type: "heading",
        text: "45 Minuten: wenn die Show der Abend ist",
        id: "fuenfundvierzig",
      },
      {
        type: "paragraph",
        text:
          "Die lange Fassung braucht einen Rahmen, der sie trägt. Die Gäste sollten sitzen, gut sehen und gut hören. Sie passt zu Galas, Jubiläen und Abenden, an denen sonst wenig Programm geplant ist und die Show im Mittelpunkt stehen darf.",
      },
      {
        type: "paragraph",
        text:
          "Weniger geeignet ist sie, wenn danach noch mehrere Reden folgen oder das Essen wartet. Dann ist eine kürzere Fassung die bessere Wahl. Bei Vorstandsessen und Galas kommt oft der Wunsch dazu, Inhalte aus dem Haus einzubauen. Auch das wird vorab besprochen.",
      },
      {
        type: "paragraph",
        text:
          "Unabhängig von der Länge lässt sich der Ton einstellen. Die Bandbreite reicht von zurückhaltend mit feinen Pointen bis zu einem Programm, bei dem das Publikum durchgehend lacht. Eine längere Show ist also nicht automatisch die lautere.",
      },
      {
        type: "heading",
        text: "Was die Entscheidung beeinflusst",
        id: "kriterien",
      },
      {
        type: "list",
        items: [
          "Der Ablauf: Wie viele Reden und Programmpunkte gibt es schon?",
          "Die Sitzordnung: Können alle gemeinsam in eine Richtung schauen?",
          "Die Gästezahl: Die Bühnenshow funktioniert ab etwa 30 Gästen.",
          "Der Ort: Im Freien ist die Show nur bei trockenem Wetter und in geschützter Lage sinnvoll.",
          "Das Zusammenspiel: Gibt es zusätzlich Close-up beim Empfang?",
        ],
      },
      {
        type: "callout",
        eyebrow: "Faustregel.",
        text:
          "Je voller das Programm, desto kürzer die Show. Im Zweifel ist die kürzere Fassung mit Close-up beim Empfang die sichere Wahl.",
      },
      {
        type: "heading",
        text: "Technik: für alle Längen gleich",
        id: "technik",
      },
      {
        type: "paragraph",
        text:
          "Die Anforderungen ändern sich mit der Länge nicht. Die Bühne sollte mindestens 2 mal 1,5 Meter groß sein, mit freier Sicht für das Publikum. Ohne Bühne genügt eine markierte Fläche im Saal. Ab etwa 80 Gästen braucht es ein Mikrofon. Emilian bringt ein eigenes Headset mit, falls vor Ort nichts Passendes vorhanden ist.",
      },
      {
        type: "paragraph",
        text:
          "Für den Ton genügt eine vorhandene Anlage mit XLR- oder Klinkeneingang. Die Musik bringt Emilian mit. In größeren Sälen läuft der Ton über den Tontechniker des Hauses. Mit guter Tontechnik sind auch mehr als 500 Gäste möglich.",
      },
      {
        type: "paragraph",
        text:
          "Beim Licht reicht ein Scheinwerfer von vorn. Für die Höhepunkte sind ein abgedunkelter Saal und ein zentraler Scheinwerfer ideal. Für Aufbau und Tonprobe plant Emilian je 30 Minuten ein und ist etwa eine Stunde vor Showbeginn am Veranstaltungsort.",
      },
      {
        type: "heading",
        text: "Die Länge wird im Erstgespräch festgelegt",
        id: "erstgespraech",
      },
      {
        type: "paragraph",
        text:
          "Sie müssen die Entscheidung nicht allein treffen. Die Anfrage läuft über das Formular, das Büro Emilian Leber meldet sich innerhalb von 24 Stunden. Im Erstgespräch am Telefon, etwa 20 Minuten lang und kostenlos, fragt Emilian nach Ablauf, Raum und Gästen und schlägt eine Länge vor.",
      },
      {
        type: "paragraph",
        text:
          "Danach erhalten Sie ein schriftliches Angebot mit festem Preis. Format und Dauer stehen dort ausdrücklich. So wissen alle Beteiligten, von der Küche bis zum Tontechniker, womit sie am Abend rechnen können.",
      },
    ],
    relatedPages: [
      { title: "Bühnenshow", href: "/buehnenshow" },
      { title: "Zauberer für Firmenfeiern", href: "/firmenfeiern" },
      { title: "Show-Planer", href: "/show-planer" },
    ],
  },

  // ── Bestand, 12/2026 in die dritte Person umgeschrieben ──
  {
    slug: "zauberer-fuer-hochzeit-auswaehlen",
    title: "Zauberer für die Hochzeit auswählen: Worauf es ankommt",
    excerpt:
      "Sektempfang, Dinner oder nach dem Essen: Bei einem Hochzeitszauberer entscheidet der Zeitpunkt. Erfahrungen aus über 100 Hochzeiten.",
    category: "Hochzeit",
    tags: [
      "Hochzeitszauberer",
      "Sektempfang",
      "Close-up",
      "Hochzeit planen",
      "Wedding Entertainment",
    ],
    date: "2026-05-12",
    readTime: "3 Min.",
    words: 480,
    author: EMILIAN,
    cover: "wedding-magic",
    featured: true,
    sections: [
      {
        type: "paragraph",
        text:
          "Viele Brautpaare fragen halb interessiert und halb skeptisch, was ein Zauberer auf einer Hochzeit eigentlich macht. Die Antwort ist einfach: Er überbrückt die Zeit, in der sich die Gäste noch nicht kennen. Emilian Leber hat auf über 100 Hochzeiten gezaubert und dabei gelernt, dass die Entscheidung weniger vom Stil abhängt als vom Zeitpunkt.",
      },
      {
        type: "paragraph",
        text:
          "Eine Hochzeit hat drei lange Wartezeiten. Das sind der Sektempfang nach der Trauung, die Zeit zwischen den Gängen und die Stunde vor dem Hochzeitstanz. In diesen Phasen entscheidet sich oft, wie die Gäste den Tag in Erinnerung behalten.",
      },
      {
        type: "heading",
        text: "Drei Zeitpunkte, drei Formate",
        id: "drei-slots",
      },
      {
        type: "paragraph",
        text:
          "Beim Sektempfang passt Close-up, also Zauberei direkt bei den Gästen. Emilian geht von Gruppe zu Gruppe, auch zu denen, die noch verlegen herumstehen. Nach etwa drei Minuten haben die Tante aus Hamburg und der Trauzeuge aus Augsburg ein gemeinsames Thema.",
      },
      {
        type: "paragraph",
        text:
          "Beim Dinner zaubert Emilian von Tisch zu Tisch. Er kommt, wenn die Vorspeise abgeräumt ist und das Hauptgericht noch in der Küche steht. Pro Tisch sind es fünf bis sieben Minuten. Die Wartezeit fällt den Gästen kaum auf, weil sie zum Programm geworden ist.",
      },
      {
        type: "paragraph",
        text:
          "Nach dem Dinner eignet sich eine Bühnenshow als Überraschung. Das Brautpaar weiß davon, die Gäste nicht. Die Show dauert 15, 30 oder 45 Minuten, verbindet Zauberei mit Humor und leitet zum Tanzen über. Für viele Gäste ist das einer der emotionalen Höhepunkte des Abends.",
      },
      {
        type: "quote",
        text:
          "Emilian hat das Publikum mit Witz und Charme gut unterhalten und konnte dabei die Gäste für sich gewinnen. Ein wirklich schöner Programmpunkt für eine Hochzeitsfeier.",
        attribution: "Daniela Pöllinger, Hochzeitsplanerin (Google-Rezension)",
      },
      {
        type: "heading",
        text: "Was Sie beim Auswählen prüfen sollten",
        id: "auswahl",
      },
      {
        type: "list",
        items: [
          "Referenzvideos von echten Hochzeiten, nicht nur Ausschnitte aus einer Theatershow.",
          "Eine Sprechprobe. Auf einer Hochzeit trägt die Stimme den Auftritt genauso wie die Zauberei.",
          "Frühe Buchung. Beliebte Termine zwischen Mai und September sind oft schon im Vorjahr vergeben.",
          "Ein klares Konzept, welches Format zu welchem Zeitpunkt passt. Es muss nicht alles auf einmal sein.",
          "Schriftlich festgehaltene Dauer der Show, Aufbauzeit und technische Anforderungen.",
        ],
      },
      {
        type: "callout",
        eyebrow: "Faustregel.",
        text:
          "Mehr als drei Zeitpunkte an einem Tag sind selten gut durchdacht. Wählen Sie einen Hauptzeitpunkt und ergänzen Sie höchstens einen zweiten als Akzent.",
      },
      {
        type: "heading",
        text: "Die häufigsten drei Fehler",
        id: "fehler",
      },
      {
        type: "paragraph",
        text:
          "Der erste Fehler: Der Zauberer wird als Lückenfüller gebucht und nicht als eigener Programmpunkt. Der zweite: Die Show ist zu spät eingeplant, wenn die Gäste vom Sekt schon müde sind. Der dritte: Statt eines Profis wird der Trauzeuge gefragt, und der Auftritt gerät zum Klischee.",
      },
      {
        type: "paragraph",
        text:
          "Eine Hochzeit lässt sich nicht wiederholen, deshalb lohnt sich Erfahrung. Was ein Auftritt kostet, hängt von Format, Dauer, Gästezahl, Anfahrt und Termin ab. Viele Gäste sprechen am nächsten Tag vor allem über das gemeinsame Staunen.",
      },
      {
        type: "paragraph",
        text:
          "Wenn Sie unsicher sind, schicken Sie Datum und Veranstaltungsort über das Formular. Das Büro Emilian Leber meldet sich innerhalb von 24 Stunden. Im Erstgespräch am Telefon, etwa 20 Minuten lang und kostenlos, klärt Emilian mit Ihnen, welcher Zeitpunkt zu Ihrer Hochzeit passt. Danach erhalten Sie ein schriftliches Angebot mit festem Preis.",
      },
    ],
  },
  {
    slug: "magie-anteil-firmenfeier",
    title: "Welcher Magie-Anteil passt zur Firmenfeier?",
    excerpt:
      "Vorstandsdinner und Weihnachtsfeier für die Belegschaft brauchen unterschiedlich viel Zauberei. Eine Orientierung nach Anlass und Gästezahl.",
    category: "Firmenfeiern",
    tags: [
      "Firmenfeier",
      "Corporate Entertainment",
      "Vorstandsdinner",
      "Weihnachtsfeier",
      "B2B Magier",
    ],
    date: "2026-05-08",
    readTime: "3 Min.",
    words: 380,
    author: EMILIAN,
    cover: "firmenfeier",
    featured: false,
    sections: [
      {
        type: "paragraph",
        text:
          "Wer Firmenveranstaltungen plant, fragt Emilian Leber oft, wie viel Zauberei eigentlich genug ist. Die Frage klingt banal, dahinter steckt aber eine berechtigte Sorge. Zu wenig wirkt wie ein Lückenfüller, zu viel kann albern wirken.",
      },
      {
        type: "paragraph",
        text:
          "Eine Minutenangabe allein beantwortet das nicht. Die richtige Menge ergibt sich aus dem Anlass.",
      },
      {
        type: "heading",
        text: "Vier Formate, vier Dosierungen",
        id: "vier-formate",
      },
      {
        type: "paragraph",
        text:
          "Vorstandsdinner mit zwölf Gästen: zwei kurze Auftritte am Tisch, jeweils etwa drei Minuten. Mehr braucht es nicht. Hier zählt die Wirkung aus nächster Nähe. Ein guter Auftritt am Tisch lenkt die Aufmerksamkeit von der Quartalspräsentation weg und gibt dem Dinner eine Pause.",
      },
      {
        type: "paragraph",
        text:
          "Kundenabend mit 80 Personen: Close-up beim Empfang und eine Bühnenshow von 15, 30 oder 45 Minuten nach dem Hauptgang. Das ist die klassische Dosierung. Sie bewährt sich, weil die Gäste erst Zeit für Gespräche haben und danach ein gemeinsames Programm erleben.",
      },
      {
        type: "paragraph",
        text:
          "Incentive-Reise mit dem Team: Emilian zaubert den ganzen Abend über von Gruppe zu Gruppe, ein Bühnenprogramm gibt es nicht. Niemand muss still sitzen. Die Zauberei läuft im Hintergrund und kommt irgendwann an jeden Tisch.",
      },
      {
        type: "paragraph",
        text:
          "Weihnachtsfeier mit 300 Gästen: eine Bühnenshow von 30 oder 45 Minuten als klarer Höhepunkt. Bei dieser Größe wirkt vor allem ein gemeinsames Erlebnis. Close-up würde an einem Abend zu wenige Gäste erreichen.",
      },
      {
        type: "quote",
        text:
          "Die Agenturgruppe Wächter aus München bedankt sich vielmals bei Emilian, der rund 200 geladene Gäste eines Bayerischen Versicherungsunternehmens mit einer eigens entwickelten Zaubertrickshow in einem inszenierten Magic Camp begeistert hat - es war einfach Mega!",
        attribution: "Jan von Lehmann, Agenturgruppe Wächter, München (Google-Rezension)",
      },
      {
        type: "heading",
        text: "Was Zauberei auf einer Firmenfeier bewirkt",
        id: "wirkung",
      },
      {
        type: "list",
        items: [
          "Sie lockert die Stimmung, ohne den Rahmen zu sprengen.",
          "Sie gibt Gesprächsstoff über Hierarchien hinweg.",
          "Sie bereitet dem Hauptredner ein aufmerksames Publikum.",
          "Sie lässt die Wartezeit zwischen den Gängen kürzer wirken.",
          "Sie lässt sich an jede Branche anpassen.",
        ],
      },
      {
        type: "callout",
        eyebrow: "Faustregel.",
        text:
          "Je formeller der Anlass, desto kürzer und genauer geplant sind die Auftritte. Je lockerer der Abend, desto länger darf gezaubert werden.",
      },
      {
        type: "paragraph",
        text:
          "Eine Steuerberatungskanzlei in Frankfurt bekommt von Emilian nicht denselben Auftritt wie das Sommerfest eines Berliner Start-ups. Humor, Pointen und Tempo stimmt er auf den Anlass ab.",
      },
      {
        type: "paragraph",
        text:
          "Wenn Sie eine Firmenfeier planen, lohnt es sich, die Frage nach der Dosierung früh zu klären, noch vor Datum und Veranstaltungsort. Im Erstgespräch am Telefon schlägt Emilian eine passende Aufteilung vor. Danach erhalten Sie ein schriftliches Angebot mit festem Preis.",
      },
    ],
  },
  {
    slug: "magic-dinner-was-steckt-dahinter",
    title: "Magic Dinner: Was steckt dahinter?",
    excerpt:
      "Das Magic Dinner verbindet ein Drei-Gang-Menü mit Zauberei am Tisch. Wie der Abend im Restaurant Wald & Wiese in Sinzing aufgebaut ist.",
    category: "Magic Dinner",
    tags: [
      "Magic Dinner",
      "Dinner Show",
      "Tisch-zu-Tisch",
      "Restaurant Event",
      "Wald & Wiese",
    ],
    date: "2026-05-03",
    readTime: "3 Min.",
    words: 430,
    author: EMILIAN,
    cover: "dinner",
    featured: false,
    sections: [
      {
        type: "paragraph",
        text:
          "Magic Dinner klingt zunächst nach einem Modewort: ein Restaurant, ein Drei-Gang-Menü und dazwischen etwas Zauberei. Tatsächlich ist der Abend genau durchgeplant. Das Magic Dinner ist Emilian Lebers eigenes Dinner im Restaurant Wald & Wiese in Sinzing bei Regensburg.",
      },
      {
        type: "paragraph",
        text:
          "Das Besondere liegt weniger in den einzelnen Kunststücken als im Umgang mit der Wartezeit.",
      },
      {
        type: "heading",
        text: "Wartezeit als Bühne",
        id: "wartezeit",
      },
      {
        type: "paragraph",
        text:
          "Zwischen Vorspeise und Hauptgang vergehen in einem Restaurant üblicherweise zwölf bis achtzehn Minuten. In dieser Zeit unterhalten sich die Gäste, schauen aufs Handy oder essen Brot. Beim Magic Dinner wird genau diese Wartezeit zum Programm.",
      },
      {
        type: "paragraph",
        text:
          "Emilian kommt an jeden Tisch einzeln und bleibt sechs bis acht Minuten. Er wiederholt nichts, jedes Kunststück ist an einem Abend nur einmal zu sehen. Danach fragen sich die Tische gegenseitig, was er bei den anderen gezeigt hat. So kommen auch Gäste ins Gespräch, die sich vorher nicht kannten.",
      },
      {
        type: "heading",
        text: "Was die Gäste erleben",
        id: "erlebnis",
      },
      {
        type: "list",
        items: [
          "Eine Karte verschwindet in den Händen des Gastes, nicht in denen des Zauberers.",
          "Ein geliehener Ring taucht in einem geschlossenen Beutel auf.",
          "Eine Münze wandert durch die feste Tischplatte.",
          "Ein Gedanke wird vorhergesagt, bevor der Gast ihn gefasst hat.",
        ],
      },
      {
        type: "paragraph",
        text:
          "Die Zauberei findet nicht auf einer Bühne in fünfzehn Metern Entfernung statt. Sie geschieht dreißig Zentimeter vor dem Gesicht des Gastes und oft in seinen eigenen Händen. Diese Nähe unterscheidet das Magic Dinner von einer Bühnenshow.",
      },
      {
        type: "quote",
        text:
          "vielen Dank für den gelungenen Abend bei unserem Magic Dinner im Wald & Wiese. Die Show war professionell, unterhaltsam und bei unseren Gästen durchweg sehr gut angekommen.",
        attribution: "Restaurant-Partner, Magic Dinner (ProvenExpert)",
      },
      {
        type: "heading",
        text: "Warum das Format zum Restaurant passt",
        id: "restaurants",
      },
      {
        type: "paragraph",
        text:
          "Für ein Restaurant ist die Wartezeit zwischen den Gängen sonst eine Schwachstelle. Beim Magic Dinner ist sie der Kern des Abends. Die Gäste bleiben länger, bestellen mehr Getränke und kommen häufig wieder.",
      },
      {
        type: "paragraph",
        text:
          "Emilian arbeitet seit Jahren mit dem Restaurant Wald & Wiese in Sinzing bei Regensburg zusammen. Über zwei Jahre hinweg haben beide Seiten den Ablauf dort verfeinert. Der Abend dauert etwa vier Stunden und umfasst ein Drei-Gang-Menü. Jede Pause zwischen den Gängen ist eingeplant.",
      },
      {
        type: "heading",
        text: "Für wen sich das Magic Dinner eignet",
        id: "zielgruppe",
      },
      {
        type: "paragraph",
        text:
          "Das Magic Dinner eignet sich für Firmen, die Kunden einen besonderen Abend bieten möchten. Hochzeitsgesellschaften geben ihrem Dinner damit einen roten Faden. Private Gruppen feiern so einen Geburtstag oder ein Jubiläum, und auch Eventagenturen fragen das Format für ihre Kunden an.",
      },
      {
        type: "callout",
        eyebrow: "Was das Magic Dinner nicht ist.",
        text:
          "Es ist keine Bühnenshow im Restaurant und keine Aneinanderreihung von Tricks. Der Abend ist so aufgebaut, dass Essen, Wartezeit und Zauberei zusammengehören.",
      },
      {
        type: "paragraph",
        text:
          "Viele Gäste kommen ein zweites Mal. Für Emilian ist das die verlässlichste Rückmeldung zu einem Abend.",
      },
    ],
  },
  {
    slug: "fuenf-dinge-zauberer-buchung",
    title: "Zauberer buchen: 5 Dinge, die Sie vorher wissen sollten",
    excerpt:
      "Fünf Punkte entscheiden darüber, ob die Buchung eines Zauberers gelingt. Erfahrungswerte aus über 200 Veranstaltungen, in sinnvoller Reihenfolge.",
    category: "Buchung",
    tags: [
      "Zauberer buchen",
      "Event-Tipps",
      "Buchung",
      "Vertrag",
      "Eventplanung",
    ],
    date: "2026-04-28",
    readTime: "3 Min.",
    words: 430,
    author: EMILIAN,
    cover: "magic",
    featured: false,
    sections: [
      {
        type: "paragraph",
        text:
          "Die häufigste Frage bei einer Buchung ist die nach dem Preis. Sie ist verständlich, aber nicht die wichtigste. Wer einen Zauberer allein nach dem Preis auswählt, muss im ungünstigen Fall später noch einmal suchen, weil der erste Auftritt nicht zum Anlass gepasst hat.",
      },
      {
        type: "paragraph",
        text:
          "Die folgenden fünf Punkte stammen aus Emilian Lebers Erfahrung mit über 200 Veranstaltungen. Sie stehen in der Reihenfolge, in der Sie sie am besten prüfen.",
      },
      {
        type: "heading",
        text: "Eins: Anlass vor Künstler",
        id: "anlass",
      },
      {
        type: "paragraph",
        text:
          "Legen Sie den Anlass fest, bevor Sie die erste Anfrage schicken. Ein Sektempfang bei einer Hochzeit, eine Weihnachtsfeier mit dem Vorstand und ein Geburtstag im Restaurant stellen ganz unterschiedliche Anforderungen. Ein guter Zauberer fragt schon in seiner ersten Antwort danach. Fehlt diese Frage, ist Vorsicht angebracht.",
      },
      {
        type: "heading",
        text: "Zwei: Referenzvideo statt Showreel",
        id: "referenzen",
      },
      {
        type: "paragraph",
        text:
          "Ein Showreel zeigt die besten halben Sekunden, sauber geschnitten. Fragen Sie zusätzlich nach einem ungeschnittenen Mitschnitt von etwa sechs Minuten von einer echten Veranstaltung. Wer regelmäßig auftritt, hat in der Regel einen.",
      },
      {
        type: "heading",
        text: "Drei: Technik und Aufbauzeit klären",
        id: "tech",
      },
      {
        type: "list",
        items: [
          "Wie viele Quadratmeter Bühnenfläche werden benötigt?",
          "Wie viele Stromanschlüsse?",
          "Wie viel Zeit braucht es für Aufbau und Tonprobe?",
          "Welcher Tonkanal und welches Mikrofon werden gebraucht?",
          "Gibt es die technischen Anforderungen schriftlich oder nur mündlich?",
        ],
      },
      {
        type: "paragraph",
        text:
          "Wer regelmäßig auf größeren Veranstaltungen auftritt, kann seine technischen Anforderungen schriftlich vorlegen. Bei kurzen Auftritten am Tisch spielt das kaum eine Rolle, bei einer Bühnenshow dagegen schon.",
      },
      {
        type: "heading",
        text: "Vier: Das Programm schriftlich festhalten",
        id: "vertrag",
      },
      {
        type: "paragraph",
        text:
          "In einen Auftrittsvertrag gehören Datum, Ort, Dauer der Show, Zeitpunkt im Programm, Honorar, Anreise und eine Stornoregelung. Mündliche Absprachen können bei guten Künstlern funktionieren, geben Ihnen aber keine Sicherheit. Bestehen Sie auf der Schriftform.",
      },
      {
        type: "heading",
        text: "Fünf: Ein Erstgespräch vor dem Vertrag",
        id: "vorgespraech",
      },
      {
        type: "paragraph",
        text:
          "Zwanzig Minuten am Telefon genügen. Sie erfahren, was für ein Mensch der Künstler ist, und er erfährt, ob der Anlass zu ihm passt. Buchen Sie nicht allein nach E-Mail-Kontakt. Der Auftritt findet vor Ihren Gästen statt, also sollten Sie wissen, wer dort steht. Bei Emilian ist dieses Erstgespräch kostenlos, danach folgt ein schriftliches Angebot mit festem Preis.",
      },
      {
        type: "callout",
        eyebrow: "Warnsignal.",
        text:
          "Kommt innerhalb von 30 Sekunden ein Pauschalangebot, ohne dass jemand nach Anlass, Gästezahl oder Veranstaltungsort gefragt hat, wurde Ihre Anfrage vermutlich nicht gelesen.",
      },
      {
        type: "quote",
        text:
          "Ich durfte eine Hochzeit planen, bei der Emilian als Zauberer aufgetreten ist – und es war wirklich großartig! Er hat sich auf unsere Idee eingelassen, den Bräutigam zu überraschen, und mit viel Charme und Witz mitgespielt.",
        attribution: "Katrin Raß, Hochzeitsplanerin (Google-Rezension)",
      },
      {
        type: "paragraph",
        text:
          "Wenn Sie diese fünf Punkte der Reihe nach durchgehen, treffen Sie in aller Regel eine gute Wahl. Was dann noch schiefgehen kann, etwa das Wetter, liegt nicht mehr in Ihrer Hand.",
      },
    ],
  },
  {
    slug: "hinter-den-kulissen-buehnenshow",
    title: "Hinter den Kulissen einer Bühnenshow",
    excerpt:
      "Was zwischen Tonprobe und Schlussapplaus passiert und warum die zwanzig Minuten vor dem Auftritt für Emilian Leber so wichtig sind.",
    category: "Hinter den Kulissen",
    tags: [
      "Bühnenshow",
      "Behind the Scenes",
      "Show-Aufbau",
      "Theater",
    ],
    date: "2026-04-15",
    readTime: "3 Min.",
    words: 440,
    author: EMILIAN,
    cover: "buehne-dpsg",
    featured: false,
    sections: [
      {
        type: "paragraph",
        text:
          "Eine Bühnenshow beginnt nicht erst, wenn das Licht ausgeht. Sie beginnt sechs Stunden vorher. Dann betritt Emilian Leber die Bühne zum ersten Mal und prüft, wo das Publikum sitzen wird, wie das Licht fällt und wo es tote Winkel gibt.",
      },
      {
        type: "paragraph",
        text:
          "Ein großer Teil der Arbeit geschieht in dieser stillen Phase. Das Publikum sieht davon nichts, aber jede Pointe hängt davon ab.",
      },
      {
        type: "heading",
        text: "Aufbau: Drei Stunden, die niemand sieht",
        id: "aufbau",
      },
      {
        type: "paragraph",
        text:
          "Zuerst kommen die Koffer herein, dann prüft Emilian die Requisiten und richtet den Tisch aus. Er testet das Stroboskop und spricht das Mikrofon ein. Es folgen die Tonprobe mit dem Tontechniker und der Durchgang der Lichtwechsel mit dem Lichttechniker. Wasser, Mikrofonablage und Stuhl bekommen ihren festen Platz. Fehlt eines dieser Elemente, gerät die Show an dieser Stelle ins Stocken.",
      },
      {
        type: "heading",
        text: "Garderobe: Die letzten zwanzig Minuten",
        id: "garderobe",
      },
      {
        type: "paragraph",
        text:
          "In der Garderobe passiert, was kein Zuschauer sieht. Emilian atmet ruhig, stellt sich den Ablauf vor und geht den ersten Satz dreimal still durch. Er sucht den Punkt, an dem er an diesem Abend stehen wird. Diese zwanzig Minuten entscheiden, ob er auf der Bühne präsent ist oder nervös.",
      },
      {
        type: "paragraph",
        text:
          "Nach seiner Erfahrung sind zwanzig Minuten Stille vor der Show mehr wert als zwei Stunden Probe.",
      },
      {
        type: "heading",
        text: "Dramaturgie: Die Spannungskurve",
        id: "dramaturgie",
      },
      {
        type: "paragraph",
        text:
          "Jede gute Show folgt einer Kurve. Der erste Effekt ist schnell und einfach und dient zum Aufwärmen. Der zweite ist humorvoll und stellt die Verbindung zum Publikum her. In der Mitte steht ein längerer Effekt, der Konzentration verlangt. Am Ende kommt das Stück, an das sich alle erinnern. Ohne diese Planung entsteht nur eine Folge von Tricks. Bei einer Show von 30 Minuten sieht die Kurve etwa so aus:",
      },
      {
        type: "list",
        items: [
          "Minute 1 bis 4: Eisbrecher. Das Publikum lacht zum ersten Mal.",
          "Minute 5 bis 12: Aufbau. Vertrauen entsteht.",
          "Minute 13 bis 22: Mittelteil mit dem längsten Effekt der Show.",
          "Minute 23 bis 30: Finale. Das Stück, das in Erinnerung bleibt.",
        ],
      },
      {
        type: "heading",
        text: "Nach der Show: Die unsichtbaren zwei Stunden",
        id: "nachher",
      },
      {
        type: "paragraph",
        text:
          "Nach dem Applaus geht das Publikum, und für Emilian folgen noch zwei Stunden mit Abbau, Rückblick und Notizen. Er hält fest, was gut funktioniert hat. Er notiert, wo das Publikum still blieb, obwohl er ein Lachen erwartet hatte, und welche Pointe an diesem Abend zum ersten Mal gezündet hat. Jede Show liefert Material für die nächste.",
      },
      {
        type: "callout",
        eyebrow: "Gut zu wissen.",
        text:
          "Was auf der Bühne mühelos aussieht, ist das Ergebnis von sehr vielen Stunden, in denen es alles andere als mühelos war.",
      },
      {
        type: "paragraph",
        text:
          "Wer eine Show bucht, bekommt deshalb mehr als die Minuten auf der Bühne. Dazu gehören alle Stunden davor und danach. Darin liegt der Unterschied zwischen einem Hobbyzauberer und einem Profi auf der Bühne. Beim Aufbau schaut Emilian deshalb nicht auf die Uhr.",
      },
    ],
  },
  {
    slug: "was-ist-mentalmagie",
    title: "Was ist Mentalmagie?",
    excerpt:
      "Mentalmagie verlegt das Wunder von den Händen in den Kopf des Zuschauers. Wie das funktioniert und warum es länger im Gedächtnis bleibt.",
    category: "Hintergrund",
    tags: [
      "Mentalmagie",
      "Mentalist",
      "Comedy-Magie",
      "Show-Format",
      "Bühnenpsychologie",
    ],
    date: "2026-03-22",
    readTime: "2 Min.",
    words: 300,
    author: EMILIAN,
    cover: "haende",
    featured: false,
    sections: [
      {
        type: "paragraph",
        text:
          "Auf die Frage, was Mentalmagie ist, hört Emilian fast immer dieselbe Antwort: so ein Gedankenleser-Ding. Das stimmt zur Hälfte. Mentalmagie ist die Form der Zauberkunst, bei der das Wunder im Kopf des Zuschauers passiert und nicht in den Händen des Künstlers.",
      },
      {
        type: "paragraph",
        text:
          "Diese Verlagerung ist der Grund, warum Mentaleffekte länger in Erinnerung bleiben als eine Kartenroutine.",
      },
      {
        type: "heading",
        text: "Was Mentalmagie unterscheidet",
        id: "unterschied",
      },
      {
        type: "paragraph",
        text:
          "Klassische Zauberei zeigt eine sichtbare Veränderung. Eine Karte wird zu einer anderen, eine Münze verschwindet, ein Tuch wird zum Vogel. Mentalmagie zeigt nichts dergleichen. Sie stellt eine Behauptung auf und beweist sie anschließend.",
      },
      {
        type: "paragraph",
        text:
          "Ein Beispiel: Emilian nennt ein Wort, bevor sich ein Gast für eines entscheidet. Der Gast schreibt sein Wort auf, und es ist dasselbe. Es gibt keine sichtbare Bewegung und keinen Handgriff, den man hätte beobachten können. Deshalb wirkt ein solcher Effekt unheimlicher als ein Kartenkunststück.",
      },
      {
        type: "quote",
        text:
          "Besonders der Wikipedia-Trick war einfach unglaublich – so etwas haben wir noch nie gesehen!",
        attribution: "Claudi Roehrl, Magic Dinner (Google-Rezension)",
      },
      {
        type: "heading",
        text: "Warum es gerade auf Bühnen so gut funktioniert",
        id: "buehne",
      },
      {
        type: "paragraph",
        text:
          "Auf einer großen Bühne gehen kleine Effekte verloren. Eine Münzroutine sieht in Reihe zwanzig niemand mehr. Ein Mentaleffekt, bei dem ein Zuschauer auf die Bühne kommt und sich einen Gedanken vorhersagen lässt, funktioniert dagegen für tausend Menschen gleichzeitig.",
      },
      {
        type: "paragraph",
        text:
          "Deshalb ist Mentalmagie in einer Bühnenshow ein fester Baustein. Die Comedy-Elemente sorgen für das Lachen, die Mentaleffekte für die Stille im Saal. Eine gute Show braucht beides.",
      },
      {
        type: "heading",
        text: "Die Drei-Effekt-Regel",
        id: "regel",
      },
      {
        type: "list",
        items: [
          "Ein Mentaleffekt mit einem Zuschauer auf der Bühne.",
          "Ein Mentaleffekt mit dem gesamten Publikum gleichzeitig.",
          "Ein Mentaleffekt als Finale, das in Erinnerung bleibt.",
        ],
      },
      {
        type: "callout",
        eyebrow: "Achtung.",
        text:
          "Mentalmagie ohne Comedy wird schnell unheimlich. Mit Comedy bleibt sie verblüffend und zugleich menschlich. Auf die Mischung kommt es an.",
      },
      {
        type: "paragraph",
        text:
          "Wer einmal ein gutes Mentalprogramm erlebt hat, spricht oft noch Wochen später darüber. Diese Wirkung braucht eine Bühnenshow, denn ein Lacher ist schnell vorbei, während das Staunen länger anhält.",
      },
    ],
  },
  {
    slug: "comedy-zauberei-wo-witz-reinkommt",
    title: "Comedy-Zauberei: wo der Witz reinkommt",
    excerpt:
      "Eine Pointe trifft anders als ein Trick. Wo der Humor in einer Zauberroutine entsteht und woran Comedy-Zauberei am häufigsten scheitert.",
    category: "Hintergrund",
    tags: [
      "Comedy-Zauberei",
      "Stand-Up",
      "Bühnenhumor",
      "Showpsychologie",
      "Comedy Magic",
    ],
    date: "2026-02-26",
    readTime: "2 Min.",
    words: 340,
    author: EMILIAN,
    cover: "audience",
    featured: false,
    sections: [
      {
        type: "paragraph",
        text:
          "Comedy-Zauberei klingt nach einem Genre, ist aber ein Handwerk. Es ist das schwierigste der Zauberkunst, schwieriger als Fingerfertigkeit oder ein Mentalprogramm. Wer auf der Bühne gleichzeitig zaubern und Lacher erzeugen will, muss zwei Dinge auf einmal beherrschen.",
      },
      {
        type: "heading",
        text: "Wo der Witz wirklich entsteht",
        id: "witz",
      },
      {
        type: "paragraph",
        text:
          "Der Witz entsteht weder im Trick noch in der geschriebenen Pointe. Er entsteht in der Reaktion auf etwas Unerwartetes. Kommt ein Zuschauer auf die Bühne, bringt er etwas Eigenes mit: eine Bemerkung, ein Lachen oder einen Versprecher. Wenn Emilian darauf eingeht, entsteht der echte Lacher. Das geprobte Material ist dafür nur das Fundament.",
      },
      {
        type: "paragraph",
        text:
          "Der größte Lacher eines Abends kommt nach Emilians Erfahrung nie aus dem geschriebenen Text. Er kommt aus der Pause danach.",
      },
      {
        type: "heading",
        text: "Drei Arten von Humor in der Show",
        id: "arten",
      },
      {
        type: "paragraph",
        text:
          "Die erste Art ist Status-Comedy. Der Zauberer macht sich selbst klein, und das Publikum darf schlauer sein. Das funktioniert immer. Die zweite ist Beobachtungs-Comedy: Der Zauberer kommentiert, was im Raum geschieht. Dafür braucht es ein waches Publikum. Die dritte ist Wortwitz, sprachlich und schnell. Er funktioniert in München, in Hamburg manchmal nicht.",
      },
      {
        type: "list",
        items: [
          "Status: Der Zauberer macht sich klein und hebt das Publikum.",
          "Beobachtung: lebt von der Situation im Raum.",
          "Wortwitz: braucht eine bestimmte Sprachlust im Saal.",
        ],
      },
      {
        type: "heading",
        text: "Warum Comedy-Zauberei schiefgeht",
        id: "schiefgehen",
      },
      {
        type: "paragraph",
        text:
          "Der häufigste Fehler: Der Zauberer hält den Witz für eine Verzierung des Tricks. Tatsächlich ist der Witz die Verbindung zum Publikum, und der Trick beweist, dass diese Verbindung trägt. Wer die Reihenfolge umdreht, liefert einen technisch sauberen Auftritt vor einem gelangweilten Publikum.",
      },
      {
        type: "paragraph",
        text:
          "Der zweithäufigste Fehler sind zu viele Pointen pro Minute. Wer alle vier Sekunden einen Lacher erzwingen will, bekommt Schmunzeln statt Gelächter. Gute Comedy-Zauberei lässt Atempausen. Ein Lacher darf ausklingen, bevor der nächste Effekt beginnt.",
      },
      {
        type: "callout",
        eyebrow: "Faustregel.",
        text:
          "Atmet das Publikum nach dem Lacher ruhig weiter, war der Witz zu klein. Wischt es sich Tränen aus den Augen, war er richtig dosiert.",
      },
      {
        type: "paragraph",
        text:
          "Comedy-Zauberei ist die einzige Form der Zauberkunst, die nicht im Trick steckt. Sie steckt in den fünf Sekunden, in denen das Publikum entscheidet, ob es dem Künstler glaubt oder ihn nur höflich ansieht. Um diese fünf Sekunden dreht sich das ganze Handwerk.",
      },
    ],
  },
  {
    slug: "drei-sekunden-stille",
    title: "Drei Sekunden Stille",
    excerpt:
      "Die drei Sekunden Stille nach einem Effekt sind das eigentliche Ergebnis, mehr als der Trick davor. Was zwischen Auflösung und Applaus passiert.",
    category: "Hintergrund",
    tags: [
      "Mentalmagie",
      "Dramaturgie",
      "Behind the Scenes",
      "Magie-Theorie",
      "Reaktion",
    ],
    date: "2026-03-14",
    readTime: "2 Min.",
    words: 250,
    author: EMILIAN,
    cover: "dinner-book",
    featured: false,
    sections: [
      {
        type: "paragraph",
        text:
          "Jeder gute Effekt hat einen Moment, der im Kopf des Zuschauers stattfindet und nicht auf der Bühne. Er dauert drei Sekunden, manchmal vier. In dieser Zeit wird aus einem Trick eine Erinnerung.",
      },
      {
        type: "paragraph",
        text:
          "Emilian nennt das die Drei-Sekunden-Stille. Gemeint ist die Zeit zwischen der Auflösung und dem Applaus. Gelingen diese Sekunden, war der Abend aus seiner Sicht gut. Gelingen sie nicht, hilft auch alles nicht, was davor kam.",
      },
      {
        type: "heading",
        text: "Was in der Stille passiert",
        id: "stille",
      },
      {
        type: "paragraph",
        text:
          "In der ersten Sekunde nimmt der Zuschauer das Ergebnis wahr und versucht, es mit dem eben Gesehenen in Einklang zu bringen. In der zweiten sucht das Gehirn nach einer Erklärung und findet keine. In der dritten gibt der Zuschauer das Erklären auf und erlebt den Effekt als Wunder.",
      },
      {
        type: "paragraph",
        text:
          "Erst danach kommt der Applaus. Früher wäre er Höflichkeit gewesen, jetzt ist er Erleichterung.",
      },
      {
        type: "quote",
        text:
          "Wir hatten Vergnügen, Emilian bei einem Magic Dinner live zu erleben, und waren sehr beeindruckt.",
        attribution: "Claudi Roehrl (Google-Rezension)",
      },
      {
        type: "heading",
        text: "Wie man die Stille hält",
        id: "halten",
      },
      {
        type: "list",
        items: [
          "Nicht reden, nicht atmen und nicht zur Auflösung zurückspringen.",
          "Den Moment aushalten, bevor jemand klatschen kann.",
          "Blickkontakt halten, ohne herauszufordern.",
          "Erst loslassen, wenn der erste tiefe Atemzug aus dem Publikum kommt.",
        ],
      },
      {
        type: "callout",
        eyebrow: "Werkstatt.",
        text:
          "Drei Sekunden Stille kosten mehr Arbeit als die zehn Minuten Aufbau davor. Sie sind der eigentliche Effekt, und alles andere führt zu ihnen hin.",
      },
      {
        type: "paragraph",
        text:
          "Wer den Beruf gut machen will, lernt deshalb weniger neue Tricks und mehr Pausen. Das gilt für die Bühne ebenso wie für Close-up am Tisch und im Restaurant. Drei Sekunden sind lang, wenn man sie ernst nimmt.",
      },
    ],
  },
  {
    slug: "wenn-ein-trick-schief-geht",
    title: "Wenn ein Trick schief geht",
    excerpt:
      "Karten fallen, Münzen rollen weg, eine Vorhersage zeigt die falsche Farbe. Was passiert, wenn ein Effekt misslingt, und warum das sein darf.",
    category: "Hinter den Kulissen",
    tags: [
      "Behind the Scenes",
      "Fehler",
      "Improvisation",
      "Live-Show",
      "Werkstatt",
    ],
    date: "2026-04-02",
    readTime: "2 Min.",
    words: 300,
    author: EMILIAN,
    cover: "emotionen",
    featured: false,
    sections: [
      {
        type: "paragraph",
        text:
          "Bei einer Hochzeit in Tegernsee, an einem Sommertag, ist Emilian eine Karte aus der Hand gefallen. Es geschah drei Sekunden, bevor sie hätte erscheinen sollen, am Tisch eines Brautelternpaars. Fünf Augenpaare waren auf seine Hand gerichtet. Die Karte lag nun für alle sichtbar zwischen Salatschüssel und Weinflasche.",
      },
      {
        type: "paragraph",
        text:
          "Emilian hat sie aufgehoben, selbst gelacht und weitergemacht. Er hat nicht so getan, als wäre nichts geschehen, und sich auch nicht entschuldigt, als wäre es eine Katastrophe. Es war eine Karte, und sie war heruntergefallen.",
      },
      {
        type: "heading",
        text: "Warum Fehler erlaubt sein müssen",
        id: "fehler",
      },
      {
        type: "paragraph",
        text:
          "Eine Vorführung, die vorgibt, fehlerfrei zu sein, wirkt langweilig. Sie spielt einen Ablauf, der so nicht stattfindet, und das Publikum spürt das. Wer am Tisch sitzt, wünscht sich keinen Roboter mit perfekter Choreografie. Er möchte jemanden erleben, dem etwas passieren kann, der damit umgeht und trotzdem weiterzaubert.",
      },
      {
        type: "paragraph",
        text:
          "Jeder gute Zauberer hat einen Satz, mit dem er einen Fehler ins Programm zurückholt. Emilian sagt dann meistens sinngemäß, genau das habe er nicht gewollt, und genau deshalb passe es jetzt. Der Satz funktioniert, weil er ehrlich ist.",
      },
      {
        type: "heading",
        text: "Was hilft, wenn es passiert",
        id: "umgang",
      },
      {
        type: "list",
        items: [
          "Atmen. Ein tiefer Atemzug von einer Sekunde ist die erste Hilfe.",
          "Den Fehler benennen, statt ihn zu verstecken. Ehrlichkeit wirkt stärker als Perfektion.",
          "Eine zweite Routine als Notausgang im Kopf haben. Emilian hat für jeden Auftritt drei Ersatzstücke dabei.",
          "Nicht einfach mit dem geplanten Stück weitermachen, sondern bewusst neu ansetzen.",
          "Hinterher untersuchen, warum es passiert ist, aber nicht im Moment selbst.",
        ],
      },
      {
        type: "callout",
        eyebrow: "Lehre.",
        text:
          "Routinen sind die Hardware, Improvisation ist das Betriebssystem. Wer nur die Hardware probt, ist hilflos, sobald sie kippt. Zum Üben gehört deshalb auch der Umgang mit dem, was schiefgeht.",
      },
      {
        type: "paragraph",
        text:
          "Die Karte trägt Emilian seit jenem Sommer in der Tasche seines Notizbuchs. Sie erinnert ihn daran, dass Zauberei weniger aus Perfektion entsteht als aus dem, was zwischen den geplanten Momenten passiert.",
      },
    ],
  },
  {
    slug: "magic-dinner-sommer-terrasse",
    title: "Magic Dinner im Sommer",
    excerpt:
      "Ein Magic Dinner im Sommer verläuft anders als ein Winterabend: anderes Licht, anderer Rhythmus im Service. Wie Emilian sein Programm anpasst.",
    category: "Magic Dinner",
    tags: [
      "Magic Dinner",
      "Sommer",
      "Wald & Wiese",
      "Terrasse",
      "Atmosphäre",
    ],
    date: "2026-05-08",
    readTime: "2 Min.",
    words: 240,
    author: EMILIAN,
    cover: "dinner-buehne",
    featured: false,
    sections: [
      {
        type: "paragraph",
        text:
          "Im Winter ist ein Magic Dinner ein gedämpfter Abend mit Kerzenschein, schwerem Wein und Gästen in dunklen Pullovern. Im Sommer wird daraus ein anderer Abend. Der Service zieht sich länger hin, der Wechsel des Lichts ist sichtbar, und auf der Terrasse geht ein leichter Wind. Emilians Magic Dinner findet im Restaurant Wald & Wiese in Sinzing bei Regensburg statt.",
      },
      {
        type: "heading",
        text: "Was sich am Abend verändert",
        id: "veraenderungen",
      },
      {
        type: "paragraph",
        text:
          "Im Sommer essen die Gäste langsamer, denn sie haben Zeit. Zwischen Vorspeise und Hauptgang entsteht oft eine kleine Pause, in der jemand auf die Terrasse geht. Für die Zauberei bedeutet das: weniger Effekte in kurzer Folge am Tisch und mehr Routinen, die das Tempo des Abends aufnehmen.",
      },
      {
        type: "paragraph",
        text:
          "Auch das Licht spielt eine Rolle. Im Juli ist es draußen bis 21:30 Uhr hell, ganz anders als bei Kerzenlicht im November. Die Gäste sehen mehr von den Fingern, mehr Bewegung und mehr Details. Emilian passt sein Repertoire daran an. Er zeigt weniger Kartenfolgen, die auf Schatten angewiesen sind, und dafür mehr Münzen und mehr Mentaleffekte mit bloßen Händen.",
      },
      {
        type: "heading",
        text: "Was bleibt gleich",
        id: "konstanten",
      },
      {
        type: "list",
        items: [
          "Der Drei-Sekunden-Moment nach jedem Effekt, im Sommer wie im Winter.",
          "Die Tafel als Mittelpunkt, auch wenn sie auf der Terrasse steht.",
          "Das Restaurant bestimmt den Service, und Emilian richtet sich danach.",
          "Keine festen Programmzeiten: Der Abend folgt dem Essen.",
        ],
      },
      {
        type: "callout",
        eyebrow: "Praktisch.",
        text:
          "Reservieren Sie lieber früh. Sommertermine im Wald & Wiese sind erfahrungsgemäß 6 bis 8 Wochen vorher vergeben. Die aktuellen Termine stehen auf der Seite zum Magic Dinner.",
      },
    ],
  },
  {
    slug: "karten-in-haenden-der-braut",
    title: "Karten in den Händen der Braut",
    excerpt:
      "Sektempfang, Close-up von Tisch zu Tisch, kleine persönliche Routinen: Notizen aus dem Hochzeitsjahr 2025 und was Brautpaaren in Erinnerung bleibt.",
    category: "Hochzeit",
    tags: [
      "Hochzeit",
      "Sektempfang",
      "Close-up",
      "Braut",
      "Notizen",
    ],
    date: "2026-04-18",
    readTime: "2 Min.",
    words: 280,
    author: EMILIAN,
    cover: "wedding-magic",
    featured: false,
    sections: [
      {
        type: "paragraph",
        text:
          "Bei jeder Hochzeit gibt es einen Moment, in dem die Braut zum ersten Mal seit der Trauung die Hände frei hat. Sie hält dann kein Champagnerglas und steht auch nicht für ein Gruppenfoto bereit, sondern wählt selbst eine Karte. In ihrem Gesicht verändert sich dabei etwas, das kein Fotograf einfangen kann.",
      },
      {
        type: "heading",
        text: "Die kleinen Momente",
        id: "momente",
      },
      {
        type: "paragraph",
        text:
          "Hochzeiten sind voller großer Momente wie Jawort, erster Tanz und Anschnitt der Torte. Was sich Gäste Monate später noch erzählen, sind aber oft die kleinen Dinge: die Karte, die im Geldbeutel des Brautvaters auftaucht, die Münze, die ein zehnjähriger Cousin findet, oder die Vorhersage, die zwischen Vorspeise und Hauptgang verlesen wird.",
      },
      {
        type: "paragraph",
        text:
          "Deshalb ist Close-up bei Hochzeiten so stark. Emilian zaubert dabei direkt bei den Gästen und geht von Gruppe zu Gruppe. Es zählt die Nähe und weniger das Spektakel. Wer dreißig Zentimeter vom Effekt entfernt steht, erlebt ihn anders als jemand in Reihe zehn vor einer Bühne.",
      },
      {
        type: "quote",
        text:
          "Mit seinen beeindruckenden Kartentricks und anderen kleinen Zaubereien hat er die Gäste an den Tischen immer wieder überrascht und begeistert.",
        attribution: "Christian Schürmann, 20er-Jahre-Party auf der Donau (Google-Rezension)",
      },
      {
        type: "heading",
        text: "Was funktioniert, was nicht",
        id: "praxis",
      },
      {
        type: "list",
        items: [
          "Funktioniert: kleine persönliche Routinen für Trauzeugen oder Brautmutter, die vorher abgesprochen sind.",
          "Funktioniert: ein Stück nach dem Sektempfang, das das Eis zwischen zerstrittenen Familienzweigen bricht.",
          "Funktioniert nicht: lange Bühnenstücke vor dem Essen. Die Gäste sind hungrig und nicht aufnahmebereit.",
          "Funktioniert nicht: Zauberei als Pflichtprogramm während der Reden. Die Reden gehören den Gästen.",
        ],
      },
      {
        type: "callout",
        eyebrow: "Tipp.",
        text:
          "Wenn Sie sich eine Routine für eine bestimmte Person wünschen, etwa für den Brautvater, einen Trauzeugen oder die Brautmutter, erzählen Sie im Erstgespräch kurz etwas über sie. Emilian baut dann eine kleine Karte ein, die diese Person bekommt. Das bleibt oft als das Beste des Abends in Erinnerung.",
      },
    ],
  },
  {
    slug: "werkstatt-jahr-2025-lektionen",
    title: "Werkstattjahr 2025",
    excerpt:
      "Über 80 Auftritte in einem Jahr: Hochzeiten, Firmenfeiern, Magic Dinner und private Feiern. Sieben Notizen dazu, was Emilian Leber daraus mitgenommen hat.",
    category: "Hinter den Kulissen",
    tags: [
      "Werkstatt",
      "Hinter den Kulissen",
      "Lernen",
      "Jahresrückblick",
      "Auftritt",
    ],
    date: "2026-01-15",
    readTime: "4 Min.",
    words: 410,
    author: EMILIAN,
    cover: "portrait-karten",
    featured: false,
    sections: [
      {
        type: "paragraph",
        text:
          "2025 war für Emilian Leber ein Werkstattjahr. Er stand mehr als achtzigmal vor Publikum: bei dreißig Hochzeiten, bei zwanzig Firmenfeiern und an einem Dutzend Magic-Dinner-Abenden im Restaurant Wald & Wiese in Sinzing bei Regensburg. Der Rest waren private Feiern und Galas. Aus diesem Jahr stammen sieben Notizen.",
      },
      {
        type: "heading",
        text: "01 · Routinen altern",
        id: "altern",
      },
      {
        type: "paragraph",
        text:
          "Ein Stück, das Emilian seit drei Jahren zeigt, wirkt heute anders als am Anfang. Der Effekt ist derselbe geblieben, aber er erzählt ihn inzwischen anders. Routinen brauchen deshalb Pflege. Ohne sie bleiben am Ende nur Handgriffe übrig, denen die Bedeutung fehlt.",
      },
      {
        type: "heading",
        text: "02 · Publikum ist verschieden",
        id: "publikum",
      },
      {
        type: "paragraph",
        text:
          "Ein Vorstandsdinner ist etwas anderes als die Tafel, an der die Brautmutter sitzt. Tempo, Humor und Reaktionszeiten unterscheiden sich deutlich. Wer überall dasselbe Programm spielt, erreicht die Gäste an keinem der beiden Abende ganz.",
      },
      {
        type: "heading",
        text: "03 · Stille zählt mehr als Tricks",
        id: "stille",
      },
      {
        type: "paragraph",
        text:
          "Drei Sekunden Stille nach einem Effekt sind mehr wert als zehn Minuten Aufbau davor. In dieser Stille begreifen die Gäste, was sie gerade gesehen haben. Wer sie nicht aushält und sofort weiterredet, nimmt dem Effekt seine Wirkung.",
      },
      {
        type: "heading",
        text: "04 · Service ist Programm",
        id: "service",
      },
      {
        type: "paragraph",
        text:
          "Bei den Magic Dinners hat Emilian gelernt, dass der Rhythmus des Service den Rhythmus der Zauberei vorgibt. Wer die Abläufe des Restaurants nicht ernst nimmt, stört Küche und Gäste. Wer sich nach ihnen richtet, wird Teil des Abends.",
      },
      {
        type: "heading",
        text: "05 · Reserven sind Pflicht",
        id: "backups",
      },
      {
        type: "paragraph",
        text:
          "Emilian plant für jedes Programm drei Reserven ein. Jede Routine hat eine zweite Auflösung, und für jeden Abend gibt es einen Notausgang. Das klingt übervorsichtig, gehört aber zum Beruf.",
      },
      {
        type: "paragraph",
        text:
          "In seinem Notizbuch hat er dazu im Sommer 2025 einen Vergleich festgehalten: Routinen sind die Hardware, Improvisation ist das Betriebssystem. Üben muss man beides.",
      },
      {
        type: "heading",
        text: "06 · Vorbereitung schlägt Talent",
        id: "vorbereitung",
      },
      {
        type: "paragraph",
        text:
          "Die besten Abende des Jahres waren die, vor denen Emilian ausführlich mit dem Veranstalter gesprochen hatte. Es ging um die Räume, die Gäste und die Erwartungen an den Abend. Die schwächeren Abende waren durchweg die, bei denen dieses Gespräch gefehlt hatte.",
      },
      {
        type: "heading",
        text: "07 · Der Künstler hinter der Bühne",
        id: "person",
      },
      {
        type: "paragraph",
        text:
          "Wer als Person nicht anwesend ist, kann es auch als Künstler nicht sein. Dazu gehören für Emilian ausreichend Schlaf, ein gutes Essen vor dem Auftritt und kein Telefon in der Stunde davor. Die Bühne fordert den ganzen Menschen und nicht nur die Hände.",
      },
      {
        type: "callout",
        eyebrow: "2026.",
        text:
          "Das folgende Jahr plant Emilian ruhiger. Vorgesehen sind weniger Auftritte, ausführlichere Gespräche vorab und mehr Werkstattzeit zwischen den Terminen. Das Magic Dinner bildet dabei den Kern, an dem sich die anderen Formate ausrichten.",
      },
    ],
  },
  {
    slug: "tva-interview-erstes-tv",
    title: "Erstes TV-Interview mit 16",
    excerpt:
      "Zwei Kameras, ein Moderator, fünfzehn Minuten Sendezeit: Emilian Lebers erstes Fernsehinterview bei TVA und was er daraus für jede Bühne gelernt hat.",
    category: "Hinter den Kulissen",
    tags: [
      "TVA",
      "TV-Auftritt",
      "Interview",
      "Hinter den Kulissen",
      "Medien",
    ],
    date: "2025-02-13",
    readTime: "3 Min.",
    words: 350,
    author: EMILIAN,
    cover: "stage-show",
    featured: false,
    sections: [
      {
        type: "paragraph",
        text:
          "Emilian Leber ist Jahrgang 2008 und war sechzehn, als der Regionalsender TVA anfragte. Drei Tage vor dem Termin kam die Frage, ob er Zeit für ein Interview habe: Donnerstagnachmittag, Aufnahmestudio in Regensburg. Er sagte sofort zu.",
      },
      {
        type: "paragraph",
        text:
          "Was er vorher nicht wusste: An diesem Nachmittag wurde ihm zum ersten Mal klar, dass eine Kamera ganz anders funktioniert als ein Saal voller Menschen.",
      },
      {
        type: "heading",
        text: "Was vor der Aufnahme passierte",
        id: "vorbereitung",
      },
      {
        type: "paragraph",
        text:
          "Im Studio standen zwei Kameras und ein Sessel, gegenüber saß der Moderator. Dazwischen stand ein kleiner Tisch für eine Vorführung während des Gesprächs. Es folgten Tonkontrolle und Lichteinstellung. Auch Make-up gehörte dazu, weil das Studiolicht so kalt ist, dass ein Gesicht ohne Schminke blass und unvorteilhaft wirkt.",
      },
      {
        type: "paragraph",
        text:
          "Zwei Minuten vor der Aufnahme war Emilian kurz nervös. An den Fragen lag es nicht, denn die waren vorher abgesprochen. Ihn beschäftigte die Stille zwischen Frage und Antwort. Im Saal lässt sie sich mit Bewegung füllen. Im Studio geht das nicht, dort zählt jede stille Sekunde als Sendezeit.",
      },
      {
        type: "heading",
        text: "Die fünfzehn Minuten",
        id: "interview",
      },
      {
        type: "paragraph",
        text:
          "Das Gespräch hatte drei Themenblöcke: den Werdegang, Talents of Magic und die Pläne für 2025. Dazwischen zeigte Emilian eine kleine Kartensequenz, die er seit Jahren spielt und die sich für die Kamera eignet. Sie gelang. Der Moderator war sichtlich überrascht, und die Kamera zoomte im richtigen Moment heran.",
      },
      {
        type: "paragraph",
        text:
          "Seine wichtigste Beobachtung an diesem Tag: Im Saal gewinnt man das Publikum mit Energie, im Studio dagegen mit Ruhe.",
      },
      {
        type: "heading",
        text: "Was Emilian danach mitnahm",
        id: "lernen",
      },
      {
        type: "list",
        items: [
          "Eine Kamera braucht weniger Gestik als ein Saal. Die Hälfte reicht.",
          "Pausen dürfen im Fernsehen länger sein, als es sich anfühlt. Drei Sekunden Stille wirken wie sieben Sekunden Spannung.",
          "Vorher wird abgesprochen, was Vorführung und was Gespräch ist. Vor zwei Kameras möchte niemand improvisierte Zauberei sehen.",
          "Make-up gehört im Studio dazu, auch wenn es sich anfangs falsch anfühlt.",
        ],
      },
      {
        type: "callout",
        eyebrow: "Erkenntnis.",
        text:
          "Jede Bühne hat ihre eigene Lautstärke. Wer nicht hinhört, spielt zu groß oder zu klein. Das Fernsehstudio war für Emilian die erste Lektion zu dieser Frage.",
      },
      {
        type: "paragraph",
        text:
          "Das Interview lief im Spätprogramm. Seine Mutter hat es zweimal angesehen, sein Vater hat es weitergeschickt. Für Emilian selbst war der Nachmittag kein Höhepunkt. Mit ihm begann eine andere Art, mit Bühnen umzugehen.",
      },
    ],
  },
  {
    slug: "was-kostet-hochzeitszauberer",
    title: "Was kostet ein Hochzeitszauberer? Wovon der Preis abhängt",
    excerpt:
      "Sektempfang, Essen, Bühnenshow: Wovon der Preis für einen Hochzeitszauberer abhängt und warum es ein festes Angebot erst nach dem Erstgespräch gibt.",
    category: "Hochzeit",
    tags: ["Hochzeit", "Kosten", "Buchung", "Angebot", "Hochzeitszauberer"],
    date: "2026-05-15",
    readTime: "4 Min.",
    words: 430,
    author: EMILIAN,
    cover: "hochzeit-stock",
    featured: false,
    sections: [
      {
        type: "paragraph",
        text:
          "In fast jedem ersten Gespräch über Zauberei auf der Hochzeit fällt die Frage nach den Kosten. Meist kommt sie zwischen der Frage nach der Dauer und der nach den Kunststücken. Eine Preisliste gibt es bei Emilian Leber nicht. Dieser Beitrag erklärt, wovon der Preis abhängt und wie Sie zu einem verbindlichen Angebot kommen.",
      },
      {
        type: "heading",
        text: "Was bestimmt den Preis?",
        id: "preis",
      },
      {
        type: "list",
        items: [
          "Format: nur Close-up beim Sektempfang oder zusätzlich Zauberei am Tisch und eine Bühnenshow.",
          "Dauer: Eine halbe Stunde beim Empfang ist etwas anderes als anderthalb Stunden von Tisch zu Tisch.",
          "Gästezahl: Sie entscheidet mit, wie lange Emilian braucht, um alle Gruppen und Tische zu erreichen.",
          "Anfahrt: 30 Kilometer oder 300 Kilometer machen einen Unterschied.",
          "Übernachtung: Sie ist bei weiter entfernten Hochzeiten am Abend nötig.",
          "Termin: Samstage von Mai bis September sind am stärksten nachgefragt, Werktage deutlich weniger.",
        ],
      },
      {
        type: "heading",
        text: "Welche Formate es für die Hochzeit gibt",
        id: "spannen",
      },
      {
        type: "paragraph",
        text:
          "Der Umfang ist der größte Faktor. Bei Hochzeiten kommen vor allem diese vier Varianten vor, vom kleinsten zum größten Aufwand:",
      },
      {
        type: "list",
        items: [
          "Close-up beim Sektempfang in der Region: Zauberei direkt bei den Gästen, von Gruppe zu Gruppe.",
          "Close-up beim Sektempfang und anschließend Zauberei an den Tischen, zusammen etwa drei bis vier Stunden.",
          "Der ganze Tag: Empfang, Zauberei an den Tischen während des Essens und eine Bühnenshow mit 15, 30 oder 45 Minuten.",
          "Hochzeit mit persönlich zugeschnittener Bühnenshow an einem weiter entfernten Ort, mit Anfahrt und Übernachtung.",
        ],
      },
      {
        type: "heading",
        text: "Was kommt zusätzlich?",
        id: "zusatz",
      },
      {
        type: "list",
        items: [
          "Mehrwertsteuer: Viele Anbieter rechnen sie auf den Preis. Emilian ist Kleinunternehmer und weist keine Umsatzsteuer aus, der Preis im Angebot ist der Endpreis.",
          "Anfahrt: Sie wird im Angebot offen ausgewiesen.",
          "Übernachtung: üblich ist ein Hotel mit drei oder vier Sternen, das in der Regel der Veranstalter bucht.",
          "Tontechnik: nur dann, wenn der Veranstaltungsort keine eigene hat. Das kommt selten vor.",
        ],
      },
      {
        type: "heading",
        text: "Warum gibt es keine Listenpreise auf den meisten Webseiten?",
        id: "warum",
      },
      {
        type: "paragraph",
        text:
          "Hochzeiten sind keine Standardpakete. Eine Sommerhochzeit am Tegernsee mit 200 Gästen ist eine andere Buchung als eine standesamtliche Trauung im Winter mit 30 Gästen in Augsburg. Seriöse Anbieter machen deshalb erst nach einem kurzen Gespräch ein Angebot. Das schützt Sie davor, zu viel zu bezahlen oder ein Programm zu buchen, das für Ihre Feier zu klein ist.",
      },
      {
        type: "paragraph",
        text:
          "Bei Emilian läuft das so: Sie stellen Ihre Anfrage über das Formular, und das Büro Emilian Leber meldet sich innerhalb von 24 Stunden. Es folgt ein Erstgespräch am Telefon, das etwa 20 Minuten dauert und kostenlos ist. Danach erhalten Sie ein schriftliches Angebot mit festem Preis.",
      },
      {
        type: "callout",
        eyebrow: "Tipp.",
        text:
          "Fragen Sie drei Anbieter für dasselbe Format an. Ist einer deutlich günstiger als die anderen beiden, fragen Sie nach dem Grund, etwa nach Versicherung, Erfahrung und Vertrag. Ist einer deutlich teurer, bitten Sie um Referenzen mit Telefonnummer.",
      },
    ],
  },
  {
    slug: "magie-firmenfeier-roi",
    title: "Magie auf der Firmenfeier",
    excerpt:
      "Vorstandsdinner, Weihnachtsfeier, Sommerfest: was Zauberei als Programmpunkt beim Publikum verändert. Drei Beobachtungen aus über 200 Firmenveranstaltungen.",
    category: "Firmenfeiern",
    tags: ["Firmenfeier", "Unterhaltung", "Wirkung", "Veranstaltungsplanung", "Unternehmen"],
    date: "2026-05-09",
    readTime: "3 Min.",
    words: 310,
    author: EMILIAN,
    cover: "stage",
    featured: false,
    sections: [
      {
        type: "paragraph",
        text:
          "Firmenfeiern haben oft ein stilles Problem. Viele kommen aus Pflichtgefühl, und das Programm besteht aus Reden, Buffet und einer Tanzfläche, auf der drei Personen tanzen. Zauberei als Programmpunkt verändert diese Stimmung. Dieser Beitrag beschreibt drei Wirkungen, die Emilian Leber bei Firmenveranstaltungen immer wieder beobachtet.",
      },
      {
        type: "heading",
        text: "01 · Eisbrecher zwischen Abteilungen",
        id: "eisbrecher",
      },
      {
        type: "paragraph",
        text:
          "Beim Empfang stehen Vertrieb und IT meist in zwei getrennten Gruppen, wie auf zwei Inseln. Emilian geht zur ersten Gruppe und zeigt dort fünf Minuten Close-up, also Zauberei direkt bei den Gästen. Drei Minuten später holt jemand die andere Gruppe herüber, weil die Kollegen das unbedingt sehen sollen. Nach zwölf Minuten ist aus zwei Gruppen eine geworden.",
      },
      {
        type: "heading",
        text: "02 · Gesprächsstoff für die nächste Woche",
        id: "stoff",
      },
      {
        type: "paragraph",
        text:
          "Was die Mitarbeiter am Montag in der Kantine erzählen, entscheidet darüber, ob die Feier als gelungen oder als mittelmäßig in Erinnerung bleibt. Zauberei liefert dafür Stoff. Typisch ist der Kollege, der erzählt, dass ausgerechnet seine Karte erraten wurde. Das wirkt ein bis zwei Wochen nach.",
      },
      {
        type: "heading",
        text: "03 · Stehender Applaus für den Vorstand",
        id: "ovation",
      },
      {
        type: "paragraph",
        text:
          "Am Ende der Feier steht die Bühnenshow, darin ein Mentaleffekt: Der Geschäftsführer trifft eine Wahl, die Emilian vorhergesagt hat. So wird die Führungsebene zum Mitspieler, und das Publikum applaudiert im Stehen. Das hat mit Hierarchie zu tun. Jemand aus dem oberen Management steht im Mittelpunkt und wirkt dabei sympathisch, ohne lächerlich gemacht zu werden.",
      },
      {
        type: "heading",
        text: "Wo Magie nicht funktioniert",
        id: "ausnahmen",
      },
      {
        type: "list",
        items: [
          "Streng förmliche Preisverleihungen ohne humorvollen Anteil: Dort passt Mentalmagie auf der Bühne, aber kein Close-up.",
          "Reine Stehempfänge mit weniger als 30 Gästen: Das sind zu wenige Gruppen für 90 Minuten Close-up.",
          "Reine Fachkonferenzen ohne geselligen Teil: Zauberei braucht Stimmung.",
        ],
      },
      {
        type: "callout",
        eyebrow: "Was es bringt.",
        text:
          "Die Wirkung hält an: ein bis zwei Wochen Gesprächsstoff und eine höhere Bereitschaft, im nächsten Jahr wieder teilzunehmen. Was der Programmpunkt kostet, hängt von Format, Dauer, Gästezahl, Anfahrt und Termin ab. Nach dem Erstgespräch erhalten Sie ein schriftliches Angebot mit festem Preis.",
      },
    ],
  },
  {
    slug: "tisch-vs-buehne-was-besser",
    title: "Tisch oder Bühne",
    excerpt:
      "Close-up am Tisch oder Bühnenshow für den ganzen Saal: was besser wirkt und wann sich beides verbinden lässt. Eine Einordnung aus über 200 Auftritten.",
    category: "Hintergrund",
    tags: ["Close-up", "Bühnenshow", "Unterhaltung", "Vergleich", "Formatwahl"],
    date: "2026-04-25",
    readTime: "3 Min.",
    words: 290,
    author: EMILIAN,
    cover: "buehne-zuschauer",
    featured: false,
    sections: [
      {
        type: "paragraph",
        text:
          "Im Erstgespräch hört Emilian Leber eine Frage häufiger als jede andere: ob Close-up am Tisch besser wirkt oder eine Bühnenshow. Die Antwort hängt davon ab, was mit besser gemeint ist. Dieser Beitrag ordnet beide Formate ein, auf der Grundlage von über 200 Auftritten.",
      },
      {
        type: "heading",
        text: "Close-up wirkt persönlicher",
        id: "close-up",
      },
      {
        type: "paragraph",
        text:
          "Zwischen Karte und Auge liegen 30 Zentimeter. Der Effekt passiert in der Hand des Gastes. Er ist Augenzeuge und kein Zuschauer aus der Ferne. Was er erlebt, kann er später kaum jemandem erklären, und darin liegt die Wirkung. Close-up bleibt eine persönliche Erinnerung und wird weniger zum gemeinsamen Erlebnis.",
      },
      {
        type: "heading",
        text: "Bühne wirkt gemeinschaftlicher",
        id: "buehne",
      },
      {
        type: "paragraph",
        text:
          "Auf der Bühne sehen 100 Augenpaare denselben Effekt, und alle reagieren gleichzeitig. Auch der Applaus im Stehen ist gemeinsam, die Erinnerung wird geteilt. Noch Jahre später erzählen sich Gäste davon, wie alle im Saal denselben Moment erlebt haben. Bei Hochzeiten und Firmenfeiern ist oft genau das gewünscht.",
      },
      {
        type: "heading",
        text: "Was wirkt stärker?",
        id: "staerker",
      },
      {
        type: "paragraph",
        text:
          "Stärker wirkt, was zur Veranstaltung passt. Für ein Vorstandsdinner mit 12 Personen ist das Close-up. Bei einer Hochzeitsfeier mit 100 Gästen sind es beide Formate zu unterschiedlichen Zeitpunkten. Ein Galaabend mit Preisverleihung verträgt eine Bühnenshow als Übergang. Beim Magic Dinner, Emilians eigenem Dinner im Restaurant Wald & Wiese in Sinzing bei Regensburg, gibt es nur Close-up. Auf eine Bühne verzichtet er dort bewusst.",
      },
      {
        type: "heading",
        text: "Wann beide kombinieren?",
        id: "kombinieren",
      },
      {
        type: "paragraph",
        text:
          "Ab etwa 60 Gästen und mindestens 4 Stunden Veranstaltungsdauer lohnt sich die Kombination. Close-up beim Empfang bringt die Gäste in Stimmung. Die Bühnenshow mit 15, 30 oder 45 Minuten bildet den Höhepunkt gegen Ende des Essens. So verbindet ein Künstler beide Teile des Abends miteinander.",
      },
      {
        type: "callout",
        eyebrow: "Faustregel.",
        text:
          "Bei weniger als 30 Gästen passt Close-up. Bei mehr als 80 Gästen mit sitzendem Programm passt die Bühne. Zwischen 30 und 80 Gästen oder bei gemischtem Programm empfiehlt sich die Kombination aus beidem.",
      },
    ],
  },
  {
    slug: "weihnachtsfeier-ideen-firma",
    title: "Weihnachtsfeier-Ideen für Firmen",
    excerpt:
      "Weihnachtsfeier-Ideen für die Firma: sieben Formate vom Team-Essen bis zur Gala, wo Unterhaltung passt und wann Sie mit der Planung beginnen sollten.",
    category: "Firmenfeiern",
    tags: [
      "Weihnachtsfeier",
      "Weihnachtsfeier Ideen",
      "Firmenfeier",
      "Regensburg",
      "Event-Planung",
    ],
    date: "2026-09-22",
    readTime: "6 Min.",
    words: 650,
    author: EMILIAN,
    cover: "schneider",
    featured: false,
    sections: [
      {
        type: "paragraph",
        text:
          "Ab September beginnt in vielen Teams dieselbe Suche: Ideen für die Weihnachtsfeier der Firma, die nicht nach Pflichttermin mit Buffet aussehen. Emilian Leber zaubert seit 2016 auf Firmenfeiern. Über 100 Firmenveranstaltungen waren es bisher, vom Team-Abend bis zur Gala. Dieser Artikel fasst zusammen, was sich dabei über gute Weihnachtsfeiern gezeigt hat.",
      },
      {
        type: "paragraph",
        text:
          "Vorweg: Die beste Idee ist selten die ausgefallenste. Es ist die, die zu Ihrem Team passt, also zur Größe, zur Stimmung und zu dem Jahr, das hinter Ihnen liegt.",
      },
      {
        type: "heading",
        text: "Weihnachtsfeier-Ideen für die Firma: sieben Formate",
        id: "ideen",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Das klassische Weihnachtsessen im Restaurant. Es funktioniert für fast jede Teamgröße und ist schnell organisiert. Die Schwachstelle ist die Wartezeit zwischen den Gängen, in der jeder Tisch für sich bleibt.",
          "Weihnachtsmarkt und Abendessen. In Regensburg und vielen bayerischen Städten liegt das nahe: erst Glühwein unter freiem Himmel, dann gemeinsam an den Tisch. Das ist unkompliziert, hängt aber vom Wetter ab.",
          "Gemeinsam etwas tun. Kochkurs, Workshop oder Eisstockschießen sind aktiv und eignen sich gut für kleinere Teams, die sich ohnehin schon kennen.",
          "Feier in den eigenen Räumen mit Catering. Das ist persönlich und spart die Raummiete. Es braucht aber ein Programm, sonst bleibt es Büro mit Häppchen.",
          "Weihnachtsgala im Hotel oder in einem Veranstaltungssaal. Sie eignet sich für große Belegschaften, mit Bühne, Reden und Ehrungen. Eine Gala steht und fällt mit einem klaren Ablauf.",
          "Magic Dinner. Hier bekommt das Menü eine Dramaturgie: Zwischen den Gängen wird direkt am Tisch gezaubert, und die Wartezeit wird zum Programm. Das Magic Dinner ist Emilians eigenes Dinner im Restaurant Wald & Wiese in Sinzing bei Regensburg.",
          "Close-up beim Empfang. Emilian zaubert mitten unter den Gästen, während Glühwein oder Aperitif gereicht werden. So kommen Abteilungen am schnellsten miteinander ins Gespräch.",
        ],
      },
      {
        type: "heading",
        text: "Wo Unterhaltung auf der Weihnachtsfeier wirklich passt",
        id: "unterhaltung",
      },
      {
        type: "paragraph",
        text:
          "Auf jeder Weihnachtsfeier gibt es Momente, in denen die Stimmung kippen kann. Der erste ist das Ankommen, wenn die Gruppen noch unter sich bleiben. Der zweite ist die Zeit zwischen den Gängen. Der dritte ist die Phase nach den Reden, in der der Abend entweder Fahrt aufnimmt oder langsam ausläuft. An diesen Stellen ist Unterhaltung am besten aufgehoben.",
      },
      {
        type: "list",
        items: [
          "Empfang: Close-up von Gruppe zu Gruppe. Kollegen aus Abteilungen, die sonst nie zusammenstehen, lachen über denselben Moment.",
          "Abendessen: Close-up von Tisch zu Tisch. Zwischen den Gängen bekommt jeder Tisch seinen eigenen Moment, ohne dass Service oder Reden ins Stocken geraten.",
          "Nach den Reden: die Bühnenshow als Höhepunkt. Sie dauert 15, 30 oder 45 Minuten und bringt Comedy und Mentalmagie für alle gleichzeitig, mit Kollegen auf der Bühne.",
        ],
      },
      {
        type: "callout",
        eyebrow: "Faustregel.",
        text:
          "Bei einem Essen mit Kollegen passt Close-up von Tisch zu Tisch. Ab etwa 50 Gästen lohnt sich die Kombination: Close-up beim Empfang, Bühnenshow als Höhepunkt.",
      },
      {
        type: "heading",
        text: "Was eine gute Weihnachtsfeier von einer netten unterscheidet",
        id: "unterschied",
      },
      {
        type: "paragraph",
        text:
          "Der Unterschied liegt fast nie im Budget. Er liegt im Zuschnitt. Eine Weihnachtsfeier ist der eine Abend, an dem das Team auf sein Jahr zurückschaut. Deshalb fragt Emilian im Erstgespräch nach Geschichten, Namen und Insiderwitzen aus Ihrem Jahr und baut sie in die Show ein. Wenn in der Pointe plötzlich das Projekt vorkommt, über das alle seit Monaten reden, bleibt das länger im Gedächtnis als ein Kunststück von der Stange.",
      },
      {
        type: "paragraph",
        text:
          "Genauso wichtig: Niemand wird vorgeführt. Wer auf die Bühne kommt, soll dort gut aussehen, auch die Geschäftsführung. Ist Ihr Team international, läuft das Programm auf Deutsch, auf Englisch oder zweisprachig.",
      },
      {
        type: "heading",
        text: "Wann Sie mit der Planung anfangen sollten",
        id: "zeitplan",
      },
      {
        type: "paragraph",
        text:
          "Für Weihnachtsfeiern planen Sie am besten 8 bis 12 Wochen Vorlauf ein. Die Freitage und Samstage im Dezember sind in der Regel zuerst vergeben, bei Veranstaltungsorten genauso wie bei Künstlern. Wer im September oder Anfang Oktober anfragt, hat noch echte Auswahl. Kurzfristig klappt es trotzdem oft, wenn der Termin frei ist.",
      },
      {
        type: "paragraph",
        text:
          "Falls Sie noch zwischen zwei Ideen schwanken, hilft eine kurze Anfrage über das Formular mit Datum, Ort und ungefährer Gästezahl. Das Büro Emilian Leber meldet sich innerhalb von 24 Stunden. Im kostenlosen Erstgespräch am Telefon, das etwa 20 Minuten dauert, klärt sich, welches Format zu Ihrer Feier passt. Die Anfrage ist unverbindlich.",
      },
    ],
    relatedPages: [
      { title: "Zauberer für die Weihnachtsfeier", href: "/zauberer-weihnachtsfeier" },
      { title: "Zauberer für Firmenfeiern", href: "/firmenfeiern" },
      { title: "Magic Dinner", href: "/magic-dinner" },
      { title: "Checkliste: Weihnachtsfeier planen", href: "/blog/weihnachtsfeier-planen-checkliste" },
    ],
  },
  {
    slug: "zauberer-weihnachtsfeier-kosten",
    title: "Weihnachtsfeier-Zauberer: Kosten und wovon sie abhängen",
    excerpt:
      "Was kostet ein Zauberer für die Weihnachtsfeier? Wovon der Preis abhängt, was enthalten ist und wie Sie Angebote sinnvoll vergleichen.",
    category: "Buchung",
    tags: ["Weihnachtsfeier", "Preise", "Zauberer Kosten", "Firmenfeier", "Buchung"],
    date: "2026-09-22",
    readTime: "5 Min.",
    words: 565,
    author: EMILIAN,
    cover: "closeup",
    featured: false,
    sections: [
      {
        type: "paragraph",
        text:
          "Was kostet ein Zauberer für die Weihnachtsfeier? Die Frage gehört zu den ersten, die Firmen stellen. Eine pauschale Zahl hilft dabei wenig, weil jede Feier anders zugeschnitten ist. Dieser Artikel erklärt, wie sich der Preis zusammensetzt, was bei Emilian Leber bereits enthalten ist und worauf Sie beim Vergleichen achten sollten.",
      },
      {
        type: "heading",
        text: "Was kostet ein Zauberer für die Weihnachtsfeier?",
        id: "kosten",
      },
      {
        type: "paragraph",
        text:
          "Kurz gesagt: Der Preis richtet sich nach dem Format, der Dauer, der Gästezahl und der Anfahrt. Nach einer Anfrage über das Formular meldet sich das Büro Emilian Leber innerhalb von 24 Stunden. Es folgt ein kostenloses Erstgespräch am Telefon, das etwa 20 Minuten dauert. Danach erhalten Sie ein schriftliches Angebot mit festem Preis und ohne versteckte Kosten.",
      },
      {
        type: "paragraph",
        text:
          "Ein kurzer Auftritt in einem einzelnen Format ist der kleinste Rahmen. Je mehr Zeit Sie einplanen und je mehr Formate Sie kombinieren, desto größer wird der Umfang und damit auch der Preis.",
      },
      {
        type: "heading",
        text: "Wie sich die Formate im Aufwand unterscheiden",
        id: "spannen",
      },
      {
        type: "paragraph",
        text:
          "Zur Orientierung hilft ein Blick darauf, was die einzelnen Formate bedeuten:",
      },
      {
        type: "list",
        items: [
          "Close-up: Zauberei direkt bei den Gästen, von Gruppe zu Gruppe oder von Tisch zu Tisch. Der Umfang hängt davon ab, wie lange Emilian unterwegs ist und wie viele Tische er erreichen soll.",
          "Bühnenshow: ein fester Programmpunkt für den ganzen Saal, mit 15, 30 oder 45 Minuten.",
          "Kombination: Close-up beim Empfang und die Bühnenshow als Höhepunkt. Das ist der größte Umfang, weil Emilian über weite Teile des Abends im Einsatz ist.",
          "Firmenfeier mit rund 100 Gästen: Hier ist meist die Kombination sinnvoll, damit alle Gäste etwas vom Programm haben.",
          "Magic Dinner: Das ist Emilians eigenes Dinner im Restaurant Wald & Wiese in Sinzing bei Regensburg und damit ein eigener Abend außerhalb Ihrer Feier.",
        ],
      },
      {
        type: "heading",
        text: "Die vier Faktoren, die den Preis bestimmen",
        id: "faktoren",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Format: Close-up am Tisch, Bühnenshow für den ganzen Saal oder eine Kombination aus Empfang und Show.",
          "Dauer: Eine kurze Bühnenshow nach dem Hauptgang ist etwas anderes als Zauberei über den ganzen Abend.",
          "Gästezahl: Sie entscheidet vor allem, welches Format sinnvoll ist. Bei vielen Tischen braucht Close-up mehr Zeit, damit jeder Tisch seinen Moment bekommt.",
          "Anfahrt: In Regensburg fällt keine Anfahrtspauschale an. Für alle anderen Orte wird die Anfahrt aus Regensburg im Angebot ausgewiesen.",
        ],
      },
      {
        type: "heading",
        text: "Was im Preis schon enthalten ist",
        id: "enthalten",
      },
      {
        type: "list",
        items: [
          "Das Erstgespräch: Geschichten, Namen und Insiderwitze aus Ihrem Jahr fließen in die Show ein.",
          "Mikrofon und Ton für die Bühnenshow, die technischen Anforderungen gibt es auf Anfrage schriftlich.",
          "Berufshaftpflicht und auf Wunsch eine Vereinbarung zum Datenschutz (DSGVO, AVV).",
          "Programm auf Deutsch, Englisch oder zweisprachig für internationale Teams.",
          "Pünktlicher Aufbau, rund 30 Minuten vor Beginn.",
        ],
      },
      {
        type: "heading",
        text: "Worauf Sie beim Vergleichen achten sollten",
        id: "vergleich",
      },
      {
        type: "list",
        items: [
          "Vergleichen Sie dasselbe Format und dieselbe Dauer. 30 Minuten Bühne und drei Stunden Close-up sind zwei verschiedene Leistungen.",
          "Achten Sie darauf, ob die Anfahrt im Angebot steht oder erst auf der Rechnung auftaucht.",
          "Fragen Sie nach der Berufshaftpflicht. Seriöse Anbieter haben sie und können sie nachweisen.",
          "Lassen Sie sich Referenzen von Firmenveranstaltungen zeigen und nicht nur ein Video von der Bühne.",
          "Länge der Show, Ablauf und Aufbauzeit gehören schriftlich ins Angebot.",
        ],
      },
      {
        type: "callout",
        eyebrow: "Tipp.",
        text:
          "Geben Sie bei der Anfrage gleich Datum, Ort, Gästezahl und den groben Ablauf an. Dann lässt sich das Angebot genau auf Ihre Feier zuschneiden, und Sie vergleichen verschiedene Anbieter auf derselben Grundlage.",
      },
      {
        type: "paragraph",
        text:
          "Zur Einordnung: Emilian hat seit 2016 über 200 Veranstaltungen gespielt. Er war TV-Finalist bei Greatest Talent 2023 und bei Talents of Magic 2024 und ist bei Google mit 5,0 Sternen bewertet. Diese Erfahrung ist Teil dessen, was Sie mit einer Buchung bekommen.",
      },
    ],
    relatedPages: [
      { title: "Zauberer für die Weihnachtsfeier", href: "/zauberer-weihnachtsfeier" },
      { title: "Was kostet ein Zauberer? (Wissen)", href: "/wissen/zauberer-buchen" },
      { title: "Zauberer für Firmenfeiern", href: "/firmenfeiern" },
      { title: "Anfrage & Buchung", href: "/buchung" },
    ],
  },
  {
    slug: "weihnachtsfeier-planen-checkliste",
    title: "Weihnachtsfeier planen: Checkliste",
    excerpt:
      "Weihnachtsfeier planen ohne Stress: Checkliste mit Zeitplan von 12 Wochen vorher bis zum Abend, mit Budget, Ort, Programm, Einladung und Ablauf.",
    category: "Firmenfeiern",
    tags: ["Weihnachtsfeier", "Checkliste", "Event-Planung", "Firmenfeier", "Zeitplan"],
    date: "2026-09-22",
    readTime: "6 Min.",
    words: 555,
    author: EMILIAN,
    cover: "dinner",
    featured: false,
    sections: [
      {
        type: "paragraph",
        text:
          "Eine Weihnachtsfeier zu planen klingt nach einem Nachmittag Arbeit. Dann stellt sich heraus, dass der Wunschort am Freitag im Dezember schon vergeben ist. Diese Checkliste mit Zeitplan stammt aus der Erfahrung von Emilian Leber, der bei über 100 Firmenveranstaltungen als Programmpunkt eingeplant war. Sie hilft Ihnen, nichts zu vergessen und rechtzeitig zu entscheiden.",
      },
      {
        type: "heading",
        text: "Weihnachtsfeier planen: der Zeitplan auf einen Blick",
        id: "zeitplan",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "12 Wochen vorher: Budget, Wunschtermin, grobe Gästezahl und Art der Feier festlegen.",
          "12 bis 8 Wochen vorher: Veranstaltungsort und Programm anfragen und fest buchen.",
          "8 Wochen vorher: Terminankündigung an alle verschicken.",
          "6 Wochen vorher: Einladung mit Anmeldeschluss, Menü und Essenswünschen.",
          "4 Wochen vorher: Ablaufplan erstellen, Technik mit dem Veranstaltungsort klären.",
          "2 Wochen vorher: endgültige Gästezahl melden, Sitzplan festlegen.",
          "1 Woche vorher: letzte Abstimmung mit allen Dienstleistern, Ansprechperson für den Abend benennen.",
          "Am Abend: früh vor Ort sein, den Ablauf im Blick behalten und selbst mitfeiern.",
        ],
      },
      {
        type: "callout",
        eyebrow: "Warum so früh?",
        text:
          "Für Weihnachtsfeiern sind 8 bis 12 Wochen Vorlauf ideal. Die Freitage und Samstage im Dezember sind in der Regel zuerst vergeben. Kurzfristig klappt es trotzdem oft. Dann gibt allerdings der Kalender den Termin vor.",
      },
      {
        type: "heading",
        text: "12 bis 8 Wochen vorher: die Grundentscheidungen",
        id: "grundlagen",
      },
      {
        type: "list",
        items: [
          "Budget klären: Gesamtbetrag oder Betrag pro Kopf, einschließlich Essen, Getränken, Raum und Programm.",
          "Termin wählen: Wenn Freitag und Samstag knapp sind, ist der Donnerstag eine gute Alternative.",
          "Gästezahl schätzen: Sie entscheidet über Ort und Format, vom Team-Essen mit 20 Personen bis zur Gala mit mehreren hundert.",
          "Art der Feier festlegen: Restaurant, eigene Räume mit Catering oder ein Veranstaltungssaal.",
          "Programm anfragen: Unterhaltung, Musik oder Moderation zusammen mit dem Veranstaltungsort buchen und nicht erst danach.",
        ],
      },
      {
        type: "heading",
        text: "8 bis 4 Wochen vorher: Einladung und Ablauf",
        id: "einladung",
      },
      {
        type: "list",
        items: [
          "Terminankündigung verschicken, danach die Einladung mit klarem Anmeldeschluss.",
          "Essenswünsche abfragen: vegetarisch, vegan, Allergien.",
          "Anreise klären: Parkplätze, öffentliche Verkehrsmittel, bei Bedarf ein Fahrdienst für den Heimweg.",
          "Ablaufplan schreiben: Empfang, Begrüßung, Essen, Programm, offener Teil.",
          "Technik mit dem Veranstaltungsort abstimmen: Mikrofon für Reden, Tonanlage, freie Fläche für eine Bühnenshow.",
        ],
      },
      {
        type: "heading",
        text: "4 bis 1 Woche vorher: der Feinschliff",
        id: "feinschliff",
      },
      {
        type: "list",
        items: [
          "Endgültige Teilnehmerzahl an Veranstaltungsort und Catering melden.",
          "Sitzplan mit gemischten Tischen erstellen, damit nicht jede Abteilung unter sich bleibt.",
          "Den Künstlern Namen, Geschichten und Insiderwitze aus Ihrem Jahr mitgeben. Daraus wird der persönliche Teil des Programms.",
          "Reden kurz halten und die Reihenfolge festlegen.",
          "Eine Ansprechperson benennen, die am Abend für Dienstleister erreichbar ist.",
        ],
      },
      {
        type: "heading",
        text: "Am Abend selbst",
        id: "abend",
      },
      {
        type: "list",
        items: [
          "Dienstleister rechtzeitig vor Ort haben: Emilian baut zum Beispiel rund 30 Minuten vor Beginn auf.",
          "Den Empfang nicht leer laufen lassen: Beim Ankommen entscheidet sich die Stimmung für den Abend.",
          "Den Höhepunkt nach dem Hauptgang oder nach den Reden setzen, wenn alle sitzen und satt sind.",
          "Jemanden fürs Fotografieren bestimmen. Die Bilder brauchen Sie später für Intranet und Jahresrückblick.",
        ],
      },
      {
        type: "heading",
        text: "Die häufigsten Planungsfehler",
        id: "fehler",
      },
      {
        type: "list",
        items: [
          "Zu spät anfragen und dann nehmen müssen, was noch frei ist.",
          "Das Programm als Lückenfüller einplanen statt als festen Programmpunkt.",
          "Zu viele Reden vor dem Essen ansetzen. Hungrige Gäste hören nicht zu.",
          "Den Ablauf nicht mit dem Veranstaltungsort abstimmen, sodass Service und Programm sich gegenseitig stören.",
          "Keine Ansprechperson vor Ort haben, weil die Organisatorin selbst mitfeiern will. Beides geht, wenn die Übergabe klar geregelt ist.",
        ],
      },
      {
        type: "paragraph",
        text:
          "Wenn Sie beim Punkt Programm anfragen angekommen sind, genügt eine Anfrage über das Formular mit Datum, Ort und Gästezahl. Das Büro Emilian Leber meldet sich innerhalb von 24 Stunden. Nach einem kostenlosen Erstgespräch am Telefon, das etwa 20 Minuten dauert, erhalten Sie ein schriftliches Angebot. Damit ist dieser Punkt auf der Checkliste erledigt.",
      },
    ],
    relatedPages: [
      { title: "Zauberer für die Weihnachtsfeier", href: "/zauberer-weihnachtsfeier" },
      { title: "Weihnachtsfeier-Ideen für Firmen", href: "/blog/weihnachtsfeier-ideen-firma" },
      { title: "Weihnachtsfeier-Zauberer: Kosten und wovon sie abhängen", href: "/blog/zauberer-weihnachtsfeier-kosten" },
      { title: "Zauberer für Firmenfeiern", href: "/firmenfeiern" },
    ],
  },
  {
    slug: "zauberer-firmenfeier-bayern",
    title: "Firmenfeier-Zauberer in Bayern",
    excerpt:
      "Zauberer für Firmenfeiern in Bayern: wie Buchungen von Regensburg aus nach München, Nürnberg und in die Region ablaufen und wie die Anfahrt geregelt ist.",
    category: "Firmenfeiern",
    tags: ["Firmenfeier", "Bayern", "Regensburg", "München", "Nürnberg"],
    date: "2026-09-22",
    readTime: "5 Min.",
    words: 500,
    author: EMILIAN,
    cover: "audience",
    featured: false,
    sections: [
      {
        type: "paragraph",
        text:
          "Emilian Leber ist in Regensburg zuhause. Von dort aus ist er als Zauberer für Firmenfeiern in Bayern unterwegs: in der Oberpfalz, in Niederbayern, in Oberbayern und in Franken. Hier steht, wie eine Buchung abläuft, wie die Anfahrt geregelt ist und welche Städte in Reichweite liegen.",
      },
      {
        type: "paragraph",
        text:
          "Seit 2016 hat Emilian über 200 Veranstaltungen gespielt, davon über 100 für Firmen. Zu seinen Kunden gehören unter anderem VKB, STRABAG, XXXLutz, Sixt, die Sparkasse und die Stadt Regensburg.",
      },
      {
        type: "heading",
        text: "Zauberer für Firmenfeiern in Bayern: so läuft die Buchung",
        id: "buchung",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Anfrage über das Formular mit Datum, Ort, Anlass und ungefährer Gästezahl. Das dauert zwei Minuten und ist unverbindlich.",
          "Das Büro Emilian Leber meldet sich innerhalb von 24 Stunden.",
          "Erstgespräch am Telefon, etwa 20 Minuten und kostenlos: Was für eine Feier ist es, wer ist dabei, und welche Geschichten aus Ihrem Jahr gehören in die Show? Danach erhalten Sie ein schriftliches Angebot, in dem die Anfahrt ausgewiesen ist.",
          "Abstimmung mit dem Veranstaltungsort: Ablauf, Ton, Platz für die Bühnenshow.",
          "Am Abend: Aufbau rund 30 Minuten vor Beginn, danach läuft alles nach dem vereinbarten Ablauf.",
        ],
      },
      {
        type: "heading",
        text: "Anfahrt aus Regensburg: transparent im Angebot",
        id: "anfahrt",
      },
      {
        type: "paragraph",
        text:
          "In Regensburg selbst fällt keine Anfahrtspauschale an. Für alle anderen Orte steht die Anfahrt aus Regensburg im Angebot. Sie sehen also vorher, was auf Sie zukommt, und nachträglich kommt nichts hinzu.",
      },
      {
        type: "paragraph",
        text:
          "Emilians Einsatzgebiet sind Regensburg und die Städte bis etwa zwei Stunden Anfahrt. Zur Orientierung: Kelheim liegt rund 30 Minuten entfernt, Deggendorf rund 40 und Neumarkt in der Oberpfalz rund 45 Minuten. Nach Amberg ist es etwa eine Stunde, nach München und Erding sind es rund anderthalb Stunden.",
      },
      {
        type: "heading",
        text: "Regensburg und die Oberpfalz",
        id: "oberpfalz",
      },
      {
        type: "paragraph",
        text:
          "Hier sind die Wege am kürzesten. Neben Regensburg selbst gehören Amberg, Weiden, Neumarkt in der Oberpfalz und Cham zum Einsatzgebiet.",
      },
      {
        type: "heading",
        text: "München und Oberbayern",
        id: "muenchen",
      },
      {
        type: "paragraph",
        text:
          "München ist von Regensburg aus in rund anderthalb Stunden erreichbar. Dazu kommen Ingolstadt, Freising, Erding und Rosenheim. Für internationale Teams läuft das Programm auf Wunsch komplett auf Englisch oder zweisprachig.",
      },
      {
        type: "heading",
        text: "Nürnberg und Franken",
        id: "franken",
      },
      {
        type: "paragraph",
        text:
          "In Franken tritt Emilian in Nürnberg, Fürth und Erlangen auf, außerdem in Bamberg, Bayreuth und Würzburg. Die Formate sind überall dieselben: Close-up oder Bühnenshow, zugeschnitten auf Ihre Firma.",
      },
      {
        type: "heading",
        text: "Niederbayern und Schwaben",
        id: "niederbayern",
      },
      {
        type: "paragraph",
        text:
          "In Niederbayern gehören Landshut, Straubing, Deggendorf, Passau und Kelheim zum Einsatzgebiet, in Schwaben Augsburg.",
      },
      {
        type: "heading",
        text: "Welche Formate überall funktionieren",
        id: "formate",
      },
      {
        type: "list",
        items: [
          "Close-up: Zauberei direkt bei den Gästen, am Tisch und beim Empfang von Gruppe zu Gruppe, ohne Bühne und ohne Technik.",
          "Bühnenshow: Comedy und Mentalmagie für den ganzen Saal, mit 15, 30 oder 45 Minuten. Das Mikrofon bringt Emilian mit.",
          "Magic Dinner: Emilians eigenes Dinner im Restaurant Wald & Wiese in Sinzing bei Regensburg, mit Zauberei über das ganze Menü verteilt.",
          "Sprache: Deutsch, Englisch oder zweisprachig.",
        ],
      },
      {
        type: "callout",
        eyebrow: "Gut zu wissen.",
        text:
          "Für Weihnachtsfeiern gilt in ganz Bayern derselbe Vorlauf: 8 bis 12 Wochen. Die Freitage und Samstage im Dezember sind zuerst vergeben, ob in Regensburg, München oder Nürnberg.",
      },
      {
        type: "paragraph",
        text:
          "Wenn Sie eine Firmenfeier in Bayern planen, genügt eine Anfrage über das Formular mit Datum und Ort. Das Büro Emilian Leber meldet sich innerhalb von 24 Stunden. Nach dem Erstgespräch erhalten Sie ein schriftliches Angebot, in dem die Anfahrt bereits enthalten ist.",
      },
    ],
    relatedPages: [
      { title: "Zauberer Regensburg", href: "/zauberer/regensburg" },
      { title: "Zauberer München", href: "/zauberer/muenchen" },
      { title: "Zauberer Nürnberg", href: "/zauberer/nuernberg" },
      { title: "Zauberer Augsburg", href: "/zauberer/augsburg" },
      { title: "Zauberer Ingolstadt", href: "/zauberer/ingolstadt" },
      { title: "Zauberer Landshut", href: "/zauberer/landshut" },
      { title: "Zauberer Passau", href: "/zauberer/passau" },
      { title: "Zauberer Würzburg", href: "/zauberer/wuerzburg" },
      { title: "Zauberer für Firmenfeiern", href: "/firmenfeiern" },
      { title: "Zauberer für die Weihnachtsfeier", href: "/zauberer-weihnachtsfeier" },
    ],
  },
];

export const FEATURED_SLUG = "zauberer-fuer-hochzeit-auswaehlen";

export const CATEGORIES = [
  "Alle",
  "Hochzeit",
  "Firmenfeiern",
  "Magic Dinner",
  "Buchung",
  "Hinter den Kulissen",
  "Hintergrund",
];

export const getRelatedPosts = (slug: string, limit = 3): BlogPost[] => {
  const current = blogPosts.find((p) => p.slug === slug);
  if (!current) return blogPosts.slice(0, limit);
  const sameCat = blogPosts.filter(
    (p) => p.slug !== slug && p.category === current.category,
  );
  const others = blogPosts.filter(
    (p) => p.slug !== slug && p.category !== current.category,
  );
  return [...sameCat, ...others].slice(0, limit);
};
