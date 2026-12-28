/**
 * Texte für die Landingpages "Format in Regensburg" (Design 2027):
 * dritte Person, Siezen, keine Preise (Ausnahme: öffentlicher Ticketpreis des Magic Dinner).
 * Fakten aus serviceFormats.ts, staedte.ts, staedte27.ts, events.ts, fragen.ts und
 * referenzen.ts; nichts hinzuerfunden. Veranstaltungsorte aus bekannteLocations dienen
 * nur der Orientierung und sind keine Aussage über Auftritte.
 */
export interface FormatStadtText {
  /** Gelbe Zeile im Hero, enthält Format und "Regensburg", 2 bis 5 Wörter mit Punkt, z. B. "Hochzeit in Regensburg." */
  heldTitel: string;
  /** 1 bis 2 Sätze im Hero. */
  heldText: string;
  /** Abschnitt 1 */
  kurzTitel: string; // normaler Satz, höchstens 8 Wörter
  kurz: string[]; // 2 bis 3 Absätze, mit Regensburg-Bezug
  /** Abschnitt 2: genau 4 Punkte */
  punkteTitel: string; // 2 bis 4 Wörter, wird in Versalien gesetzt
  punkte: { t: string; text: string }[];
  /** Abschnitt 3: Ablauf in genau 4 Schritten (von der Anfrage bis zum Auftritt oder Ablauf des Abends, je nach Format) */
  ablaufTitel: string; // 2 bis 4 Wörter, Versalien
  ablauf: { t: string; text: string }[];
  /** Abschnitt 4: Regensburg konkret, 1 bis 2 Absätze (Anfahrt, Umland, Orte nur als Orientierung) */
  ortTitel: string; // normaler Satz
  ort: string[];
  /** 5 bis 6 Fragen, mindestens 2 mit Regensburg-Bezug */
  fragen: { q: string; a: string }[];
  /** Überschrift über dem Anfrageformular, kurz, als Frage */
  anfrageTitel: string;
}

/** Schlüssel = slug aus serviceFormats.ts */
export const FORMAT_STADT: Record<string, FormatStadtText> = {
  hochzeit: {
    heldTitel: "Hochzeit in Regensburg.",
    heldText:
      "Emilian zaubert auf Ihrer Hochzeit in Regensburg: beim Sektempfang, während des Essens und vor dem Eröffnungstanz. Er wohnt in der Stadt und ist ohne lange Anreise bei Ihnen.",
    kurzTitel: "Zauberei für die Pausen Ihres Hochzeitstags.",
    kurz: [
      "Ein Hochzeitstag hat Wartezeiten. Nach der Trauung stehen die Gäste beim Sekt, während das Brautpaar fotografiert wird. Später vergeht Zeit zwischen den Gängen. Genau dort tritt Emilian auf, damit aus dem Warten ein Teil der Feier wird.",
      "Beim Empfang zeigt er Close-up, also Zauberei direkt bei den Gästen. Er geht von Gruppe zu Gruppe, und Verwandte, die sich vorher nicht kannten, haben danach ein gemeinsames Gesprächsthema. Während des Essens kommt er an die Tische. Vor dem Eröffnungstanz kann ein kurzes Bühnenprogramm für alle folgen.",
      "Regensburg ist Emilians Heimatstadt und sein Standort. Ob Sie in der Altstadt, in Stadtamhof oder in einem der Stadtteile feiern: Die Anfahrt ist kurz, und Fragen zu Ablauf und Raum lassen sich schnell klären.",
    ],
    punkteTitel: "Ein Künstler, der ganze Tag",
    punkte: [
      {
        t: "Der Sektempfang",
        text: "Die Gäste warten auf das Brautpaar. Emilian zaubert in dieser Zeit in kleinen Gruppen, mit Karten, Münzen und geliehenen Gegenständen.",
      },
      {
        t: "Zwischen den Gängen",
        text: "An jedem Tisch bleibt er 5 bis 7 Minuten. Die Abstände zwischen Vorspeise und Hauptgang fallen so kaum noch auf.",
      },
      {
        t: "Vor dem Tanz",
        text: "Ein Bühnenprogramm holt alle Gäste zusammen, bevor die Tanzfläche eröffnet wird. Die Länge richtet sich nach Ihrem Zeitplan.",
      },
      {
        t: "Auch nur ein Teil",
        text: "Sie müssen nicht alle drei Momente buchen. Bei einer Feier im engen Kreis reicht oft Close-up am Tisch, ganz ohne Mikrofon und Bühne.",
      },
    ],
    ablaufTitel: "Durch den Hochzeitstag",
    ablauf: [
      {
        t: "Erstgespräch vorab",
        text: "Am Telefon besprechen Sie mit Emilian den Tagesablauf, die Gästezahl und den gewünschten Ton. Auch Themen, die an diesem Tag nicht vorkommen sollen, nennen Sie hier.",
      },
      {
        t: "Nach der Trauung",
        text: "Emilian beginnt beim Sektempfang. Für Close-up genügen ihm vorher 15 Minuten Aufbau.",
      },
      {
        t: "Während des Essens",
        text: "Er stimmt sich mit dem Service ab und kommt zwischen den Gängen an die Tische. Das Essen wird dadurch nicht aufgehalten.",
      },
      {
        t: "Übergang zum Tanz",
        text: "Zum Schluss steht, wenn gewünscht, das Programm für den ganzen Saal. Danach gehört die Bühne der Musik.",
      },
    ],
    ortTitel: "Heiraten in Regensburg und im Umland.",
    ort: [
      "Emilian wohnt in Regensburg. Für Hochzeiten in der Stadt fällt die Anfahrt kaum ins Gewicht. In der Region Regensburg und in der Oberpfalz ist sie oft pauschal enthalten, bei weiteren Strecken steht sie als eigene Position im Angebot.",
      "Welchen Raum Sie für Ihre Feier gewählt haben, spielt für die Zauberei kaum eine Rolle. Close-up braucht nur einen halben Quadratmeter Tischfläche und funktioniert auch draußen beim Empfang. Für das Programm vor dem Tanz genügt eine freie Fläche mit guter Sicht.",
    ],
    fragen: [
      {
        q: "Wann am Hochzeitstag passt die Zauberei am besten?",
        a: "Am stärksten wirkt sie beim Sektempfang nach der Trauung, wenn die Gäste auf das Brautpaar warten. Ein zweiter guter Zeitpunkt liegt zwischen den Gängen an den Tischen. Ein Bühnenprogramm steht am besten direkt vor dem Eröffnungstanz.",
      },
      {
        q: "Wie früh sollten wir für eine Hochzeit in Regensburg anfragen?",
        a: "Für Hochzeiten von Mai bis September sind 8 bis 12 Wochen Vorlauf sinnvoll. Außerhalb der Saison reichen meist 4 bis 6 Wochen. Kurzfristige Anfragen prüft das Büro Emilian Leber trotzdem.",
      },
      {
        q: "Was kostet ein Zauberer für unsere Hochzeit?",
        a: "Der Preis hängt davon ab, wie viele Abschnitte des Tages Emilian begleitet, wie lange er bleibt und wie viele Gäste Sie erwarten. Die Saison spielt ebenfalls eine Rolle. Nach dem Erstgespräch am Telefon erhalten Sie ein schriftliches Angebot mit festem Preis.",
      },
      {
        q: "Wir feiern nur im kleinen Kreis. Lohnt sich das?",
        a: "Ja. Close-up funktioniert schon ab 5 Gästen und kommt ohne Mikrofon und ohne Bühne aus. In einer kleinen Runde entsteht die Wirkung durch die Nähe am Tisch.",
      },
      {
        q: "Unsere Gäste sprechen zum Teil kein Deutsch. Geht das?",
        a: "Üblich ist Deutsch. Auf Anfrage tritt Emilian auch auf Englisch auf, zum Beispiel bei Hochzeiten mit englischsprachigen Familien. Sagen Sie es am besten gleich bei der Anfrage.",
      },
      {
        q: "Kommt Emilian auch zu Hochzeiten außerhalb von Regensburg?",
        a: "Ja. Er ist in Regensburg zu Hause und tritt in ganz Deutschland auf. Bei längeren Strecken steht die Anfahrt als eigene Position im Angebot, bei einem späten Ende kann eine Übernachtung dazukommen.",
      },
    ],
    anfrageTitel: "Wann heiraten Sie?",
  },

  firmenfeier: {
    heldTitel: "Firmenfeier in Regensburg.",
    heldText:
      "Für Weihnachtsfeiern und Kundenabende in Regensburg bringt Emilian Close-up zum Empfang und eine Bühnenshow als Programmpunkt mit. Ton und Inhalt stimmt er vorher mit Ihnen ab.",
    kurzTitel: "Ein Programm, das zu Ihrem Haus passt.",
    kurz: [
      "Auf einer Firmenfeier sitzen Abteilungen an einem Tisch, die im Alltag wenig miteinander zu tun haben. Close-up beim Empfang bringt sie ins Gespräch. Eine Bühnenshow nach dem Hauptgang gibt dem Abend einen gemeinsamen Höhepunkt.",
      "Wie das in Regensburg aussehen kann, zeigt die Weihnachtsfeier von STRABAG mit 80 Gästen. Angefragt war eine reine Bühnenshow im Restaurant. Nach einem Blick auf Raum und Tische empfahl Emilian Close-up beim Glühweinempfang, Zauberei an den Tischen während des Essens und die Show nach dem Hauptgang.",
      "Mit Universität, OTH und vielen Unternehmen hat Regensburg eine lange Saison für Firmenfeiern, vor allem im Dezember. Emilian wohnt in der Stadt. Absprachen zu Raum und Technik gehen deshalb schnell.",
    ],
    punkteTitel: "Was Veranstalter bekommen",
    punkte: [
      {
        t: "Der Ton wird abgestimmt",
        text: "Ein Vorstandsessen verlangt einen anderen Auftritt als das Sommerfest der Belegschaft. Wie viel Humor im Programm steckt, legen Sie im Erstgespräch fest.",
      },
      {
        t: "Geschichten aus der Firma",
        text: "Auf Wunsch baut Emilian Firmeninhalte ein. Dafür schildern Sie ihm vorab, was das Haus ausmacht und worüber intern gern gelacht wird.",
      },
      {
        t: "Niemand wird vorgeführt",
        text: "Gäste machen nur freiwillig mit. Humor auf Kosten einzelner Kollegen gehört nicht zum Programm, ebenso wenig Politik oder Religion.",
      },
      {
        t: "Saubere Unterlagen",
        text: "Sie erhalten einen schriftlichen Vertrag und eine ordnungsgemäße Rechnung auf die Firma. Den Nachweis der Berufshaftpflicht gibt es auf Anfrage.",
      },
    ],
    ablaufTitel: "Von Anfrage bis Auftritt",
    ablauf: [
      {
        t: "Anfrage über das Formular",
        text: "Sie nennen Anlass, Datum und Gästezahl. Das Büro Emilian Leber meldet sich innerhalb von 24 Stunden.",
      },
      {
        t: "Erstgespräch am Telefon",
        text: "Etwa 20 Minuten, kostenlos. Emilian fragt nach Programm, Raum und Gästen und schlägt vor, an welcher Stelle des Abends welcher Auftritt sinnvoll ist.",
      },
      {
        t: "Angebot und Vertrag",
        text: "Sie erhalten ein schriftliches Angebot. Im Vertrag stehen Datum, Uhrzeit, Dauer, Technik und die vereinbarten Tabuthemen.",
      },
      {
        t: "Der Abend",
        text: "Emilian ist rechtzeitig vor Ort und stimmt sich mit Service und Technik ab. Sie können sich um Ihre Gäste kümmern.",
      },
    ],
    ortTitel: "Firmenfeiern in Regensburg und der Oberpfalz.",
    ort: [
      "Gefeiert wird in Regensburg im Restaurant oder in einem der bekannten Säle wie dem Marinaforum oder dem Kolpinghaus. Die Namen dienen hier nur der Orientierung. Emilian richtet das Programm nach dem Raum, den Sie gebucht haben.",
      "Weil er in Regensburg wohnt, ist die Anfahrt innerhalb der Stadt gering. Wird im Umland gefeiert, richtet sie sich nach der Entfernung und steht als eigene Position im Angebot.",
    ],
    fragen: [
      {
        q: "Wie früh sollten wir für eine Weihnachtsfeier in Regensburg anfragen?",
        a: "Für Termine im Dezember am besten 8 bis 12 Wochen vorher. Im übrigen Jahr reichen meist 4 bis 6 Wochen. Ist Ihr Termin schon nah, lohnt sich die Anfrage trotzdem, manchmal ist auch in 2 Wochen noch etwas möglich.",
      },
      {
        q: "Was kostet der Auftritt auf unserer Firmenfeier?",
        a: "Das hängt vom Format, von der Dauer und von der Gästezahl ab. Eingebaute Firmeninhalte bedeuten zusätzliche Vorbereitung und fließen ebenfalls ein. Nach dem Erstgespräch am Telefon erhalten Sie ein schriftliches Angebot mit festem Preis.",
      },
      {
        q: "Passt Zauberei auch zu einem förmlichen Abend mit der Geschäftsführung?",
        a: "Ja. Für solche Abende wählt Emilian einen zurückhaltenden Auftritt mit feinen Pointen und Mentalmagie. Es bleibt derselbe Künstler, nur anders dosiert. Was erwartet wird und was tabu ist, klären Sie vorab mit ihm.",
      },
      {
        q: "Für welche Größe eignet sich das?",
        a: "Für die Tafel mit 30 Gästen ebenso wie für die Gala mit rund 500. In Regensburg hat Emilian zum Beispiel für NEXTIME vor rund 30 Gästen im Prüfeninger Schlossgarten gezaubert und für STRABAG vor 80. Ab etwa 80 Gästen braucht die Bühnenshow ein Mikrofon.",
      },
      {
        q: "Können wir Empfang und Show an einem Abend verbinden?",
        a: "Ja, das ist bei Firmenfeiern die übliche Lösung: Close-up beim Empfang, die Bühnenshow als Höhepunkt. Der Preis dafür ist nicht die Summe zweier Einzelauftritte.",
      },
      {
        q: "Haben Sie Referenzen aus Regensburg?",
        a: "Ja. Emilian ist in Regensburg unter anderem für die Sparkasse, STRABAG, Steinhofer Ingenieure und bei einem Empfang der Stadt Regensburg aufgetreten. Die Aufträge sind auf der Seite Referenzen beschrieben.",
      },
    ],
    anfrageTitel: "Welche Feier steht an?",
  },

  "magic-dinner": {
    heldTitel: "Magic Dinner bei Regensburg.",
    heldText:
      "Ein Abend mit drei Gängen und drei Showblöcken im Restaurant Wald & Wiese in Sinzing, direkt vor den Toren Regensburgs. Karten gibt es im öffentlichen Vorverkauf.",
    kurzTitel: "Emilians eigener Abend, mit Menü.",
    kurz: [
      "Das Magic Dinner ist kein gebuchter Auftritt auf einer fremden Feier. Es ist Emilians eigener Abend, den er gemeinsam mit dem Restaurant Wald & Wiese in Sinzing bei Regensburg veranstaltet. Wer kommen möchte, kauft eine Karte.",
      "Die Küche serviert ein Menü mit drei Gängen. Zwischen den Gängen zeigt Emilian drei Showblöcke mit Zauberei, Mentalmagie und Comedy für den ganzen Raum. Danach mischt er sich unter die Gäste.",
      "Die Abende sind schnell ausgebucht, deshalb gibt es immer wieder Zusatztermine. Welcher Abend noch Plätze hat, steht oben auf dieser Seite und unter Tickets.",
    ],
    punkteTitel: "Der Abend in Zahlen",
    punkte: [
      {
        t: "Drei Gänge, drei Showblöcke",
        text: "Essen und Show wechseln sich ab. Während gegessen wird, pausiert die Show.",
      },
      {
        t: "Einlass 17 Uhr, Beginn 18 Uhr",
        text: "Zwischen Einlass und Beginn liegt eine Stunde. Sie können in Ruhe ankommen und Ihren Platz einnehmen.",
      },
      {
        t: "89,90 € pro Person",
        text: "Im Ticket sind das Menü und die Show enthalten. Den Vorverkauf wickelt der Anbieter okticket ab.",
      },
      {
        t: "Menü nach Wahl",
        text: "Das Menü gibt es mit Fleisch, vegetarisch oder vegan.",
      },
    ],
    ablaufTitel: "So läuft der Abend",
    ablauf: [
      {
        t: "Karte kaufen",
        text: "Karten gibt es online im Vorverkauf. Der Weg dorthin führt über die Ticketseite dieser Website.",
      },
      {
        t: "Ankommen in Sinzing",
        text: "Ab 17 Uhr ist das Restaurant Wald & Wiese für die Gäste des Abends geöffnet. Um 18 Uhr geht es los.",
      },
      {
        t: "Menü und Show im Wechsel",
        text: "Die Küche bringt die Gänge, dazwischen gehört der Raum Emilian. Alle Gäste sehen dieselben Showblöcke.",
      },
      {
        t: "Emilian an Ihrem Platz",
        text: "Nach den Showblöcken ist er im Raum unterwegs und bei den Gästen.",
      },
    ],
    ortTitel: "Sinzing liegt direkt neben Regensburg.",
    ort: [
      "Das Restaurant Wald & Wiese hat die Adresse Bruckdorfer Str. 42, 93161 Sinzing. Sinzing gehört zum Landkreis Regensburg und liegt direkt neben der Stadt.",
      "Das Magic Dinner lässt sich auch für eine eigene Feier anfragen, zum Beispiel für eine Firmenfeier oder einen Geburtstag. Der Abend findet dann als geschlossene Gesellschaft im Wald & Wiese statt oder an Ihrem Veranstaltungsort.",
    ],
    fragen: [
      {
        q: "Wann ist das nächste Magic Dinner bei Regensburg?",
        a: "Im Restaurant Wald & Wiese in Sinzing. Den nächsten Abend mit freien Plätzen zeigt die Seite Tickets, dort stehen auch Einlass und Beginn.",
      },
      {
        q: "Was kostet eine Karte und was ist enthalten?",
        a: "Eine Karte kostet 89,90 € pro Person. Enthalten sind das Menü mit drei Gängen und die Show.",
      },
      {
        q: "Ist das Magic Dinner in Regensburg selbst?",
        a: "Es findet in Sinzing statt, einer Gemeinde im Landkreis direkt vor den Toren der Stadt. Die Adresse lautet Bruckdorfer Str. 42, 93161 Sinzing.",
      },
      {
        q: "An wen wenden wir uns bei Unverträglichkeiten?",
        a: "Fragen zum Menü und zur Küche beantwortet das Restaurant Wald & Wiese direkt. Beim Zusatztermin stehen drei Varianten zur Wahl: mit Fleisch, vegetarisch oder vegan.",
      },
      {
        q: "Können wir das Magic Dinner für unsere eigene Feier buchen?",
        a: "Ja, im Wald & Wiese oder an Ihrem eigenen Veranstaltungsort. Für geschlossene Gesellschaften stellen Sie eine Anfrage über das Formular. Üblich sind 20 bis 50 Gäste. Restaurant und Menü werden getrennt über das Restaurant oder Ihren Caterer abgerechnet. Der Preis für Emilians Teil hängt vor allem von der Gästezahl ab. Nach dem Erstgespräch am Telefon erhalten Sie ein schriftliches Angebot mit festem Preis.",
      },
      {
        q: "Sitzen wir mit fremden Gästen im Raum?",
        a: "Am öffentlichen Abend ja, es ist eine Veranstaltung mit Kartenverkauf. Die Showblöcke sind für den ganzen Raum gedacht. Wer unter sich bleiben möchte, fragt das Magic Dinner als eigene Feier an.",
      },
    ],
    anfrageTitel: "Eigenes Magic Dinner geplant?",
  },

  "close-up": {
    heldTitel: "Close-up in Regensburg.",
    heldText:
      "Close-up ist Zauberei direkt bei den Gästen, am Stehtisch oder an der Tafel. Emilian wohnt in Regensburg und braucht dafür weder Bühne noch Technik.",
    kurzTitel: "Zauberei auf Armlänge, ohne Aufbau.",
    kurz: [
      "Bei Close-up gibt es keinen Abstand zwischen Künstler und Publikum. Emilian steht in einer kleinen Gruppe oder am Tisch und zaubert mit Karten, Münzen und Gegenständen, die er sich von den Gästen leiht. Vieles geschieht in den Händen der Zuschauer.",
      "In Regensburg hat er so zum Beispiel einen Empfang der Stadt begleitet, mit Gästen aus Wirtschaft und Politik. Close-up lief in den ersten 90 Minuten, bevor die Reden begannen. Bei der Weihnachtsfeier von NEXTIME im Prüfeninger Schlossgarten saßen rund 30 Gäste an einer Tafel, und die Zauberei kam direkt an den Platz.",
    ],
    punkteTitel: "Was Close-up ausmacht",
    punkte: [
      {
        t: "5 bis 7 Minuten je Tisch",
        text: "So lange bleibt Emilian bei einer Runde, dann geht er weiter. Das Gespräch am Tisch wird nur kurz unterbrochen.",
      },
      {
        t: "50 bis 80 Gäste in 90 Minuten",
        text: "Das ist der übliche Richtwert. Bei sehr vielen Gästen liegt die Grenze in dieser Zeit bei etwa 150.",
      },
      {
        t: "Kein Strom, kein Mikrofon",
        text: "Close-up kommt vollständig ohne Technik aus. Für den Aufbau genügen 15 Minuten.",
      },
      {
        t: "Leise genug für jeden Raum",
        text: "Wer sich weiter unterhalten möchte, wird nicht gestört. Das passt auch zu kleinen Feiern, bei denen eine Show zu laut wäre.",
      },
    ],
    ablaufTitel: "Ein Abend mit Close-up",
    ablauf: [
      {
        t: "Ankunft",
        text: "Emilian ist eine Viertelstunde vor Beginn da. Mit dem Service klärt er kurz, wann die Gänge kommen und welche Tische zuerst an der Reihe sind.",
      },
      {
        t: "Beim Stehempfang",
        text: "Er stellt sich zu einer Gruppe und beginnt. Die Gäste stehen im Halbkreis und sehen aus nächster Nähe zu.",
      },
      {
        t: "An den Tischen",
        text: "Sitzen die Gäste, kommt er zwischen den Gängen an jeden Tisch. Ein halber Quadratmeter freie Fläche reicht ihm.",
      },
      {
        t: "Abschluss",
        text: "Am Ende der vereinbarten Zeit verabschiedet er sich bei Ihnen. Danach geht der Abend mit Rede, Musik oder Dessert weiter.",
      },
    ],
    ortTitel: "In Regensburg ist Emilian schnell vor Ort.",
    ort: [
      "Emilian wohnt in Regensburg und braucht für Close-up nur, was in seine Taschen passt. Ob in der Altstadt, in Stadtamhof oder in einem der Stadtteile gefeiert wird: Der Raum muss nicht groß sein, weil weder Bühne noch Anlage gebraucht werden.",
      "In der Region Regensburg und in der Oberpfalz ist die Anfahrt oft pauschal im Angebot enthalten. Bei größerer Entfernung wird sie einzeln ausgewiesen.",
    ],
    fragen: [
      {
        q: "Was genau bedeutet Close-up?",
        a: "Close-up ist Zauberkunst direkt bei den Gästen. Emilian arbeitet mit Karten, Münzen, Mentalmagie und geliehenen Gegenständen, und die Zuschauer sehen aus etwa 30 Zentimetern zu. Eine Bühne gibt es dabei nicht.",
      },
      {
        q: "Wie viele Gäste erreicht Emilian in der gebuchten Zeit?",
        a: "In 90 Minuten sind es 50 bis 80 Gäste, wenn er 5 bis 7 Minuten pro Tisch bleibt. Für größere Gesellschaften wird die Zeit im Erstgespräch passend geplant.",
      },
      {
        q: "Geht Close-up auch draußen, etwa in einem Regensburger Innenhof?",
        a: "Ja, Close-up funktioniert im Freien problemlos. Bei starkem Wind sind Kartenstücke schwieriger, dann greift Emilian zu Münzen und Mentalmagie.",
      },
      {
        q: "Was kostet Close-up in Regensburg?",
        a: "Das hängt von der Dauer und der Gästezahl ab. Die Anfahrt ist innerhalb der Stadt gering, weil Emilian hier wohnt. Nach dem Erstgespräch am Telefon erhalten Sie ein schriftliches Angebot mit festem Preis.",
      },
      {
        q: "Unsere Feier ist klein. Ab wie vielen Gästen kommt Emilian?",
        a: "Ab 5 Gästen. Für Runden bis etwa 30 Gäste reicht oft Close-up am Tisch, ohne weiteren Programmpunkt.",
      },
      {
        q: "Können Gäste im Rollstuhl oder mit Hörbeeinträchtigung teilnehmen?",
        a: "Ja. Zu Gästen im Rollstuhl kommt Emilian an den Tisch. Für hörgeschädigte Gäste funktioniert Close-up auch ohne Worte.",
      },
    ],
    anfrageTitel: "Wo sollen die Gäste staunen?",
  },

  buehnenshow: {
    heldTitel: "Bühnenshow in Regensburg.",
    heldText:
      "Eine Zaubershow für den ganzen Saal, mit 15, 30 oder 45 Minuten. Regensburg ist Emilians Heimatstadt, die Wege zu Ihrem Saal sind kurz.",
    kurzTitel: "Ein Programmpunkt für alle im Saal.",
    kurz: [
      "Die Bühnenshow ist der Moment, in dem alle Gäste in dieselbe Richtung schauen. Emilian verbindet Mentalmagie mit Humor und bindet das Publikum ein. Jede Länge hat einen eigenen Aufbau mit Einstieg, Spannungsbogen und Finale.",
      "In Regensburg stand er damit zum Beispiel bei einer Mitarbeiterfeier der Sparkasse auf der Bühne, zwischen Vorstandsrede und Buffet. Im Turmtheater spielte er bei einem Varieté-Abend vor ausverkauftem Saal, in der Alten Mälzerei bei einem Galaabend.",
      "Emilian war 2023 Finalist bei Greatest Talent, einer Fernsehshow auf SAT.1. Bei Talents of Magic 2024 erreichte er das Finale und erhielt den Kreativpreis.",
    ],
    punkteTitel: "Die Länge wählen Sie",
    punkte: [
      {
        t: "15 Minuten",
        text: "Die kurze Fassung passt zwischen zwei Reden oder vor das Buffet. Sie unterbricht den Abend nicht, sie gliedert ihn.",
      },
      {
        t: "30 Minuten",
        text: "Die mittlere Fassung trägt einen eigenen Abschnitt des Abends. Auf den Einstieg folgen ein Mentalstück mit Beteiligung des Publikums, eine Kartenfolge mit Humor, Mentalmagie mit dem ganzen Saal und das Finale.",
      },
      {
        t: "45 Minuten",
        text: "Die lange Fassung ist das Hauptprogramm des Abends. Sie braucht Gäste, die sitzen und gut sehen.",
      },
      {
        t: "Mitmachen ist freiwillig",
        text: "Pro Show werden 5 bis 10 Gäste eingebunden. Niemand muss auf die Bühne, und niemand wird dort bloßgestellt.",
      },
    ],
    ablaufTitel: "Vom Aufbau zum Finale",
    ablauf: [
      {
        t: "Technik klären",
        text: "Im Erstgespräch geht es um Bühne, Ton und Licht. Eine vorhandene Anlage genügt, die Musik bringt Emilian mit.",
      },
      {
        t: "Aufbau und Tonprobe",
        text: "Emilian ist etwa eine Stunde vor Showbeginn am Veranstaltungsort. Eine halbe Stunde braucht der Aufbau, eine halbe die Tonprobe.",
      },
      {
        t: "Die Show",
        text: "Zum vereinbarten Zeitpunkt beginnt das Programm, in der Länge, die Sie gewählt haben. Im Saal ist es dafür am besten etwas dunkler, mit einem Scheinwerfer auf der Auftrittsfläche.",
      },
      {
        t: "Übergabe",
        text: "Nach dem Finale gibt er an den nächsten Programmpunkt weiter, an die nächste Rede oder an die Musik.",
      },
    ],
    ortTitel: "Säle und Bühnen in Regensburg.",
    ort: [
      "Regensburg hat Säle in vielen Größen, etwa das Marinaforum, das Kolpinghaus oder den Leeren Beutel. Die Namen sind nur als Orientierung gedacht. Für die Show reicht eine Fläche von 2 mal 1,5 Metern mit freier Sicht, eine fest eingebaute Bühne ist nicht nötig.",
      "Emilian wohnt in Regensburg, die Anfahrt zu einem Saal in der Stadt ist entsprechend gering. Technik und Ablauf klärt er vorab mit den Ansprechpartnern am Veranstaltungsort.",
    ],
    fragen: [
      {
        q: "Welche Länge sollen wir wählen?",
        a: "Das hängt vom Platz im Programm ab. 15 Minuten passen zwischen zwei Programmpunkte, 30 Minuten tragen einen eigenen Abschnitt des Abends, 45 Minuten sind das Hauptprogramm. Emilian gibt im Erstgespräch eine Empfehlung, sobald er Ihren Ablauf kennt.",
      },
      {
        q: "Brauchen wir in unserem Regensburger Saal eine Bühne?",
        a: "Nein. Mindestens 2 mal 1,5 Meter freie Fläche genügen, wenn das Publikum gut sieht. Ist keine Bühne vorhanden, wird im Saal eine Auftrittsfläche markiert.",
      },
      {
        q: "Welche Technik muss vorhanden sein?",
        a: "Ab etwa 80 Gästen braucht die Show ein Mikrofon, Emilian bringt dafür ein eigenes Headset mit. Eine Anlage mit XLR- oder Klinkeneingang reicht aus. Gibt es keine, bringt er auf Wunsch eine kleine Anlage für bis zu 60 Gäste mit. Als Licht genügt ein Scheinwerfer von vorn.",
      },
      {
        q: "Was kostet eine Bühnenshow?",
        a: "Entscheidend sind die Länge der Show und die Gästezahl. Bei Galas kommt der Aufwand für Vorbereitung und persönlichen Zuschnitt hinzu. Nach dem Erstgespräch am Telefon erhalten Sie ein schriftliches Angebot mit festem Preis.",
      },
      {
        q: "Ab wie vielen Gästen lohnt sich die Show?",
        a: "Ab etwa 30 Gästen. Nach oben sind mit guter Tontechnik mehr als 500 Gäste möglich. Für kleinere Runden ist Close-up am Tisch die bessere Wahl.",
      },
      {
        q: "Können wir die Show im Sommer draußen in Regensburg zeigen?",
        a: "Nur bei trockenem Wetter und in geschützter Lage, weil Wind die Kartenstücke erschwert. Planen Sie am besten einen Raum als Ausweichmöglichkeit ein. Close-up funktioniert im Freien dagegen problemlos.",
      },
    ],
    anfrageTitel: "Wie lang soll die Show sein?",
  },
};
