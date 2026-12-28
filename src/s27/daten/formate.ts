/**
 * Texte für die Formatseiten Messe, Moderation und Comedy (Design 2027):
 * dritte Person, Siezen, keine Preise.
 * Inhalte aus den bisherigen Seiten MesseMagier, Moderation und ComedyZauberei
 * übernommen und mit fragen.ts und referenzen.ts abgeglichen; nichts hinzuerfunden.
 */
export interface FormatText {
  /** Gelbe Zeile im Hero unter dem Namen, 2 bis 4 Wörter mit Punkt. */
  heldTitel: string;
  /** 1 bis 2 Sätze im Hero. */
  heldText: string;
  /** Abschnitt 1: was das Format ist. */
  kurzTitel: string;
  kurz: string[];
  /** Abschnitt 2: 4 Punkte, was Gastgeber davon haben. */
  nutzenTitel: string;
  nutzen: { t: string; text: string }[];
  /** Abschnitt 3: Ablauf in 4 Schritten (ein Messetag / ein moderierter Abend / eine Comedy-Nummer im Abend). */
  ablaufTitel: string;
  ablauf: { t: string; text: string }[];
  /** Abschnitt 4: wofür es passt. */
  passtTitel: string;
  passt: string[];
  /** 5 bis 6 Fragen. */
  fragen: { q: string; a: string }[];
  /** Überschrift über dem Anfrageformular, kurz, als Frage. */
  anfrageTitel: string;
}

export const MESSE: FormatText = {
  heldTitel: "Besucher an den Stand.",
  heldText:
    "Emilian zaubert direkt an Ihrem Messestand. Besucher bleiben stehen, und Ihr Standpersonal kommt mit ihnen ins Gespräch.",
  kurzTitel: "Close-up am Stand, mit Ihrer Botschaft.",
  kurz: [
    "Auf der Messe arbeitet Emilian mit Close-up, also mit Zauberei direkt bei den Besuchern. Er steht an Ihrem Stand oder am Gang davor und zeigt kurze Kunststücke in den Händen der Zuschauer. Wer vorbeigeht, bleibt stehen. Um die ersten Zuschauer bildet sich eine Gruppe, ohne dass jemand angesprochen werden muss.",
    "Die Kunststücke sind auf Ihren Auftritt zugeschnitten. Ihre Botschaft oder Ihr Produkt wird in die Effekte eingebaut und fällt genau in dem Moment, in dem die Zuschauer staunen. Danach ist der Einstieg ins Gespräch leicht, und Ihr Standpersonal übernimmt.",
    "Wie das Lenken von Besuchern aussehen kann, zeigt ein Auftrag der Stadt Deggendorf. Zum Jubiläum der Tourist-Information stand Emilian an beiden Eingängen. Wer hereinkam, erlebte ein kurzes Kunststück und bekam danach den Hinweis, welcher Stand ein paar Meter weiter wartet.",
  ],
  nutzenTitel: "Mehr Gespräche am Stand",
  nutzen: [
    {
      t: "Besucher bleiben stehen",
      text: "Ein Kunststück im Gang zieht Zuschauer an, auch in den ruhigen Stunden des Messetags. Niemand muss dafür aufdringlich angesprochen werden.",
    },
    {
      t: "Das Gespräch ist eröffnet",
      text: "Nach dem Staunen ist die Hemmschwelle weg. Ihr Standpersonal knüpft an einen lockeren Moment an und muss nicht bei null beginnen.",
    },
    {
      t: "Ihr Produkt im Kunststück",
      text: "Botschaft oder Produkt werden in die Effekte eingebaut. Die Besucher nehmen sie in dem Augenblick auf, in dem sie am aufmerksamsten sind.",
    },
    {
      t: "Zeitfenster nach Ihrem Plan",
      text: "Emilian zaubert in festen Zeitfenstern über den Messetag verteilt. Sie setzen ihn dann ein, wenn der Gang sonst leer wäre.",
    },
  ],
  ablaufTitel: "Ein Tag am Stand",
  ablauf: [
    {
      t: "Vor der Messe",
      text: "Im Erstgespräch nennen Sie Messe, Standgröße, Termin und Ziel. Emilian entwickelt daraus Kunststücke, in denen Ihre Botschaft vorkommt.",
    },
    {
      t: "Aufmerksamkeit im Gang",
      text: "Emilian beginnt mit einzelnen Besuchern am Stand. Die Reaktionen der ersten Zuschauer holen weitere dazu.",
    },
    {
      t: "Ihre Botschaft im Effekt",
      text: "In jedem Durchgang taucht Ihr Produkt oder Ihre Botschaft auf. Die Zuschauer halten den Effekt dabei selbst in den Händen.",
    },
    {
      t: "Übergabe an Ihr Standpersonal",
      text: "Am Ende des Kunststücks leitet Emilian zu Ihren Mitarbeitern über. Das Fachgespräch führen Sie.",
    },
  ],
  passtTitel: "Dafür eignet sich Zauberei am Stand.",
  passt: [
    "Messestand",
    "Roadshow",
    "Pop-up-Aktion",
    "Aktionsfläche mit Bühne",
    "Jubiläum mit Ständen",
    "Internationales Fachpublikum",
  ],
  fragen: [
    {
      q: "Was kostet ein Zauberer für unseren Messestand?",
      a: "Der Preis hängt von der Einsatzdauer, vom Umfang und von der Anfahrt ab. Einige Stunden am Stand werden anders kalkuliert als ein ganzer Messetag oder ein Auftritt über mehrere Tage. Nach dem Erstgespräch am Telefon erhalten Sie ein schriftliches Angebot mit festem Preis.",
    },
    {
      q: "Wie läuft die Anfrage ab?",
      a: "Sie stellen Ihre Anfrage über das Formular und nennen Messe, Standgröße, Termin und Ziel. Das Büro Emilian Leber meldet sich innerhalb von 24 Stunden. Danach folgt ein Erstgespräch am Telefon mit Emilian, etwa 20 Minuten und kostenlos, und im Anschluss das schriftliche Angebot.",
    },
    {
      q: "Wie viel Platz braucht die Zauberei am Stand?",
      a: "Close-up braucht praktisch keinen Aufbau, ein paar Quadratmeter freie Standfläche genügen. Die Kunststücke spielen sich in den Händen der Besucher ab. Für einen Auftritt auf einer Aktionsfläche mit Bühne klärt Emilian Bühne und Technik im Erstgespräch.",
    },
    {
      q: "Lassen sich die Kunststücke auf unser Produkt anpassen?",
      a: "Ja, das ist der Kern des Formats. Sie schildern Emilian im Erstgespräch Ihre Botschaft, und er entwickelt daraus passende Kunststücke für den Stand. Ihr Produkt oder Ihre Botschaft ist dann Teil des Effekts.",
    },
    {
      q: "Funktioniert das auch mit internationalen Besuchern?",
      a: "Ja, auf Anfrage. Emilian zaubert am Stand auf Deutsch und nach Absprache auch auf Englisch. Sagen Sie bei der Anfrage, wenn Sie viele englischsprachige Gäste erwarten.",
    },
    {
      q: "Kommt Emilian auch zu Messen außerhalb von Regensburg?",
      a: "Emilian ist in Regensburg zu Hause und tritt in ganz Deutschland auf. Weiter entfernte Messeorte und Auftritte über mehrere Tage sind auf Anfrage möglich. Anfahrt und eine mögliche Übernachtung stehen dann einzeln im Angebot.",
    },
  ],
  anfrageTitel: "Welche Messe steht an?",
};

export const MODERATION: FormatText = {
  heldTitel: "Führt durch den Abend.",
  heldText:
    "Emilian moderiert Ihre Veranstaltung und verbindet die Programmpunkte mit kurzen Zauberstücken. Den Zeitplan behält er dabei im Blick.",
  kurzTitel: "Ein Moderator, der den Abend zusammenhält.",
  kurz: [
    "Emilian führt durch Ihren Programmablauf. Er kündigt Reden und Programmpunkte an, überbrückt Pausen und achtet darauf, dass der Abend im Zeitplan bleibt. Zwischen den Punkten zeigt er kurze Zauberstücke. So entsteht ein roter Faden, und die Übergänge wirken nicht wie Lücken.",
    "Die Länge ist frei wählbar. Sie reicht von einzelnen Übergängen zwischen zwei Programmpunkten bis zur Moderation eines ganzen Galaabends. Wie viel Zauberei und wie viel Humor in der Moderation steckt, legen Sie mit Emilian im Erstgespräch fest.",
    "Ablaufplan, Namen und Zeiten werden vor der Veranstaltung abgestimmt. Am Abend selbst müssen Sie sich um die Ansagen nicht mehr kümmern.",
  ],
  nutzenTitel: "Ein ruhiger Ablauf",
  nutzen: [
    {
      t: "Programmpunkte greifen ineinander",
      text: "Reden, Pausen und Auftritte werden zu einem zusammenhängenden Abend. Zwischen zwei Punkten entsteht kein Leerlauf.",
    },
    {
      t: "Der Zeitplan hält",
      text: "Emilian kennt Ihren Ablaufplan und achtet auf die Zeiten. Verschiebt sich etwas, überbrückt er ruhig und passt die Übergänge an.",
    },
    {
      t: "Zauberei statt Lückenfüller",
      text: "An den Übergängen stehen kurze Zauberstücke. Wie viele es sind, bestimmen Sie.",
    },
    {
      t: "Vorab abgestimmt",
      text: "Namen, Reihenfolge und Zeiten stehen vor der Veranstaltung fest. Sie können sich am Abend Ihren Gästen widmen.",
    },
  ],
  ablaufTitel: "Ein moderierter Abend",
  ablauf: [
    {
      t: "Abstimmung vorab",
      text: "Im Erstgespräch gehen Sie mit Emilian den Ablaufplan durch: Programmpunkte, Namen und Zeiten. Dabei legen Sie fest, an welchen Stellen er übernimmt.",
    },
    {
      t: "Ansagen der Programmpunkte",
      text: "Emilian kündigt Redner und Programmpunkte an und nennt Namen und Anlass richtig. Bei Preisverleihungen führt er durch die einzelnen Ehrungen.",
    },
    {
      t: "Übergänge mit Zauberei",
      text: "Zwischen den Punkten zeigt er kurze Zauberstücke. Sie halten die Aufmerksamkeit im Saal, bis der nächste Punkt bereit ist.",
    },
    {
      t: "Wenn sich etwas verschiebt",
      text: "Dauert eine Rede länger oder fehlt ein Programmpunkt, bleibt Emilian ruhig und überbrückt. Der Abend läuft für die Gäste ohne Bruch weiter.",
    },
  ],
  passtTitel: "Für diese Anlässe eignet sich die Moderation.",
  passt: [
    "Galaabend",
    "Preisverleihung",
    "Firmenveranstaltung",
    "Hochzeit",
    "Firmenjubiläum",
    "Abend mit mehreren Reden",
  ],
  fragen: [
    {
      q: "Was kostet eine Moderation?",
      a: "Der Preis hängt von der Dauer, der Gästezahl und der Anfahrt ab. Einzelne Übergänge werden anders kalkuliert als die Moderation eines ganzen Abends. Nach dem Erstgespräch am Telefon erhalten Sie ein schriftliches Angebot mit festem Preis.",
    },
    {
      q: "Wie lange kann die Moderation dauern?",
      a: "Die Länge ist flexibel. Sie reicht vom kurzen Übergang zwischen zwei Programmpunkten bis zur Moderation durch den ganzen Galaabend. An welchen Stellen Emilian übernimmt, legen Sie vorab mit ihm fest.",
    },
    {
      q: "Für wie viele Gäste eignet sich das Format?",
      a: "Von der kleinen Firmenfeier bis zur Gala mit rund 500 Gästen. In größeren Sälen sorgt die Tontechnik dafür, dass die Moderation an jedem Platz zu verstehen ist.",
    },
    {
      q: "Welche Technik wird vor Ort gebraucht?",
      a: "Emilian bringt ein eigenes Headset mit. Eine vorhandene Tonanlage genügt, in größeren Sälen läuft der Ton über Ihren Tontechniker. Nötig ist außerdem ein Platz im Saal, von dem aus er moderieren kann. Alles Weitere wird vorab abgestimmt.",
    },
    {
      q: "Moderiert Emilian auch auf Englisch?",
      a: "Auf Anfrage. Emilian moderiert auf Deutsch, nach Absprache auch auf Englisch. Sagen Sie im Erstgespräch, welche Sprache Ihre Gäste sprechen.",
    },
    {
      q: "Wie läuft die Anfrage ab?",
      a: "Sie stellen Ihre Anfrage über das Formular. Das Büro Emilian Leber meldet sich innerhalb von 24 Stunden. Danach folgt ein Erstgespräch am Telefon mit Emilian, etwa 20 Minuten und kostenlos, und im Anschluss das schriftliche Angebot. Emilian tritt in ganz Deutschland auf.",
    },
  ],
  anfrageTitel: "Welchen Abend planen Sie?",
};

export const COMEDY: FormatText = {
  heldTitel: "Staunen und Lachen.",
  heldText:
    "Eine Bühnenshow, in der die Zauberei die Pointe vorbereitet. Ihr Saal staunt und lacht im selben Moment.",
  kurzTitel: "Erst das Staunen, dann die Pointe.",
  kurz: [
    "In Emilians Comedy-Zauberei trifft Stand-up auf Mentalmagie. Die Zauberei baut einen Moment auf, in dem der Saal staunt. Die Pointe löst ihn auf. Das Programm ist deshalb keine lange Reihe von Tricks, und laut ins Mikrofon gerufen wird auch nicht.",
    "Gelacht wird mit den Gästen und nie über jemanden. Wer auf die Bühne kommt, tut das freiwillig und wird nicht vorgeführt. Humor auf Kosten einzelner Gäste gehört nicht zum Programm.",
    "Die Show gibt es mit 15, 30 oder 45 Minuten für 30 bis 500 Gäste. Wie viel Comedy im Programm steckt, richtet sich nach Ihrem Anlass. Die Bandbreite reicht von einzelnen Pointen bis zu einer Show, in der durchgehend gelacht wird.",
  ],
  nutzenTitel: "Ein Saal, der mitlacht",
  nutzen: [
    {
      t: "Alle lachen gemeinsam",
      text: "Staunen und Lachen fallen zusammen. Der Saal reagiert in diesem Moment als Ganzes.",
    },
    {
      t: "Niemand wird vorgeführt",
      text: "Gäste machen freiwillig mit und stehen dabei gut da. Peinliche Momente gibt es nicht.",
    },
    {
      t: "Humor nach Ihrem Anlass",
      text: "Die Menge an Comedy wird im Erstgespräch abgestimmt. Dort nennen Sie auch Themen, die an Ihrem Abend tabu sind.",
    },
    {
      t: "Passt in Ihren Ablauf",
      text: "15 Minuten zwischen zwei Programmpunkten sind ebenso möglich wie 45 Minuten als Hauptprogramm des Abends.",
    },
  ],
  ablaufTitel: "So läuft die Nummer",
  ablauf: [
    {
      t: "Der Platz im Abend",
      text: "Vorab legen Sie mit Emilian Länge und Zeitpunkt fest. Die Show steht zwischen zwei Programmpunkten oder ist der Hauptteil des Abends.",
    },
    {
      t: "Der Einstieg",
      text: "Die ersten Minuten sind locker und bringen sofort Lacher. Die Gäste tauen auf, ohne dass jemand bloßgestellt wird.",
    },
    {
      t: "Zauberei und Pointe im Wechsel",
      text: "Erst kommt ein Stück Mentalmagie, das den Saal staunen lässt. Dann folgt die Pointe, die genau diesen Moment aufs Korn nimmt.",
    },
    {
      t: "Das Finale",
      text: "Am Schluss fallen Staunen und Lachen zusammen. Über diesen Moment sprechen die Gäste danach noch.",
    },
  ],
  passtTitel: "Hier passt Comedy-Zauberei gut.",
  passt: [
    "Firmenfeier",
    "Weihnachtsfeier",
    "Galaabend",
    "Varieté-Abend",
    "Geburtstag",
    "Hochzeit",
  ],
  fragen: [
    {
      q: "Was kostet eine Comedy-Zaubershow?",
      a: "Der Preis hängt von der Länge der Show, der Gästezahl und der Anfahrt ab. Nach dem Erstgespräch am Telefon erhalten Sie ein schriftliches Angebot mit festem Preis.",
    },
    {
      q: "Wie lange dauert die Show?",
      a: "Es gibt sie mit 15, 30 oder 45 Minuten. Die kurze Fassung passt zwischen zwei Programmpunkte, die lange ist das Hauptprogramm des Abends. Die Länge richtet sich nach Ihrem Ablauf, die Menge an Comedy nach dem Anlass.",
    },
    {
      q: "Für wie viele Gäste eignet sich das?",
      a: "Für 30 bis 500 Gäste. Wichtiger als die Größe des Raums ist eine gute Sicht auf die Bühne. Bei größeren Gruppen sorgt ein Mikrofon dafür, dass jede Pointe ankommt.",
    },
    {
      q: "Was wird an Platz und Technik gebraucht?",
      a: "Ein freier Bereich für den Auftritt, bei größeren Gruppen dazu ein Mikrofon und Saallicht. Emilian klärt die Technik vorab mit den Ansprechpartnern am Veranstaltungsort.",
    },
    {
      q: "Müssen Gäste auf die Bühne?",
      a: "Nein, niemand muss. Gäste werden nur freiwillig eingebunden und nie so, dass sich jemand blamiert. Wer nicht mitmachen möchte, schaut einfach zu.",
    },
    {
      q: "Wie läuft die Anfrage ab?",
      a: "Sie stellen Ihre Anfrage über das Formular und nennen Anlass, Datum und Gästezahl. Das Büro Emilian Leber meldet sich innerhalb von 24 Stunden. Danach folgt ein Erstgespräch am Telefon mit Emilian, etwa 20 Minuten und kostenlos, und im Anschluss das schriftliche Angebot. Emilian tritt in ganz Deutschland auf.",
    },
  ],
  anfrageTitel: "Wann soll gelacht werden?",
};
