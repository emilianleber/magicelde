/**
 * Texte für den Vorab-Render (scripts/seo-content.mjs): je Seite derselbe Inhalt
 * wie auf der sichtbaren Seite, verdichtet zu Fließtext. Dritte Person, Siezen,
 * keine Preise (Ausnahme: öffentlicher Kartenpreis des Magic Dinner).
 * Ohne Importe, damit die Datei isoliert geladen werden kann.
 */
export interface VorabSeite {
  h1: string;
  lead: string;
  sections: { h2: string; body?: string; bullets?: string[] }[];
  faqs: { q: string; a: string }[];
  service?: { name: string; serviceType: string };
}

/** 2 bis 3 Sätze über Emilian Leber, dritte Person, aus Ueber.tsx. */
export const BIO: string =
  "Emilian Leber ist Zauberer und Showact aus Regensburg. Mit acht Jahren bekam er zu Weihnachten einen Zauberkasten geschenkt, die ersten Kartentricks brachte er sich selbst bei. Heute steht er auf Hochzeiten, Firmenfeiern und bei seinem eigenen Magic Dinner im Restaurant Wald & Wiese auf der Bühne, er stand zweimal im Finale einer TV-Talentshow und gewann 2024 den Kreativpreis bei Talents of Magic.";

/** Genau 3 allgemeine Fragen (Kosten ohne Betrag, Anlässe, Einsatzgebiet). */
export const ALLGEMEINE_FRAGEN: { q: string; a: string }[] = [
  {
    q: "Was kostet ein Zauberer?",
    a: "Das hängt von Format, Dauer und Anfahrt ab. Nach dem Erstgespräch am Telefon gibt es von Emilian Leber ein schriftliches Angebot mit festem Preis.",
  },
  {
    q: "Für welche Anlässe tritt Emilian Leber auf?",
    a: "Emilian Leber tritt auf Hochzeiten, Firmenfeiern und privaten Festen auf und veranstaltet sein eigenes Magic Dinner. Er zaubert als Close-up direkt an den Tischen, als Bühnenshow für alle im Raum oder in einer Kombination aus beidem.",
  },
  {
    q: "Wo tritt Emilian Leber auf?",
    a: "Emilian Leber tritt in Regensburg und in ganz Deutschland auf, zum Beispiel in München, Nürnberg, Augsburg, Ingolstadt, Landshut, Passau und Straubing. Weitere Orte sind auf Anfrage möglich.",
  },
];

const KOSTEN = {
  q: "Was kostet ein Zauberer?",
  a: "Das hängt von Format, Dauer und Anfahrt ab. Nach dem Erstgespräch gibt es ein schriftliches Angebot mit festem Preis.",
};

const BUEHNE = {
  q: "Braucht Emilian eine Bühne?",
  a: "Für Close-up braucht Emilian Leber nichts, er zaubert direkt an den Tischen. Für die Bühnenshow reichen ein Mikrofon und ein paar Meter Platz, den jeder gut sieht.",
};

const WO = {
  q: "Wo tritt Emilian auf?",
  a: "In Regensburg und in ganz Deutschland, zum Beispiel in München, Nürnberg, Augsburg, Ingolstadt, Landshut, Passau und Straubing. Weitere Orte gern auf Anfrage.",
};

const ABLAUF_BUCHUNG: string[] = [
  "Anfrage: Datum, Ort und Anlass genügen. Das Büro Emilian Leber meldet sich mit einem Termin für das Telefonat.",
  "Erstgespräch: Zwanzig Minuten am Telefon mit Emilian. Die Gastgeber erzählen von ihrer Feier, Emilian macht Vorschläge.",
  "Angebot: ein fester Preis, schriftlich, mit allem aus dem Gespräch.",
  "Der Abend: Emilian ist früh da, stimmt sich mit Location und DJ ab und spielt.",
];

const STAEDTE =
  "Regensburg, München, Nürnberg, Augsburg, Ingolstadt, Landshut, Passau, Straubing, Würzburg, Bamberg, Amberg und Deggendorf";

export const VORAB: Record<string, VorabSeite> = {
  "/": {
    h1: "Zauberer Emilian Leber aus Regensburg: Zauberei für Hochzeit, Firmenfeier und private Feier",
    lead: "Emilian Leber ist Zauberer aus Regensburg und tritt am Tisch und auf der Bühne auf, für Hochzeiten, Firmenfeste und private Feiern. Er gewann den Kreativpreis bei Talents of Magic, stand zweimal im Finale einer TV-Talentshow und ist bei Google mit 5,0 Sternen bewertet.",
    sections: [
      {
        h2: "Was macht ein Zauberer auf Ihrer Feier?",
        body: "Ein Zauberer gibt den Gästen etwas, das sie gemeinsam erleben. Niemand muss tanzen, singen oder auf die Bühne, wenn er nicht mag. Bei Emilian Leber passen drei Möglichkeiten in fast jeden Ablauf.",
        bullets: [
          "Close-up am Tisch: Emilian geht von Gruppe zu Gruppe. Karten, Ringe und geliehene Handys verwandeln sich direkt in den Händen der Gäste. Die Dauer wird abgesprochen, Technik ist nicht nötig. Passend zum Empfang und zwischen den Gängen.",
          "Show auf der Bühne: ein Programmpunkt für alle gleichzeitig mit 15, 30 oder 45 Minuten. Gäste kommen mit auf die Bühne, das Finale gehört dem ganzen Saal. Benötigt werden ein Mikrofon und etwas Platz.",
          "Kombiniert: Beim Empfang lernen die Gäste Emilian am Tisch kennen, später steht er auf der Bühne. Das passt zu Hochzeit, Jubiläum und Gala.",
        ],
      },
      {
        h2: "So passt die Zauberei in den Abend",
        body: "Der folgende Ablauf ist ein Beispiel. Im Erstgespräch passt Emilian Leber ihn an die jeweilige Feier an.",
        bullets: [
          "Empfang: Close-up zwischen den Gästen. Das Eis ist gebrochen, bevor alle sitzen.",
          "Dinner: Zauberei am Tisch zwischen den Gängen, ohne Wartezeit und ohne Loch im Programm.",
          "Show: 15, 30 oder 45 Minuten auf der Bühne. Der Moment, den alle gemeinsam erleben.",
          "Danach: Die Tanzfläche geht auf, und an der Bar wird noch gerätselt, wie das ging.",
        ],
      },
      {
        h2: "Firmenfeier und Hochzeit",
        body: "Auf der Firmenfeier ist die Zauberei von Emilian Leber ein Programmpunkt, bei dem das ganze Team mitmacht. Er passt vor oder nach dem Essen in den Abend, Ablauf und Raum klärt Emilian vorab am Telefon. Für die Weihnachtsfeier lohnt sich eine frühe Anfrage, weil der Dezember schnell voll ist. Auf der Hochzeit zaubert Emilian beim Sektempfang zwischen den Gästen, während das Brautpaar beim Fotografen ist. Er füllt die Zeit zwischen Trauung und Essen und zeigt am Abend einen Effekt, der nur für das Brautpaar gemacht ist.",
      },
      {
        h2: "Über Emilian Leber",
        body: "Emilian Leber kommt aus Regensburg. Er zaubert ohne Frack und Zylinder, dafür mit viel Humor und immer mitten unter den Leuten. Wer mitmachen möchte, macht mit, vorgeführt wird bei ihm niemand. Emilian Leber stand zweimal im Finale einer TV-Talentshow, und sein eigenes Magic Dinner im Restaurant Wald & Wiese läuft im dritten Jahr.",
      },
      {
        h2: "Von der Anfrage bis zum Applaus",
        bullets: ABLAUF_BUCHUNG,
      },
      {
        h2: "Das Erstgespräch: erst reden, dann buchen",
        body: "Das Erstgespräch mit Emilian Leber dauert zwanzig Minuten am Telefon und ist kostenlos und unverbindlich. Die Gastgeber erzählen von ihrer Feier, Emilian schlägt vor, was passt. Danach kommt ein Angebot mit festem Preis.",
      },
    ],
    faqs: [
      {
        q: "Müssen Gäste mitmachen?",
        a: "Nein. Wer Lust hat, macht mit, alle anderen schauen zu. Emilian führt niemanden vor.",
      },
      BUEHNE,
      {
        q: "Wie lange dauert ein Auftritt?",
        a: "Die Bühnenshow gibt es mit 15, 30 oder 45 Minuten. Wie lange Close-up sinnvoll ist, hängt von der Gästezahl ab und wird im Erstgespräch festgelegt.",
      },
      {
        q: "Wie früh sollten wir anfragen?",
        a: "Für Hochzeiten und Samstage im Sommer am besten einige Monate vorher. Für Weihnachtsfeiern sind die Dezembertermine meist zuerst vergeben.",
      },
      KOSTEN,
    ],
  },

  "/hochzeit": {
    h1: "Zauberer für die Hochzeit in Regensburg und ganz Bayern: Emilian Leber",
    lead: "Emilian Leber ist Zauberer aus Regensburg und tritt auf Hochzeiten in ganz Deutschland auf. Er zaubert beim Sektempfang direkt zwischen den Gästen und am Abend als Show für die ganze Gesellschaft. Bei Google ist er mit 5,0 Sternen bewertet.",
    sections: [
      {
        h2: "Wofür Paare einen Zauberer zur Hochzeit buchen",
        body: "Paare buchen Emilian Leber für die Zeit, in der sonst wenig passiert: während der Fotos, zwischen den Gängen und vor dem ersten Tanz. Die Gäste müssen nichts können und nichts vorbereiten. Sie halten die Karten selbst in der Hand und erleben den Moment aus nächster Nähe.",
      },
      {
        h2: "Aus Gästen wird eine Gesellschaft",
        body: "Auf einer Hochzeit treffen Familien, Freunde und Kollegen aufeinander, die sich nicht kennen. Wer zusammen staunt, kommt ins Gespräch.",
        bullets: [
          "Kein Leerlauf: Bei Sektempfang, Fotos und Umbau zaubert Emilian zwischen den Gästen.",
          "Alle kommen ins Gespräch: Oma, Trauzeuge und Studienfreunde lachen über dasselbe. Danach kennt man sich.",
          "Ein Moment nur für das Brautpaar: Ein Effekt am Abend ist für beide gemacht. Welcher, bleibt bis dahin geheim.",
        ],
      },
      {
        h2: "So passt die Zauberei in den Hochzeitstag",
        body: "Der folgende Ablauf ist ein Beispiel. Im Erstgespräch passt Emilian Leber ihn an die Feier an.",
        bullets: [
          "Sektempfang: Das Brautpaar ist beim Fotografen, Emilian zaubert zwischen den Gästen.",
          "Essen: Zauberei am Tisch zwischen den Gängen. Niemand wartet auf den nächsten Teller.",
          "Show: ein kurzer Auftritt für alle, bevor getanzt wird, mit dem Moment für das Brautpaar.",
          "Tanzfläche: Emilian verabschiedet sich, die Stimmung bleibt.",
        ],
      },
      {
        h2: "Drei Formate für die Hochzeit",
        bullets: [
          "Close-up: Zauberei direkt in den Händen der Gäste, ideal für Empfang und Essen. Die Dauer richtet sich nach der Gästezahl, Technik ist nicht nötig.",
          "Show: ein Auftritt von 15, 30 oder 45 Minuten für die ganze Gesellschaft, mit einem Effekt für das Brautpaar.",
          "Beides: tagsüber nah bei den Gästen, abends der gemeinsame Höhepunkt.",
        ],
      },
      {
        h2: "Von der Anfrage bis zum Applaus",
        bullets: ABLAUF_BUCHUNG,
      },
      {
        h2: "Hochzeiten in ganz Deutschland",
        body: "Emilian Leber kommt aus Regensburg und fährt zur Location des Brautpaars, egal ob Schloss, Stadel oder Wirtshaus. Zu seinen Einsatzorten gehören " + STAEDTE + ".",
      },
    ],
    faqs: [
      {
        q: "Was macht ein Zauberer auf einer Hochzeit?",
        a: "Er unterhält die Gäste in den Pausen des Tages: beim Sektempfang, zwischen den Gängen und mit einer kurzen Show am Abend. Emilian Leber zaubert dabei direkt zwischen den Gästen statt weit weg auf einer Bühne.",
      },
      {
        q: "Kann Emilian eine Überraschung sein?",
        a: "Ja. Im Erstgespräch wird geklärt, wer eingeweiht ist und wann er dazukommt.",
      },
      {
        q: "Müssen Gäste mitmachen?",
        a: "Nein. Wer Lust hat, macht mit, alle anderen schauen zu. Emilian führt niemanden vor.",
      },
      BUEHNE,
      {
        q: "Wie früh sollten wir anfragen?",
        a: "Für Samstage im Sommer am besten einige Monate vorher.",
      },
      {
        q: "Was kostet ein Zauberer auf der Hochzeit?",
        a: "Das hängt von Format, Dauer und Anfahrt ab. Nach dem Erstgespräch erhalten Sie ein schriftliches Angebot mit festem Preis.",
      },
      {
        q: "Für wie viele Gäste eignet sich das?",
        a: "Close-up funktioniert in kleinen Runden genauso wie bei großen Gesellschaften. Bei vielen Gästen plant Emilian mehr Zeit ein oder ergänzt eine Show für alle.",
      },
      WO,
      {
        q: "Wie läuft die Buchung ab?",
        a: "Sie schicken Datum, Ort und Anlass. Das Büro Emilian Leber meldet sich für ein Erstgespräch am Telefon, danach erhalten Sie ein schriftliches Angebot mit festem Preis.",
      },
    ],
    service: { name: "Zauberer für die Hochzeit", serviceType: "Zauberer für Hochzeiten" },
  },

  "/firmenfeiern": {
    h1: "Zauberer für Firmenfeier, Sommerfest und Jubiläum in Bayern: Emilian Leber",
    lead: "Emilian Leber ist Zauberer und Showact aus Regensburg. Für Unternehmen in ganz Deutschland zaubert er direkt an den Tischen und als Show auf der Bühne, mit 15, 30 oder 45 Minuten. Bei Google ist er mit 5,0 Sternen bewertet.",
    sections: [
      {
        h2: "Warum Unternehmen einen Zauberer zur Firmenfeier buchen",
        body: "Firmen buchen Emilian Leber, wenn ein Abend mehr sein soll als Essen und Reden. Seine Zauberei bringt Menschen ins Gespräch, die sonst nur E-Mails austauschen. Ablauf, Raum und Technik klärt Emilian vorab am Telefon, damit am Abend niemand aus dem Team etwas organisieren muss.",
      },
      {
        h2: "Ein Abend, über den am Montag geredet wird",
        body: "Neue Kolleginnen, alte Hasen, die Geschäftsführung: Nach zehn Minuten lachen alle über dasselbe.",
        bullets: [
          "Das Team rückt zusammen: Wer zusammen staunt, redet miteinander, auch über Abteilungen hinweg.",
          "Passt in den Ablauf: Die Show gibt es mit 15, 30 oder 45 Minuten, vor oder nach dem Essen.",
          "Vorab geklärt: Ablauf, Raum und Technik bespricht Emilian mit dem Unternehmen am Telefon.",
        ],
      },
      {
        h2: "Formate: am Tisch, auf der Bühne oder beides",
        bullets: [
          "Close-up: Emilian geht von Tisch zu Tisch und von Gruppe zu Gruppe, ohne Bühne und ohne Technik. Die Dauer richtet sich nach der Gästezahl.",
          "Bühnenshow: ein fester Programmpunkt für alle im Raum mit 15, 30 oder 45 Minuten. Gäste dürfen mit auf die Bühne, niemand muss. Für die Show wird ein Mikrofon benötigt.",
          "Beides: erst im Kleinen beim Empfang, später das Finale für alle. So bekommt jeder etwas mit.",
        ],
      },
      {
        h2: "So passt die Zauberei in den Firmenabend",
        body: "Der folgende Ablauf ist ein Beispiel. Im Erstgespräch passt Emilian Leber ihn an die Feier an.",
        bullets: [
          "Empfang: Close-up zwischen den Gästen. Das Eis ist gebrochen, bevor alle sitzen.",
          "Essen: Zauberei am Tisch zwischen den Gängen, ohne Loch im Programm.",
          "Show: 15, 30 oder 45 Minuten auf der Bühne, für alle im Raum.",
          "Danach: Die Gäste haben ein Thema für den Rest des Abends.",
        ],
      },
      {
        h2: "Von der Anfrage bis zum Applaus",
        bullets: ABLAUF_BUCHUNG,
      },
      {
        h2: "Firmenfeiern in ganz Deutschland",
        body: "Emilian Leber kommt aus Regensburg und fährt zur Location des Unternehmens, vom Besprechungsraum bis zum Festsaal. Zu seinen Einsatzorten gehören " + STAEDTE + ".",
      },
    ],
    faqs: [
      {
        q: "Was macht ein Zauberer auf einer Firmenfeier?",
        a: "Er sorgt für einen gemeinsamen Programmpunkt. Emilian Leber zaubert beim Empfang und am Tisch zwischen den Gästen und zeigt auf Wunsch eine Bühnenshow für alle im Raum.",
      },
      {
        q: "Müssen Mitarbeitende mitmachen?",
        a: "Nein. Wer Lust hat, macht mit, alle anderen schauen zu. Emilian führt niemanden vor.",
      },
      BUEHNE,
      {
        q: "Wie lange dauert ein Auftritt?",
        a: "Die Bühnenshow gibt es mit 15, 30 oder 45 Minuten. Wie lange Close-up sinnvoll ist, hängt von der Gästezahl ab.",
      },
      {
        q: "Arbeitet Emilian mit Agenturen zusammen?",
        a: "Ja. Agenturen und Locations fragen über dasselbe Formular an.",
      },
      KOSTEN,
      {
        q: "Für wie viele Gäste eignet sich das?",
        a: "Close-up funktioniert in kleinen Teams genauso wie bei großen Feiern. Bei vielen Gästen empfiehlt sich zusätzlich die Bühnenshow, damit alle etwas erleben.",
      },
      WO,
      {
        q: "Wie läuft die Buchung ab?",
        a: "Sie schicken Datum, Ort und Anlass. Das Büro Emilian Leber meldet sich für ein kurzes Telefonat, danach erhalten Sie ein schriftliches Angebot mit festem Preis.",
      },
    ],
    service: { name: "Zauberer für die Firmenfeier", serviceType: "Zauberer und Showact für Firmenfeiern" },
  },

  "/zauberer-weihnachtsfeier": {
    h1: "Zauberer für die Weihnachtsfeier in Regensburg und Bayern: Emilian Leber",
    lead: "Emilian Leber ist Zauberer und Showact aus Regensburg. Auf Weihnachtsfeiern in ganz Deutschland zaubert er direkt an den Tischen und als Show für das ganze Team. Die Dezembertermine sind zuerst vergeben, wer früh anfragt, hat die Wahl.",
    sections: [
      {
        h2: "Warum Unternehmen Emilian Leber zur Weihnachtsfeier holen",
        body: "Im Dezember ist Emilian Leber am häufigsten gebucht. Unternehmen holen ihn, weil er ohne großen Aufbau in jedes Restaurant und jeden Saal passt und weil vom Azubi bis zur Geschäftsführung alle über dasselbe lachen. Wer einen Freitag oder Samstag möchte, fragt am besten schon im Frühjahr an. Weihnachtsfeiern begleitet Emilian von November bis Januar.",
      },
      {
        h2: "Dieses Jahr mal kein Wichteln",
        body: "Essen, Rede, nach Hause: So laufen viele Weihnachtsfeiern. Mit einem Zauberer am Tisch wird daraus ein Abend, an den sich das Team erinnert.",
        bullets: [
          "Etwas Neues: ein Programmpunkt, den die meisten so nah noch nie erlebt haben.",
          "Für alle im Team: Vom Azubi bis zur Chefin lachen alle über dasselbe.",
          "Früh planen: Freitage und Samstage im Dezember sind schnell vergeben.",
        ],
      },
      {
        h2: "So passt die Zauberei in die Weihnachtsfeier",
        body: "Der folgende Ablauf ist ein Beispiel. Im Erstgespräch passt Emilian Leber ihn an die Feier an.",
        bullets: [
          "Ankommen: Close-up beim Glühwein. Das Eis ist gebrochen, bevor alle sitzen.",
          "Essen: Zauberei am Tisch zwischen den Gängen.",
          "Show: 15, 30 oder 45 Minuten für alle im Raum.",
          "Danach: Der Abend hat sein Gesprächsthema.",
        ],
      },
      {
        h2: "Formate: am Tisch, auf der Bühne oder beides",
        bullets: [
          "Close-up: Emilian geht von Tisch zu Tisch und von Gruppe zu Gruppe, ohne Bühne und ohne Technik. Die Dauer richtet sich nach der Gästezahl.",
          "Bühnenshow: ein fester Programmpunkt für alle im Raum mit 15, 30 oder 45 Minuten. Gäste dürfen mit auf die Bühne, niemand muss.",
          "Beides: erst im Kleinen beim Empfang, später das Finale für alle. So bekommt jeder etwas mit.",
        ],
      },
      {
        h2: "Von der Anfrage bis zum Applaus",
        bullets: ABLAUF_BUCHUNG,
      },
      {
        h2: "Weihnachtsfeiern in ganz Deutschland",
        body: "Emilian Leber kommt aus Regensburg und fährt zur Feier, ins Restaurant genauso wie in die Firma. Zu seinen Einsatzorten gehören " + STAEDTE + ". Bei Google ist Emilian Leber mit 5,0 Sternen bewertet.",
      },
    ],
    faqs: [
      {
        q: "Was macht ein Zauberer auf einer Weihnachtsfeier?",
        a: "Er sorgt für einen gemeinsamen Programmpunkt. Emilian Leber zaubert beim Ankommen und am Tisch zwischen den Gästen und zeigt auf Wunsch eine Bühnenshow für alle im Raum.",
      },
      {
        q: "Wie früh sollten wir anfragen?",
        a: "So früh wie möglich. Die Dezembertermine sind meist zuerst vergeben.",
      },
      {
        q: "Geht das auch im Restaurant?",
        a: "Ja. Für Close-up braucht Emilian keine Bühne, er zaubert direkt an den Tischen.",
      },
      {
        q: "Müssen Mitarbeitende mitmachen?",
        a: "Nein. Wer Lust hat, macht mit, alle anderen schauen zu.",
      },
      {
        q: "Wie lange dauert ein Auftritt?",
        a: "Die Bühnenshow gibt es mit 15, 30 oder 45 Minuten. Close-up richtet sich nach der Gästezahl.",
      },
      KOSTEN,
      {
        q: "Für wie viele Gäste eignet sich das?",
        a: "Close-up funktioniert an einem langen Tisch genauso wie bei großen Feiern. Bei vielen Gästen empfiehlt sich zusätzlich die Bühnenshow.",
      },
      WO,
      {
        q: "Wie läuft die Buchung ab?",
        a: "Sie schicken Datum, Ort und Anlass. Das Büro Emilian Leber meldet sich für ein kurzes Telefonat, danach erhalten Sie ein schriftliches Angebot mit festem Preis.",
      },
    ],
    service: { name: "Zauberer für die Weihnachtsfeier", serviceType: "Zauberer und Showact für Weihnachtsfeiern" },
  },

  "/zauberer-sommerfest": {
    h1: "Zauberer für das Sommerfest in Bayern: Emilian Leber, Showact ohne Bühne und Technik",
    lead: "Emilian Leber ist Zauberer aus Regensburg und tritt auf Sommerfesten in ganz Deutschland auf. Er zaubert draußen zwischen den Gästen, am Stehtisch, an der Bierbank und auf der Wiese. Bei Google ist er mit 5,0 Sternen bewertet.",
    sections: [
      {
        h2: "Warum Close-up zum Sommerfest passt",
        body: "Ein Sommerfest hat selten einen festen Ablauf. Close-up passt genau dazu: Es braucht keine Bühne, keinen Strom und keine Pause im Programm, drinnen wie draußen. Für den gemeinsamen Moment zeigt Emilian Leber zusätzlich eine kurze Show von 15, 30 oder 45 Minuten.",
      },
      {
        h2: "Staunen unter freiem Himmel",
        bullets: [
          "Mitten im Fest: Emilian geht von Gruppe zu Gruppe. Niemand muss den Platz wechseln oder das Gespräch unterbrechen.",
          "Erst Stille, dann Gelächter: Es passiert direkt in den Händen der Gäste. Einen Atemzug lang sagt niemand etwas, dann lacht der ganze Tisch.",
          "Gesprächsstoff für Montag: Wie Emilian das gemacht hat, wird am nächsten Arbeitstag in der Kaffeeküche weiterdiskutiert.",
        ],
      },
      {
        h2: "Formate: am Tisch, auf der Bühne oder beides",
        bullets: [
          "Close-up: Emilian geht von Tisch zu Tisch und von Gruppe zu Gruppe, ohne Bühne und ohne Technik. Die Dauer richtet sich nach der Gästezahl.",
          "Show: ein fester Programmpunkt für alle. Gäste dürfen mit auf die Bühne, niemand muss.",
          "Beides: erst im Kleinen beim Empfang, später das Finale für alle. So bekommt jeder etwas mit.",
        ],
      },
    ],
    faqs: [
      {
        q: "Was macht ein Zauberer auf einem Sommerfest?",
        a: "Er unterhält die Gäste dort, wo sie stehen. Emilian Leber zaubert von Gruppe zu Gruppe und zeigt auf Wunsch eine kurze Show für alle.",
      },
      {
        q: "Wie früh sollten wir anfragen?",
        a: "Für Juni und Juli am besten im Frühjahr.",
      },
      {
        q: "Müssen Mitarbeitende mitmachen?",
        a: "Nein. Wer Lust hat, macht mit, alle anderen schauen zu.",
      },
      KOSTEN,
      {
        q: "Geht das auch draußen?",
        a: "Ja. Close-up funktioniert im Garten, im Hof und auf der Terrasse. Für die Show sollte es einen windgeschützten Platz geben.",
      },
      WO,
    ],
    service: { name: "Zauberer für das Sommerfest", serviceType: "Zauberer und Showact für Sommerfeste" },
  },

  "/geburtstage": {
    h1: "Zauberer für Geburtstag und private Feier in Bayern: Emilian Leber",
    lead: "Emilian Leber ist Zauberer aus Regensburg. Auf runden Geburtstagen, Jubiläen und Familienfesten in ganz Deutschland zaubert er direkt zwischen den Gästen und auf Wunsch als kurze Show für alle. Bei Google ist er mit 5,0 Sternen bewertet.",
    sections: [
      {
        h2: "Zauberei für die Feier zuhause, im Wirtshaus oder im Saal",
        body: "Private Feiern bringen Menschen zusammen, die sich oft kaum kennen: Familie, Freunde, Kollegen. Zauberei aus nächster Nähe gibt allen dasselbe Gesprächsthema, vom Enkel bis zur Großtante. Emilian Leber zaubert als Close-up und als Show von 15, 30 oder 45 Minuten. Für Close-up ist keine Technik nötig.",
      },
      {
        h2: "Ein Abend, über den man spricht",
        body: "Die Zauberei von Emilian Leber ist kein Programm zum Absitzen. Emilian zaubert dort, wo die Gäste gerade stehen und sitzen.",
        bullets: [
          "Mitten unter den Gästen: am Tisch, im Garten oder im Wohnzimmer. Eine Bühne braucht es nicht.",
          "Für jedes Alter: Vom Enkel bis zur Großtante lachen alle über dasselbe.",
          "Ohne Aufwand: Die Gastgeber müssen nichts vorbereiten. Emilian bringt alles mit.",
        ],
      },
      {
        h2: "Ein Fest, von dem alle erzählen",
        bullets: [
          "Erst Stille, dann Gelächter: Es passiert direkt in den Händen der Gäste. Einen Atemzug lang sagt niemand etwas, dann lacht der ganze Tisch.",
          "Alle an einem Tisch: Wer zusammen staunt, redet miteinander, auch die, die sich vorher nicht kannten.",
          "Das Geburtstagskind im Mittelpunkt: Auf Wunsch gibt es einen Effekt nur für die Hauptperson des Abends.",
        ],
      },
      {
        h2: "Von der Anfrage bis zum Applaus",
        bullets: ABLAUF_BUCHUNG,
      },
      {
        h2: "Private Feiern in ganz Deutschland",
        body: "Emilian Leber kommt aus Regensburg und fährt zur Feier, ins Wohnzimmer genauso wie ins Wirtshaus. Zu seinen Einsatzorten gehören " + STAEDTE + ".",
      },
    ],
    faqs: [
      {
        q: "Lohnt sich ein Zauberer für eine kleine Feier?",
        a: "Ja. Close-up funktioniert gerade in kleinen Runden gut, weil jeder ganz nah dran ist.",
      },
      {
        q: "Müssen Gäste mitmachen?",
        a: "Nein. Wer Lust hat, macht mit, alle anderen schauen zu.",
      },
      KOSTEN,
      {
        q: "Ist das auch für Kinder geeignet?",
        a: "Die Zauberei richtet sich an Erwachsene, Kinder schauen gern mit zu. Ein eigenes Kinderprogramm ist es nicht.",
      },
      WO,
    ],
    service: { name: "Zauberer für Geburtstag und private Feier", serviceType: "Zauberer für Geburtstage und private Feiern" },
  },

  "/buehnenshow": {
    h1: "Bühnenshow von Zauberer Emilian Leber: 15, 30 oder 45 Minuten Zauberei für alle im Raum",
    lead: "Die Bühnenshow von Emilian Leber ist ein fester Programmpunkt für die ganze Gesellschaft. Es gibt sie in drei Längen: 15, 30 oder 45 Minuten. Bei Google ist Emilian Leber mit 5,0 Sternen bewertet.",
    sections: [
      {
        h2: "Zauberei mit dem Publikum",
        body: "In der Bühnenshow von Emilian Leber wird mit dem Publikum gezaubert, nicht nur davor. Gäste dürfen mit auf die Bühne, niemand muss und niemand wird vorgeführt. Benötigt werden ein Mikrofon und ein paar Meter Platz, den jeder gut sieht. Die Show passt zu Firmenfeier, Hochzeit und Gala.",
      },
      {
        h2: "Ein Programmpunkt, der trägt",
        body: "Die Show bündelt die Aufmerksamkeit des ganzen Raums und gibt dem Abend einen Höhepunkt.",
        bullets: [
          "Drei Längen: 15, 30 oder 45 Minuten, passend zum Ablauf.",
          "Mit dem Publikum: Gäste dürfen mitmachen, niemand muss.",
          "Wenig Technik: Ein Mikrofon und etwas Platz genügen.",
        ],
      },
      {
        h2: "Der Moment, den alle teilen",
        bullets: [
          "Alle schauen in eine Richtung: Für ein paar Minuten gibt es im ganzen Raum nur ein Thema.",
          "Gäste auf der Bühne: Wer möchte, macht mit. Niemand wird vorgeführt, und genau deshalb melden sich so viele.",
          "Applaus zum Schluss: ein Finale, nach dem der Abend eine neue Stimmung hat.",
        ],
      },
      {
        h2: "Von der Anfrage bis zum Applaus",
        bullets: ABLAUF_BUCHUNG,
      },
    ],
    faqs: [
      {
        q: "Wie lange dauert die Bühnenshow?",
        a: "Es gibt sie mit 15, 30 oder 45 Minuten. Welche Länge passt, klärt das Erstgespräch.",
      },
      BUEHNE,
      KOSTEN,
      {
        q: "Für wie viele Gäste eignet sich die Show?",
        a: "Für alle Feiern, bei denen die Gäste gemeinsam in eine Richtung schauen können. Bei großen Räumen ist ein Mikrofon nötig.",
      },
      {
        q: "Lässt sich die Show mit Close-up verbinden?",
        a: "Ja. Viele buchen Close-up zum Empfang und die Show als Höhepunkt am Abend.",
      },
    ],
    service: { name: "Bühnenshow", serviceType: "Zaubershow auf der Bühne" },
  },

  "/close-up": {
    h1: "Close-up-Zauberei mit Emilian Leber: Zaubern direkt in den Händen der Gäste",
    lead: "Close-up ist Zauberei aus nächster Nähe. Emilian Leber geht von Gruppe zu Gruppe und von Tisch zu Tisch und zaubert mit Karten, Münzen und geliehenen Gegenständen, oft in den Händen der Gäste selbst. Bei Google ist Emilian Leber mit 5,0 Sternen bewertet.",
    sections: [
      {
        h2: "Ohne Bühne, ohne Technik",
        body: "Close-up braucht keine Bühne, keine Technik und keine Pause im Programm. Das Format passt zum Sektempfang, zwischen die Gänge eines Essens und überall dorthin, wo Menschen zusammenstehen, also zu Empfang, Essen und Stehparty. Die Dauer richtet sich nach der Gästezahl.",
      },
      {
        h2: "Das Wunder passiert vor den Augen der Gäste",
        body: "Kein Abstand, keine Bühne, kein doppelter Boden. Genau das macht Close-up so stark.",
        bullets: [
          "Ganz nah: wenige Zentimeter Abstand. Jeder sieht alles.",
          "Überall möglich: Stehtisch, Bankett, Garten oder Wohnzimmer.",
          "Kein Aufbau: Emilian kommt, zaubert und der Abend läuft weiter.",
        ],
      },
      {
        h2: "So nah wie möglich",
        bullets: [
          "In den eigenen Händen: Die Karte liegt in der Hand des Gastes, und trotzdem ist sie plötzlich eine andere.",
          "Von Tisch zu Tisch: Jede Gruppe bekommt ihre eigenen Minuten. Niemand muss den Platz wechseln.",
          "Das Eis ist gebrochen: Wer gerade gemeinsam gestaunt hat, kommt leicht ins Gespräch.",
        ],
      },
      {
        h2: "Von der Anfrage bis zum Applaus",
        bullets: ABLAUF_BUCHUNG,
      },
    ],
    faqs: [
      {
        q: "Was ist Close-up-Zauberei?",
        a: "Zauberei aus nächster Nähe, direkt am Tisch oder im Stehen. Die Gäste sehen alles aus wenigen Zentimetern Entfernung und halten oft selbst etwas in der Hand.",
      },
      {
        q: "Müssen Gäste mitmachen?",
        a: "Nein. Wer Lust hat, macht mit, alle anderen schauen zu.",
      },
      KOSTEN,
      {
        q: "Für wie viele Gäste eignet sich Close-up?",
        a: "Für kleine Runden genauso wie für große Feiern. Bei vielen Gästen plant Emilian mehr Zeit ein oder ergänzt eine Show.",
      },
      {
        q: "Wann ist der beste Zeitpunkt?",
        a: "Beim Empfang und zwischen den Gängen, also immer dann, wenn sonst wenig passiert.",
      },
    ],
    service: { name: "Close-up-Zauberei", serviceType: "Close-up-Zauberei am Tisch" },
  },

  "/magic-dinner": {
    h1: "Magic Dinner in Regensburg: Menü und Zaubershow mit Emilian Leber im Wald & Wiese",
    lead: "Das Magic Dinner ist der eigene Abend von Zauberer Emilian Leber im Restaurant Wald & Wiese. Es gibt ein Menü in drei Gängen, dazwischen Zauberei direkt am Tisch und für den ganzen Raum. Der nächste Termin mit freien Plätzen ist Samstag, der 27. Februar 2027, eine Karte kostet 89,90 Euro pro Person. Der 20. Februar 2027 ist ausverkauft.",
    sections: [
      {
        h2: "Für wen sich das Magic Dinner eignet",
        body: "Das Magic Dinner von Emilian Leber hat bereits sechsmal in Folge stattgefunden. Der Abend eignet sich für Paare, Freundeskreise und kleine Teams und für alle, die Emilian erst erleben möchten, bevor sie ihn für die eigene Feier buchen. Bei Google ist Emilian Leber mit 5,0 Sternen bewertet.",
      },
      {
        h2: "Ein Abend in drei Gängen",
        body: "Der genaue Ablauf kann je Termin abweichen.",
        bullets: [
          "Ankommen: Platz nehmen, Getränke, die ersten Kunststücke am Tisch.",
          "Vorspeise: danach Zauberei für den ganzen Raum.",
          "Hauptgang: Zwischen den Tellern geht es am Tisch weiter.",
          "Dessert: zum Schluss das Finale für alle.",
        ],
      },
      {
        h2: "Essen gehen und staunen",
        bullets: [
          "Drei Gänge: ein Menü, kein Buffet. Die Gäste sitzen, essen und werden unterhalten.",
          "Zauberei am Tisch: Zwischen den Gängen kommt Emilian an jeden Tisch.",
          "Ein ganzer Abend: kein Programmpunkt am Rand, sondern der Grund, hinzugehen.",
          "Mittendrin statt davor: Es gibt keine weit entfernte Bühne. Emilian steht zwischen den Tischen, und jeder Platz ist ein guter Platz.",
        ],
      },
      {
        h2: "Magic Dinner für die eigene Feier",
        body: "Das Magic Dinner lässt sich auch privat buchen, als geschlossene Gesellschaft im Restaurant Wald & Wiese oder am eigenen Veranstaltungsort. Es passt für Firmenfeiern, Weihnachtsfeiern und Geburtstage.",
      },
      {
        h2: "Magic Dinner für Restaurants",
        body: "Restaurants können das Magic Dinner von Emilian Leber in ihr eigenes Haus holen. Die Anfrage läuft über das Formular, das Büro Emilian Leber meldet sich für ein kurzes Telefonat.",
        bullets: [
          "Fester Ablauf: Der Abend ist im Wald & Wiese erprobt und hat schon sechsmal funktioniert. Küche und Service wissen, wann was passiert.",
          "Werbung und Kartenverkauf: Plakat, Texte und Kartenverkauf kommen aus einer Hand.",
          "Ein Ansprechpartner vom ersten Gespräch bis zum Abend: Termin, Menü und Raum werden vorab gemeinsam festgelegt.",
        ],
      },
    ],
    faqs: [
      {
        q: "Was ist ein Magic Dinner?",
        a: "Ein Abend im Restaurant mit einem Menü in drei Gängen und einer Zaubershow von Emilian Leber. Gezaubert wird zwischen den Gängen, am Tisch und für den ganzen Raum.",
      },
      {
        q: "Was kostet eine Karte?",
        a: "89,90 Euro pro Person.",
      },
      {
        q: "Wo findet das Magic Dinner statt?",
        a: "Im Restaurant Wald & Wiese.",
      },
      {
        q: "Müssen wir mitmachen?",
        a: "Nein. Wer Lust hat, macht mit, alle anderen schauen zu.",
      },
      {
        q: "Lässt sich das Magic Dinner privat buchen?",
        a: "Ja. Das Magic Dinner gibt es auch als geschlossene Gesellschaft, zum Beispiel für eine Firmenfeier, eine Weihnachtsfeier oder einen Geburtstag: im Restaurant Wald & Wiese in Sinzing oder an Ihrem eigenen Veranstaltungsort. Die Anfrage läuft über das Formular.",
      },
      {
        q: "Können Restaurants das Format buchen?",
        a: "Ja. Restaurants schreiben über das Formular auf der Seite, das Büro Emilian Leber meldet sich für ein Telefonat.",
      },
      {
        q: "Für wen eignet sich der Abend?",
        a: "Für Paare, Freundeskreise und kleine Teams. Und für alle, die Emilian erleben möchten, bevor sie ihn für die eigene Feier anfragen.",
      },
    ],
    service: { name: "Magic Dinner", serviceType: "Dinnershow mit Menü und Zauberei" },
  },

  "/event-agenturen": {
    h1: "Zauberer für Eventagenturen und Planer in Bayern: Emilian Leber als verlässlich buchbarer Showact",
    lead: "Emilian Leber arbeitet mit Eventagenturen, Hochzeitsplanern und Locations zusammen. Agenturen buchen ihn als Showact für Firmenfeiern, Galas und Hochzeiten in ganz Deutschland. Es gibt feste Formate, klare Absprachen und einen Ansprechpartner.",
    sections: [
      {
        h2: "Verlässlichkeit für Planer",
        body: "Für Planer zählt Verlässlichkeit. Deshalb gibt es bei Emilian Leber feste Formate, klare Längen und einen Ansprechpartner im Büro Emilian Leber. Absprachen zu Ablauf, Raum und Technik laufen direkt mit der Agentur, nicht mit deren Kunden.",
      },
      {
        h2: "Planbar von der ersten Mail an",
        body: "Agenturen brauchen einen Programmpunkt, der sicher funktioniert und ihrem Kunden keine Arbeit macht.",
        bullets: [
          "Feste Formate: Close-up, Bühnenshow in drei Längen und das Magic Dinner.",
          "Ein Ansprechpartner: Das Büro Emilian Leber klärt Ablauf und Technik direkt mit der Agentur.",
          "Belegbar: TV-Auftritte, Auszeichnungen und Bewertungen für die Kundenpräsentation, darunter 5,0 Sterne bei Google.",
        ],
      },
      {
        h2: "Formate: am Tisch, auf der Bühne oder beides",
        bullets: [
          "Close-up: Emilian geht von Tisch zu Tisch und von Gruppe zu Gruppe, ohne Bühne und ohne Technik. Die Dauer richtet sich nach der Gästezahl.",
          "Bühnenshow: ein fester Programmpunkt für alle im Raum mit 15, 30 oder 45 Minuten. Gäste dürfen mit auf die Bühne, niemand muss.",
          "Beides: erst im Kleinen beim Empfang, später das Finale für alle. So bekommt jeder etwas mit.",
        ],
      },
      {
        h2: "Von der Anfrage bis zum Applaus",
        bullets: ABLAUF_BUCHUNG,
      },
      {
        h2: "Einsatzgebiet ganz Bayern",
        body: "Das Einsatzgebiet von Emilian Leber ist ganz Deutschland mit Schwerpunkt Bayern, darunter " + STAEDTE + ". Weitere Orte sind auf Anfrage möglich.",
      },
    ],
    faqs: [
      {
        q: "Wie läuft die Zusammenarbeit mit Agenturen?",
        a: "Sie schicken Datum, Ort und Anlass. Das Büro Emilian Leber meldet sich mit Verfügbarkeit und einem Angebot, das Sie an Ihren Kunden weitergeben können.",
      },
      BUEHNE,
      KOSTEN,
      {
        q: "Gibt es Material für die Kundenpräsentation?",
        a: "Ja: Fotos, den TV-Beitrag und eine Kurzbeschreibung der Formate.",
      },
      {
        q: "Kann das Magic Dinner in einer Location stattfinden?",
        a: "Ja. Der Abend ist im Restaurant Wald & Wiese erprobt und lässt sich auf andere Häuser übertragen.",
      },
    ],
    service: { name: "Showact für Eventagenturen und Planer", serviceType: "Zauberer und Showact für Agenturen, Planer und Locations" },
  },

  "/ueber-mich": {
    h1: "Emilian Leber: Zauberer aus Regensburg",
    lead: "Emilian Leber ist Zauberer und Showact aus Regensburg. Er zaubert mit Humor, ohne Zylinder und immer mitten unter den Leuten. Bei Google ist er mit 5,0 Sternen bewertet.",
    sections: [
      {
        h2: "Vom Zauberkasten auf die Bühne",
        body: "Mit acht Jahren bekam Emilian Leber zu Weihnachten einen Zauberkasten geschenkt, die ersten Kartentricks brachte er sich selbst bei. Heute steht er auf Hochzeiten, Firmenfeiern und bei seinem eigenen Magic Dinner im Restaurant Wald & Wiese auf der Bühne. Emilian Leber stand zweimal im Finale einer TV-Talentshow und gewann 2024 den Kreativpreis bei Talents of Magic.",
      },
      {
        h2: "Ein Zauberer, mit dem man gern am Tisch sitzt",
        body: "Emilian Leber kommt aus Regensburg. Er zaubert ohne Frack und Zylinder, dafür mit viel Humor und immer mitten unter den Leuten. Wer mitmachen möchte, macht mit, vorgeführt wird bei ihm niemand. Sein eigenes Magic Dinner im Wald & Wiese läuft im dritten Jahr.",
      },
      {
        h2: "Wofür Emilian Leber steht",
        bullets: [
          "Zauberei ohne Frack: kein Zylinder, kein Kaninchen. Dafür Humor und Nähe zu den Menschen.",
          "Niemand wird vorgeführt: Wer mitmacht, soll gut dastehen. Das ist die wichtigste Regel jedes Auftritts.",
          "Mitten unter den Leuten: Am liebsten zaubert Emilian dort, wo die Gäste gerade stehen.",
        ],
      },
      {
        h2: "Auszeichnungen und Fernsehen",
        bullets: [
          "Kreativpreis und Finalist bei Talents of Magic 2024.",
          "Finalist bei der TV-Talentshow The Greatest Talent 2023.",
          "Fernsehbeitrag von TVA über Emilian Leber.",
        ],
      },
      {
        h2: "Von der Anfrage bis zum Applaus",
        bullets: ABLAUF_BUCHUNG,
      },
    ],
    faqs: [
      {
        q: "Wer ist Emilian Leber?",
        a: "Ein Zauberer und Showact aus Regensburg. Er tritt auf Hochzeiten, Firmenfeiern und privaten Festen in ganz Deutschland auf und veranstaltet sein eigenes Magic Dinner.",
      },
      KOSTEN,
      {
        q: "Welche Auszeichnungen hat er?",
        a: "Kreativpreis und Finalist bei Talents of Magic 2024 sowie Finalist bei The Greatest Talent 2023.",
      },
      {
        q: "Wo kann man ihn live sehen?",
        a: "Beim Magic Dinner im Restaurant Wald & Wiese. Der nächste Termin mit freien Plätzen ist der 27. Februar 2027.",
      },
    ],
  },

  "/kontakt": {
    h1: "Kontakt zu Zauberer Emilian Leber in Regensburg",
    lead: "Das Büro Emilian Leber ist per Telefon, E-Mail und WhatsApp erreichbar. Für eine Terminanfrage geht es am schnellsten über das Formular auf der Kontaktseite.",
    sections: [
      {
        h2: "Drei Wege, ein Büro",
        bullets: [
          "Telefon: +49 155 63744696. Werktags ist das Büro Emilian Leber meist direkt erreichbar. Sonst genügt eine Nachricht auf der Mailbox, der Rückruf kommt.",
          "E-Mail: el@magicel.de. Für alles, was ein paar Sätze mehr braucht. Die Antwort kommt innerhalb von 24 Stunden.",
          "WhatsApp: für eine kurze Frage, eine Sprachnachricht oder ein Foto vom Saal.",
        ],
      },
      {
        h2: "Terminanfrage über das Formular",
        body: "Für die Anfrage reichen ein paar Angaben: Datum der Feier, Ort oder Location, Name, Telefon und E-Mail. Das Büro Emilian Leber prüft den Termin und meldet sich innerhalb von 24 Stunden für das Erstgespräch am Telefon. Die Anfrage ist unverbindlich und kostenlos.",
      },
      {
        h2: "Anschrift und Einsatzgebiet",
        body: "Emilian Leber, Reichsstiftstraße 18, 93055 Regensburg. Emilian Leber tritt in ganz Deutschland auf.",
      },
    ],
    faqs: [],
  },

  "/buchung": {
    h1: "Zauberer Emilian Leber buchen: Termin anfragen",
    lead: "Die Terminanfrage bei Zauberer Emilian Leber aus Regensburg führt in drei Schritten zum festen Angebot. Die Anfrage ist unverbindlich und kostenlos.",
    sections: [
      {
        h2: "Wann wird gefeiert? Die Anfrage",
        body: "Für die Anfrage reichen ein paar Angaben: Datum der Feier, Ort oder Location, Name, Telefon und E-Mail. Das Büro Emilian Leber prüft den Termin und meldet sich für ein kurzes Telefonat.",
      },
      {
        h2: "Von der Anfrage bis zum Applaus",
        bullets: ABLAUF_BUCHUNG,
      },
      {
        h2: "Welches Format passt?",
        body: "Wer vorab wissen möchte, ob Close-up, Bühnenshow oder beides zur Feier passt, nutzt den Show-Planer von Emilian Leber. Er macht aus drei Fragen einen unverbindlichen Vorschlag.",
      },
    ],
    faqs: [
      {
        q: "Was passiert nach der Anfrage?",
        a: "Das Büro Emilian Leber prüft den Termin und meldet sich für ein kurzes Telefonat. Danach erhalten Sie ein schriftliches Angebot.",
      },
      KOSTEN,
      {
        q: "Wie früh sollten wir anfragen?",
        a: "So früh wie möglich. Dezember und die Hochzeitsmonate sind zuerst vergeben.",
      },
      {
        q: "Ist die Anfrage verbindlich?",
        a: "Nein. Verbindlich wird es erst, wenn Sie das schriftliche Angebot bestätigen.",
      },
      {
        q: "Was sollten wir vorab wissen?",
        a: "Datum, Ort, Anlass und ungefähr die Gästezahl. Alles Weitere klärt das Erstgespräch.",
      },
    ],
  },

  "/show-planer": {
    h1: "Show-Planer von Zauberer Emilian Leber: Welche Show passt zu Ihrer Feier?",
    lead: "Der Show-Planer von Emilian Leber stellt drei Fragen und macht daraus einen Vorschlag. In einer Minute wissen Gastgeber, ob Close-up, Bühnenshow oder beides zu ihrem Abend passt.",
    sections: [
      {
        h2: "Drei Fragen, ein Vorschlag",
        body: "Der Vorschlag ist unverbindlich und lässt sich direkt in die Anfrage übernehmen. Die Einzelheiten klärt das Erstgespräch mit Emilian Leber.",
        bullets: [
          "Was wird gefeiert? Hochzeit, Firmenfeier, Weihnachtsfeier oder private Feier.",
          "Wie viele Gäste kommen? Bis 30, 30 bis 80 oder über 80.",
          "Wann soll gezaubert werden? Beim Empfang, zwischen den Gängen oder als Programmpunkt am Abend.",
        ],
      },
      {
        h2: "Mögliche Vorschläge",
        bullets: [
          "Close-up für alle: In kleiner Runde sitzt jeder nah genug dran. Emilian zaubert für die ganze Gruppe, ohne Bühne und ohne Technik.",
          "Bühnenshow: ein fester Programmpunkt, den alle gemeinsam erleben. Gäste dürfen mit auf die Bühne, niemand muss.",
          "Close-up und Show: Bei vielen Gästen erreicht Close-up allein nicht jeden Tisch. Die Show am Abend holt alle zusammen.",
          "Close-up: Emilian geht von Gruppe zu Gruppe und zaubert direkt in den Händen der Gäste. Ideal, solange noch nicht alle sitzen.",
        ],
      },
      {
        h2: "Formate: am Tisch, auf der Bühne oder beides",
        bullets: [
          "Close-up: Emilian geht von Tisch zu Tisch und von Gruppe zu Gruppe, ohne Bühne und ohne Technik. Die Dauer richtet sich nach der Gästezahl.",
          "Bühnenshow: ein fester Programmpunkt für alle im Raum mit 15, 30 oder 45 Minuten.",
          "Beides: erst im Kleinen beim Empfang, später das Finale für alle. So bekommt jeder etwas mit.",
        ],
      },
      {
        h2: "Von der Anfrage bis zum Applaus",
        bullets: ABLAUF_BUCHUNG,
      },
    ],
    faqs: [
      {
        q: "Was ist der Show-Planer?",
        a: "Ein kurzer Fragebogen mit drei Fragen. Er schlägt vor, ob Close-up, Bühnenshow oder beides zu Ihrer Feier passt.",
      },
      KOSTEN,
      BUEHNE,
      {
        q: "Ist der Vorschlag verbindlich?",
        a: "Nein. Er ist eine erste Orientierung. Das genaue Programm legt Emilian im Erstgespräch mit Ihnen fest.",
      },
      {
        q: "Was passiert mit meinen Angaben?",
        a: "Die Auswahl bleibt auf der Seite des Show-Planers. Gesendet wird erst etwas, wenn Sie das Anfrageformular abschicken.",
      },
    ],
  },

  "/presse": {
    h1: "Presse und Material: Zauberer Emilian Leber aus Regensburg",
    lead: "Die Presseseite von Emilian Leber bietet Berichte, Fotos und Biografie für Redaktionen und Veranstalter. Das Material ist mit Bildnachweis frei verwendbar.",
    sections: [
      {
        h2: "Emilian Leber in den Medien",
        bullets: [
          "Mittelbayerische, 7. Dezember 2026: Die Zeitung stellt Emilian Leber im Ressort Regionale Wirtschaft vor, als Zauberer auf der Bühne und als Gründer von Bookartist, einer Software, die Künstlerinnen und Künstlern Büroarbeit abnimmt.",
          "TVA Fernsehen, 2025: Interview im Studio mit einem Kartenkunststück für den Moderator und Mentalmagie mit dem Publikum.",
          "idowa Regensburg: Porträt über den Weg vom ersten Kunststück im Kinderzimmer bis zur Bühnenshow, mit Interview und Bühnenfotos.",
        ],
      },
      {
        h2: "Auszeichnungen",
        bullets: [
          "2025, TVA Fernsehen: Interview im bayerischen Regionalfernsehen.",
          "2024, Talents of Magic: Finalist und Kreativpreis der Fachjury für eine eigene Nummer aus Mentalmagie und Comedy.",
          "2024, Deutsche Jugendmeisterschaft: unter den besten 30 beim Magischen Zirkel von Deutschland, Sparte Mentalmagie.",
          "2023, Greatest Talent: aus über 400 Bewerbungen ins Fernsehfinale, Auftritt vor Studiopublikum.",
        ],
      },
      {
        h2: "Fotos und Portfolio",
        body: "Pressefotos von Emilian Leber stehen in Web-Auflösung zum Herunterladen bereit, dazu ein Portfolio als PDF. Der Bildnachweis lautet MagicEL / Emilian Leber. Fotos in Druckauflösung gibt es auf Anfrage.",
      },
      {
        h2: "Biografie in drei Längen",
        body: "Emilian Leber, geboren 2008, ist Zauberkünstler, Mentalmagier und Comedy-Entertainer aus Regensburg. Seit 2016 stand er über 200 Mal vor Publikum, vom Magic Dinner über Galaabende bis zu Firmenveranstaltungen mit 200 Gästen. 2023 war er Finalist bei Greatest Talent, 2024 Finalist und Kreativpreisträger bei Talents of Magic und unter den besten 30 der Deutschen Jugendmeisterschaft. 2025 folgte ein Interview im bayerischen Regionalfernsehen TVA. Sein Magic Dinner veranstaltet Emilian Leber im Restaurant Wald & Wiese in Sinzing bei Regensburg. Die Biografie gibt es auf der Presseseite in kurzer, mittlerer und langer Fassung.",
      },
      {
        h2: "Pressekontakt",
        body: "Für Interviews, Drehs und Fotos meldet sich das Büro Emilian Leber innerhalb von 24 Stunden. Presseanfragen gehen per E-Mail an el@magicel.de.",
      },
    ],
    faqs: [],
  },

  "/blog": {
    h1: "Magazin von Zauberer Emilian Leber: Ratgeber zu Zauberer, Hochzeit und Firmenfeier",
    lead: "Das Magazin von Zauberer Emilian Leber aus Regensburg ist ein Ratgeber für alle, die eine Feier planen. Die Artikel erklären, was ein Zauberer am Abend macht, wann er am besten auftritt und worauf es bei der Buchung ankommt.",
    sections: [
      {
        h2: "Zuerst lesen",
        body: "Ein empfohlener Artikel steht im Magazin von Emilian Leber ganz oben und bietet den Einstieg in das Thema.",
      },
      {
        h2: "Alle Artikel",
        body: "Alle Artikel des Magazins sind nach Datum sortiert und lassen sich nach Rubrik filtern.",
      },
      {
        h2: "Kurz erklärt",
        body: "Ein eigener Bereich erklärt Begriffe, die bei der Planung einer Feier fallen.",
      },
    ],
    faqs: [],
  },
};
