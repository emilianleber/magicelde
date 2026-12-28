/**
 * Häufige Fragen für die Website 2027: dritte Person, Siezen, keine Preise.
 * Inhalte aus FAQ_ITEMS in src/pages/FAQ.tsx übernommen; nichts hinzuerfunden.
 */
export interface Frage {
  q: string;
  a: string;
}

export interface FragenGruppe {
  id: string;
  titel: string;
  fragen: Frage[];
}

export const FRAGEN: FragenGruppe[] = [
  {
    id: "buchung",
    titel: "Buchung und Ablauf",
    fragen: [
      {
        q: "Wie läuft eine Buchung ab?",
        a: "Sie stellen Ihre Anfrage über das Formular. Das Büro Emilian Leber meldet sich innerhalb von 24 Stunden. Danach folgt ein Erstgespräch am Telefon mit Emilian und im Anschluss ein schriftliches Angebot. Eine direkte Online-Buchung ohne Erstgespräch gibt es bewusst nicht.",
      },
      {
        q: "Wie lange im Voraus sollten wir anfragen?",
        a: "Für Wochenenden in der Hochsaison, also Mai bis September und Dezember, sind 8 bis 12 Wochen Vorlauf sinnvoll. Für andere Termine reichen meist 4 bis 6 Wochen. Kurzfristige Anfragen werden trotzdem geprüft, manchmal ist auch in 2 Wochen noch etwas möglich.",
      },
      {
        q: "Bekommen wir einen schriftlichen Vertrag?",
        a: "Ja. Der Vertrag kommt per E-Mail oder als PDF zur Unterschrift. Er enthält Datum, Uhrzeit, Format, Dauer, Honorar, Anfahrt, Übernachtung falls nötig, technische Anforderungen, Tabuthemen und die Stornobedingungen.",
      },
      {
        q: "Was gilt bei einer Stornierung?",
        a: "Die Staffel steht in den AGB: bis 30 Tage vor dem Termin 50 % der Gage, von 30 Tagen bis 2 Wochen vorher 75 %, ab 2 Wochen vorher 100 %. Der Grund ist, dass ein vergebener Termin andere Buchungen ausschließt. Bei höherer Gewalt, etwa einer Pandemie oder einer behördlichen Anordnung, wird die Anzahlung vollständig erstattet oder auf einen neuen Termin übertragen. Die Einzelheiten stehen in § 5 der AGB.",
      },
      {
        q: "Gibt es vor dem Angebot ein Gespräch?",
        a: "Ja, ein Erstgespräch am Telefon mit Emilian. Es dauert etwa 20 Minuten und ist kostenlos. Besprochen werden Anlass, Gästezahl, Ort, der gewünschte Ton und Tabuthemen. Auf dieser Grundlage entsteht das schriftliche Angebot.",
      },
      {
        q: "Wie schnell erhalten wir eine Antwort auf unsere Anfrage?",
        a: "Das Büro Emilian Leber meldet sich innerhalb von 24 Stunden. An Werktagen geht es meist deutlich schneller, oft noch am selben Vormittag.",
      },
      {
        q: "Ab wann ist unser Termin verbindlich?",
        a: "Mit der Unterschrift unter dem Vertrag und dem Eingang der Anzahlung von 50 % ist der Termin fest vergeben. Bis dahin ist er nur reserviert. Fragt in dieser Zeit jemand anderes denselben Tag an, erhält den Termin, wer zuerst bucht.",
      },
      {
        q: "Können wir mehrere Angebote einholen?",
        a: "Ja, das ist völlig in Ordnung. Wenn Sie parallel andere Künstler anfragen, sagen Sie es im Erstgespräch einfach offen. Emilian passt sein Angebot dann gegebenenfalls an.",
      },
      {
        q: "Können wir den Termin verschieben?",
        a: "Bei höherer Gewalt, etwa Krankheit oder einer behördlichen Anordnung, ist das unkompliziert möglich. In allen anderen Fällen gilt: Je früher Sie Bescheid geben, desto eher klappt es. Die Anzahlung wird auf den neuen Termin übertragen.",
      },
    ],
  },
  {
    id: "formate",
    titel: "Formate und Programm",
    fragen: [
      {
        q: "Was ist Close-up?",
        a: "Close-up ist Zauberkunst direkt bei den Gästen: mit Karten, Münzen, Mentalmagie und geliehenen Gegenständen. Emilian geht von Tisch zu Tisch und bleibt 5 bis 7 Minuten pro Tisch. In 90 Minuten erreicht er so 50 bis 80 Gäste. Das Format eignet sich für Stehempfänge, Hochzeitsempfänge und die Pausen zwischen den Gängen.",
      },
      {
        q: "Wie lange dauert eine Bühnenshow?",
        a: "Die Bühnenshow gibt es mit 15, 30 oder 45 Minuten. Jede Länge hat einen eigenen Aufbau mit Spannungsbogen, Humor und Finale. Auch die längeren Fassungen sind kein Aneinanderreihen einzelner Kunststücke.",
      },
      {
        q: "Was ist das Magic Dinner?",
        a: "Das Magic Dinner ist Emilians eigenes Dinner im Restaurant Wald & Wiese in Sinzing bei Regensburg. Es ist ein Abend mit einem Menü in drei Gängen, zwischen den Gängen zeigt Emilian Showblöcke für den ganzen Raum. Privat lässt sich das Magic Dinner auch an Ihrem eigenen Veranstaltungsort buchen.",
      },
      {
        q: "Was bedeutet Moderation mit Zauberkunst?",
        a: "Emilian führt durch Ihren Programmablauf und verbindet die einzelnen Punkte mit kurzen Zauberstücken. So zieht sich ein roter Faden durch den Abend. Der Anteil an Humor lässt sich von zurückhaltend bis kräftig einstellen. Das Format eignet sich für Galas, Preisverleihungen, Firmenveranstaltungen und Hochzeiten.",
      },
      {
        q: "Was ist Mentalmagie?",
        a: "Mentalmagie umfasst Vorhersagen, scheinbares Gedankenlesen und Effekte rund um die Persönlichkeit der Gäste. Sie ist mehr Theater als Trick. Besonders gut passt sie zu Firmenveranstaltungen und Hochzeiten.",
      },
      {
        q: "Lässt sich der Anteil an Humor anpassen?",
        a: "Ja, vollständig. Die Bandbreite reicht von zurückhaltend mit einigen feinen Pointen bis zu einem Programm, bei dem das Publikum durchgehend lacht. Abgestimmt wird das vorab im Erstgespräch. Die Zauberkunst bleibt in beiden Fällen dieselbe.",
      },
      {
        q: "Welche Themen sind tabu?",
        a: "Grundsätzlich tabu sind religiöse Witze, Politik, anzüglicher Humor und alles, was auf Kosten einzelner Gäste geht. Ihre eigenen Tabus, etwa die Krankheit eines Gastes oder eine Trennung in der Familie, besprechen Sie mit Emilian im Erstgespräch.",
      },
      {
        q: "Können wir Formate kombinieren?",
        a: "Ja. Üblich ist zum Beispiel Close-up beim Empfang und eine Bühnenshow nach dem Hauptgang. Der Preis einer Kombination ist nicht die Summe zweier Einzelauftritte.",
      },
      {
        q: "Welches Format passt zu welchem Anlass?",
        a: "Zur Hochzeit passt Close-up beim Sektempfang und ein Bühnenprogramm vor dem Tanz. Bei Firmenfeiern bewährt sich Close-up beim Empfang und eine Bühnenshow zum Höhepunkt des Abends. Für Geburtstage und private Feiern eignet sich Zauberkunst von Tisch zu Tisch mit einer kleinen Show. Das Magic Dinner verbindet ein Menü mit Zauberei zwischen den Gängen: als öffentlicher Abend im Restaurant Wald & Wiese oder privat an Ihrem Veranstaltungsort.",
      },
      {
        q: "Ab welcher Gästezahl funktioniert ein Auftritt?",
        a: "Close-up funktioniert ab 5 Gästen, die Bühnenshow ab etwa 30 und das Magic Dinner ab 20. Nach oben sind bei der Bühnenshow mit guter Tontechnik mehr als 500 Gäste möglich. Bei Close-up liegt die Grenze bei 150 Gästen in 90 Minuten.",
      },
      {
        q: "Müssen Gäste mitmachen?",
        a: "Nein, niemand muss. Pro Show werden 5 bis 10 Gäste eingebunden, immer freiwillig und nie so, dass sich jemand blamiert. Wer nicht mitmachen möchte, schaut einfach zu.",
      },
      {
        q: "Funktioniert Zauberkunst auch im Freien?",
        a: "Close-up funktioniert draußen problemlos. Die Bühnenshow ist nur bei trockenem Wetter und in geschützter Lage sinnvoll, weil Wind die Kartenstücke erschwert.",
      },
      {
        q: "Sehen wir beim zweiten Auftritt dasselbe Programm?",
        a: "Nein. Wer Emilian ein zweites Mal bucht, bekommt ein vollständig anderes Programm. Sein Repertoire ist groß genug dafür. Wiederkehrende Kunden sehen sogar bewusst neue Stücke vor allen anderen.",
      },
      {
        q: "Gibt es leise Zauberkunst für kleine, persönliche Anlässe?",
        a: "Ja. Close-up am Tisch kommt ohne Mikrofon, ohne Bühne und ohne Lautstärke aus. Das passt zu kleinen privaten Geburtstagen, Hochzeiten im engen Kreis und auf besonderen Wunsch auch zu Gedenkfeiern. Die Wirkung entsteht hier durch Nähe.",
      },
      {
        q: "Wie ist eine Bühnenshow von 30 Minuten aufgebaut?",
        a: "Die ersten 3 Minuten gehören dem Einstieg, der die Aufmerksamkeit holt. Von Minute 4 bis 8 folgt ein Mentalstück mit Beteiligung des Publikums, von Minute 9 bis 18 eine Kartenfolge mit Humor. Minute 19 bis 25 gehört der Mentalmagie mit dem ganzen Saal, die letzten 5 Minuten dem Finale.",
      },
      {
        q: "Können wir ein Magic Dinner privat buchen?",
        a: "Ja. Das Magic Dinner gibt es auch als geschlossene Gesellschaft, zum Beispiel für eine Firmenfeier, eine Weihnachtsfeier oder einen Geburtstag: im Restaurant Wald & Wiese in Sinzing oder an Ihrem eigenen Veranstaltungsort. Stellen Sie dafür eine Anfrage über das Formular.",
      },
    ],
  },
  {
    id: "technik",
    titel: "Technik und Anfahrt",
    fragen: [
      {
        q: "Wird ein Mikrofon benötigt?",
        a: "Ab etwa 80 Gästen ja, sonst gehen Pointen verloren. Emilian bringt ein eigenes Sennheiser EW-Headset mit, falls vor Ort nichts Passendes vorhanden ist. Für Close-up ist kein Mikrofon nötig.",
      },
      {
        q: "Welche Tontechnik muss vor Ort sein?",
        a: "Eine vorhandene Anlage mit XLR- oder Klinkeneingang genügt. Die Musik bringt Emilian auf einem USB-Stick mit. Gibt es keine Anlage, bringt er auf Wunsch eine kleine Beschallungsanlage für bis zu 60 Gäste mit. In größeren Sälen läuft der Ton über Ihren Tontechniker.",
      },
      {
        q: "Welches Licht braucht die Show?",
        a: "Ein Scheinwerfer von vorn reicht aus, eine besondere Programmierung ist nicht nötig. Für die Höhepunkte sind ein abgedunkelter Saal und ein zentraler Scheinwerfer ideal. Bei Galas oder Fernsehaufzeichnungen stimmt Emilian die Lichtfolge mit Ihrem Lichttechniker ab.",
      },
      {
        q: "Wie groß muss die Bühne sein?",
        a: "Mindestens 2 mal 1,5 Meter mit freier Sicht für das Publikum. Mehr Fläche ist angenehm, aber selten nötig. Ist keine Bühne vorhanden, genügt eine markierte Auftrittsfläche im Saal.",
      },
      {
        q: "Wie viel Zeit braucht Emilian für Aufbau und Tonprobe?",
        a: "30 Minuten für den Aufbau und 30 Minuten für die Tonprobe. Emilian ist also etwa eine Stunde vor Showbeginn am Veranstaltungsort. Bei reinem Close-up ohne Bühne genügen 15 Minuten Aufbauzeit.",
      },
      {
        q: "Wie wird die Anfahrt berechnet?",
        a: "Innerhalb Bayerns nach Entfernung, über eine Kilometerpauschale. Ist wegen einer späten Show oder einer weiten Anreise eine Übernachtung nötig, kommen Hotel und Spesen hinzu. Beides ist im Angebot einzeln ausgewiesen.",
      },
      {
        q: "Ist Emilian versichert?",
        a: "Ja. Er hat eine Berufshaftpflichtversicherung mit ausreichender Deckungssumme für gewerbliche Auftritte. Den Versicherungsnachweis erhalten Sie auf Anfrage, bei Firmenveranstaltungen verlangt ihn der Veranstalter teils ohnehin.",
      },
      {
        q: "Funktioniert der Auftritt auch ohne Strom?",
        a: "Close-up kommt vollständig ohne Technik aus. Eine Bühnenshow ist mit einem Akkulautsprecher und Kartenstücken ohne elektronische Effekte ebenfalls möglich.",
      },
      {
        q: "Wie viel Platz braucht Close-up?",
        a: "Ein halber Quadratmeter Tischfläche genügt. Ein Stehempfang ohne Tisch geht auch, dann spielt sich alles in den Händen ab. Wichtig ist, dass die Gäste im Halbkreis um Emilian stehen können und aus etwa 30 Zentimetern gut sehen.",
      },
      {
        q: "Braucht Emilian eine Umkleide?",
        a: "Ein abschließbarer Raum für Garderobe und Vorbereitung ist hilfreich, gern mit Spiegel. In kleineren Räumlichkeiten reichen ein Personal-WC und ein Stuhl. Bei Auftritten in einer Wohnung genügt ein freies Zimmer.",
      },
      {
        q: "Dürfen wir fotografieren und filmen?",
        a: "Fotos und Videos aus dem Publikum sind willkommen, Emilian freut sich über die schönsten Bilder. Wenn Sie die Show selbst filmen und verbreiten möchten, klären Sie das bitte vorab. Manche Stücke sind nicht für Detailaufnahmen gedacht.",
      },
      {
        q: "Ist der Auftritt barrierefrei?",
        a: "Zu Gästen im Rollstuhl kommt Emilian an den Tisch. Für hörgeschädigte Gäste funktioniert Close-up ohne Worte, die Bühnenshow ist auf Anfrage mit Gebärdendolmetscher möglich. Für sehbeeinträchtigte Gäste setzt er auf Mentalmagie statt auf visuelle Effekte.",
      },
      {
        q: "Bietet Emilian auch Online-Shows an?",
        a: "Derzeit liegt der Schwerpunkt auf Auftritten vor Ort. Ein Magic Dinner funktioniert online nicht, weil Zauberkunst die Nähe zu den Gästen braucht. Für Firmenveranstaltungen im Netz vermittelt Emilian an Kollegen, die darauf spezialisiert sind.",
      },
    ],
  },
  {
    id: "preise",
    titel: "Kosten und Angebot",
    fragen: [
      {
        q: "Wovon hängt der Preis ab?",
        a: "Vom Format, von der Dauer, von der Gästezahl und von der Anfahrt, gegebenenfalls mit Übernachtung. Auch die Saison spielt eine Rolle, die Hochsaison liegt in den Monaten Mai bis September und im Dezember. Hinzu kommen Sonderwünsche wie ein Auftritt auf Englisch oder eingebaute Firmeninhalte. Nach dem Erstgespräch am Telefon erhalten Sie ein schriftliches Angebot mit festem Preis.",
      },
      {
        q: "Gibt es eine Preisliste?",
        a: "Nein. Ein kurzer Auftritt im Nachbarort bedeutet einen anderen Aufwand als eine lange Show mit Anreise und Übernachtung. Deshalb wird jede Anfrage einzeln kalkuliert. Nach dem Erstgespräch am Telefon erhalten Sie ein schriftliches Angebot mit festem Preis.",
      },
      {
        q: "Ist die Anfahrt im Preis enthalten?",
        a: "In der Region Regensburg und in der Oberpfalz ist sie oft pauschal enthalten. Bei weiteren Strecken steht die Anfahrt als eigene Position im Angebot. Sie sehen also genau, was wofür anfällt.",
      },
      {
        q: "Welche Reisekosten fallen bei einer Übernachtung an?",
        a: "Üblich ist ein Hotel mit 3 bis 4 Sternen. Die Buchung übernehmen Sie oder Emilian. Dazu kommt eine Spesenpauschale für die Verpflegung. Beides ist im Angebot ausgewiesen.",
      },
      {
        q: "Erhalten wir eine ordentliche Rechnung auf die Firma?",
        a: "Ja, eine ordnungsgemäße Rechnung mit allen Pflichtangaben, auch auf eine Firma. Emilian ist Kleinunternehmer nach § 19 UStG, die Rechnung weist deshalb keine Umsatzsteuer aus. Der genannte Preis ist der Endpreis. Eine Anzahlung von 50 % sichert den Termin, der Rest wird nach der Veranstaltung abgerechnet. Rechnungen sind innerhalb von 5 Tagen fällig, bei größeren Buchungen sind auf Anfrage 3 Raten möglich.",
      },
      {
        q: "Was kostet Close-up?",
        a: "Das hängt von der Dauer, der Gästezahl und der Anfahrt ab. Bei größerer Entfernung von Regensburg kommt die Anfahrt hinzu. Nach dem Erstgespräch am Telefon erhalten Sie ein schriftliches Angebot mit festem Preis.",
      },
      {
        q: "Was kostet eine Bühnenshow?",
        a: "Das hängt von der Länge der Show, der Gästezahl und der Anfahrt ab. Bei Vorstandsessen und Galas kommt der Aufwand für Vorbereitung und persönlichen Zuschnitt hinzu. Nach dem Erstgespräch am Telefon erhalten Sie ein schriftliches Angebot mit festem Preis.",
      },
      {
        q: "Was kostet ein privates Magic Dinner?",
        a: "Das hängt vor allem von der Gästezahl ab, üblich sind 20 bis 50 Gäste bei 3 bis 4 Stunden Programm. Restaurant und Menü werden getrennt über das Restaurant oder Ihren Caterer abgerechnet. Nach dem Erstgespräch am Telefon erhalten Sie ein schriftliches Angebot mit festem Preis.",
      },
      {
        q: "Lässt sich über den Preis verhandeln?",
        a: "Bei mehrtägigen Engagements, bei wiederkehrenden Kunden und bei Benefizveranstaltungen ja. Bei üblichen Buchungen entspricht der Preis dem Aufwand, der Spielraum ist dort eher klein.",
      },
    ],
  },
  {
    id: "allgemein",
    titel: "Über Emilian",
    fragen: [
      {
        q: "Wer ist Emilian Leber?",
        a: "Emilian Leber ist Jahrgang 2008 und zaubert seit seinem achten Lebensjahr. Seinen ersten bezahlten Auftritt hatte er mit 12. Heute tritt er hauptberuflich auf: auf der Bühne, mit Close-up und beim Magic Dinner. Er lebt in Regensburg, hat seit 2016 über 200 Veranstaltungen gespielt und wird bei Google in 16 Rezensionen mit 5,0 Sternen bewertet.",
      },
      {
        q: "Wo tritt Emilian auf?",
        a: "Emilian ist in Regensburg zu Hause und in ganz Deutschland unterwegs, etwa in München, Nürnberg, Augsburg, Ingolstadt, Passau und Landshut. Weiter entfernte Orte sind auf Anfrage möglich. Anfahrt und eine mögliche Übernachtung werden dann offen kalkuliert.",
      },
      {
        q: "Tritt Emilian auch auf Englisch auf?",
        a: "Üblich ist Deutsch. Auftritte auf Englisch sind auf Anfrage möglich, zum Beispiel bei internationalen Firmenveranstaltungen, Galas mit ausländischen Gästen oder Hochzeiten mit englischsprachigen Familien.",
      },
      {
        q: "Welchen Ton hat ein Auftritt von Emilian?",
        a: "Das reicht vom feinen, zurückhaltenden Auftritt bei einer Vorstandsgala bis zur Show mit viel Humor bei Geburtstagen und Hochzeiten. Es bleibt derselbe Künstler, nur anders dosiert. Erwartungen und Tabus klären Sie mit ihm vorab im Erstgespräch.",
      },
      {
        q: "Welche Auszeichnungen hat Emilian?",
        a: "Emilian war 2023 Finalist bei Greatest Talent, einer Fernsehshow auf SAT.1. Bei Talents of Magic 2024 stand er im Finale und erhielt den Kreativpreis. Bei der Deutschen Jugendmeisterschaft der Magie kam er unter die besten 30. Bewertet wird er mit 5,0 Sternen bei Google und 4,97 von 5 auf ProvenExpert.",
      },
      {
        q: "Ist Emilian nicht zu jung für professionelle Zauberkunst?",
        a: "Die Frage ist berechtigt. Emilian lernte sein erstes Kunststück mit 8 und hatte den ersten bezahlten Auftritt mit 12. Seit 2016 hat er über 200 Veranstaltungen gespielt, dazu kommen ein Fernsehfinale und Wettbewerbe. Das sind mehr als zehn Jahre Bühnenpraxis.",
      },
      {
        q: "Tritt Emilian auch auf Kindergeburtstagen auf?",
        a: "Sein Schwerpunkt liegt derzeit auf Programmen für Erwachsene: Hochzeiten, Firmenfeiern und private Feiern mit Gästen ab 12 Jahren. Bei Familienfeiern bezieht er jüngere Gäste gern ein. Reine Kindergeburtstage für Kinder von 3 bis 12 Jahren vermittelt er an Kollegen.",
      },
      {
        q: "Hat Emilian eine Ausbildung als Zauberkünstler?",
        a: "Zauberkunst ist kein Lehrberuf, eine staatliche Prüfung gibt es nicht. Emilian ist Mitglied im Magischen Zirkel von Deutschland, steht im Austausch mit erfahrenen deutschen Kollegen und nimmt jedes Jahr an Wettbewerben und Workshops teil. Hinzu kommen über 200 Auftritte.",
      },
    ],
  },
];
