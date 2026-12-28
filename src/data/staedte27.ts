/**
 * Stadttexte für die Neuausrichtung 2027: dritte Person, Siezen, keine Preise.
 * Quelle der Fakten ist ausschließlich `staedte.ts` (Fahrzeiten, Umland-Orte,
 * Messe, Englisch, Vorlaufzeiten). Schlüssel = `slug` aus `staedte.ts`,
 * gleiche Reihenfolge.
 */
export interface StadtText {
  /** 2 Sätze, was Emilian in dieser Stadt anbietet. */
  einleitung: string;
  /** 1–2 Sätze: die Besonderheit der Stadt (aus `highlight`). */
  besonderheit: string;
  /** 3 Absätze Fließtext (aus `langText`), je 2–4 Sätze. */
  absaetze: string[];
  /** 3–4 stadtspezifische Fragen (aus `faq`). */
  faq: { q: string; a: string }[];
}

export const stadtTexte: Record<string, StadtText> = {
  regensburg: {
    einleitung:
      "Regensburg ist die Heimatstadt von Emilian Leber und sein Standort. Für Firmenfeiern, Hochzeiten und Geburtstage in der Altstadt, in Stadtamhof oder in den Stadtteilen zeigt er Close-up von Gruppe zu Gruppe oder eine Bühnenshow mit 15, 30 oder 45 Minuten.",
    besonderheit:
      "Die Wege sind kurz. Weil Emilian in Regensburg wohnt, fällt die Anfahrt kaum ins Gewicht, und Absprachen zu Ablauf und Technik gehen schnell.",
    absaetze: [
      "Regensburg ist der Ausgangspunkt für jeden Auftritt von Emilian. Für Feiern in der Stadt bedeutet das eine kurze Anfahrt und entsprechend geringe Anfahrtskosten.",
      "Mit Universität, OTH und vielen Unternehmen hat Regensburg eine große Saison für Firmenfeiern und Weihnachtsfeiern. Dafür eignet sich Close-up beim Empfang, gefolgt von einer kurzen Bühnenshow. Bei Hochzeiten begleitet Emilian den Sektempfang, das Essen und den Moment vor dem Eröffnungstanz. Für kleinere Runden bis etwa 30 Gäste reicht oft Close-up am Tisch.",
      "Sein eigenes Magic Dinner veranstaltet Emilian im Restaurant Wald & Wiese in Sinzing, direkt neben Regensburg. Der Abend hat 3 bis 5 Gänge und dauert 2,5 bis 4 Stunden, die Zauberkunst findet zwischen den Gängen statt. Anfragen für eine eigene Feier gehen an das Büro Emilian Leber und werden innerhalb von 24 Stunden beantwortet.",
    ],
    faq: [
      {
        q: "Was kostet ein Zauberer in Regensburg?",
        a: "Das hängt von Format, Dauer und Anfahrt ab. Nach dem Erstgespräch am Telefon erhalten Sie ein schriftliches Angebot mit festem Preis. Da Emilian in Regensburg wohnt, ist die Anfahrt gering. Sie steht wie alle Posten offen im Angebot.",
      },
      {
        q: "Wo findet das Magic Dinner in Regensburg statt?",
        a: "Im Restaurant Wald & Wiese in Sinzing, direkt vor den Toren Regensburgs. Der Abend dauert je nach Menü 2,5 bis 4 Stunden, mit Zauberkunst zwischen den Gängen. Ein Magic Dinner in Ihrer eigenen Location ist auf Anfrage möglich.",
      },
      {
        q: "Wie weit im Voraus sollten wir in Regensburg anfragen?",
        a: "Für Weihnachtsfeiern im Dezember und Hochzeiten von Mai bis September am besten 8 bis 12 Wochen vorher. Sonst reichen meist 4 bis 6 Wochen. Kurzfristige Anfragen prüft das Büro Emilian Leber trotzdem gern.",
      },
    ],
  },
  muenchen: {
    einleitung:
      "Für Firmenfeiern, Hochzeiten und private Feiern in München kommt Emilian Leber aus Regensburg, rund anderthalb Stunden mit dem Auto. Er zeigt Close-up beim Empfang, eine Bühnenshow für den ganzen Saal oder beides an einem Abend, auf Deutsch oder Englisch.",
    besonderheit:
      "München hat viele international besetzte Teams und Gäste. Auf Anfrage tritt Emilian deshalb auch auf Englisch auf. Sagen Sie im Erstgespräch, welche Sprache Ihr Publikum spricht.",
    absaetze: [
      "Veranstaltungen in München sind oft größer und internationaler als im Rest Bayerns. Dazu gehören Weihnachtsfeiern von Konzernen, Kundenabende während Messen und Hochzeiten mit Gästen aus mehreren Ländern. Das Programm läuft auf Deutsch, auf Anfrage auch auf Englisch. Ton und Ablauf klärt Emilian vorab am Telefon, vom förmlichen Galadinner bis zur lockeren Teamfeier.",
      "Beim Empfang oder Stehempfang geht Emilian mit Close-up von Gruppe zu Gruppe, die Zauberkunst passiert direkt in den Händen der Gäste. Für Firmenfeiern mit festem Programmteil kommt eine Bühnenshow mit 15, 30 oder 45 Minuten dazu. Bei Hochzeiten verteilt er die Auftritte auf Sektempfang, Essen und den Moment vor dem Tanz.",
      "Von Regensburg nach München sind es rund 1,5 Stunden. Die Anfahrt wird nach Entfernung berechnet und steht offen im Angebot. Endet die Veranstaltung sehr spät, kann eine Übernachtung sinnvoll sein. Das wird vorab geklärt und steht dann ebenfalls im Angebot.",
    ],
    faq: [
      {
        q: "Was kostet ein Zauberer in München?",
        a: "Das hängt von Format, Dauer und Anfahrt ab. Nach dem Erstgespräch am Telefon erhalten Sie ein schriftliches Angebot mit festem Preis. Die Anfahrt aus Regensburg, rund 1,5 Stunden, wird nach Entfernung berechnet und ist im Angebot offen ausgewiesen.",
      },
      {
        q: "Tritt Emilian in München auch auf Englisch auf?",
        a: "Ja. Close-up und Bühnenshow laufen auf Deutsch, auf Anfrage auch auf Englisch. Das ist praktisch bei internationalen Teams, Kundenabenden oder Konferenzen.",
      },
      {
        q: "Kommt Emilian auch ins Münchner Umland?",
        a: "Ja, zum Beispiel nach Freising, Erding, Dachau oder an den Starnberger See. Die Anfahrt richtet sich nach der Entfernung und steht vorab im Angebot. Bei Orten, die deutlich über zwei Stunden von Regensburg entfernt liegen, wird die Logistik vorher kurz am Telefon besprochen.",
      },
      {
        q: "Wie früh sollten wir für eine Münchner Weihnachtsfeier anfragen?",
        a: "Am besten 8 bis 12 Wochen vorher, denn die Freitage und Samstage im Dezember sind zuerst vergeben. Für den Rest des Jahres reichen meist 4 bis 6 Wochen. Das Büro Emilian Leber antwortet innerhalb von 24 Stunden.",
      },
    ],
  },
  nuernberg: {
    einleitung:
      "Nürnberg ist von Regensburg aus gut eine Stunde über die A3 entfernt. Emilian Leber zeigt hier Close-up und Bühnenshow bei Firmenfeiern, Hochzeiten und Geburtstagen und arbeitet auf der NürnbergMesse auch direkt am Messestand.",
    besonderheit:
      "Nürnberg ist Messestadt. Aussteller, die auf einer Fachmesse mehr Besucher an den Stand holen wollen, können Close-up am Stand anfragen, auf Deutsch oder Englisch.",
    absaetze: [
      "In Nürnberg treffen zwei Arten von Veranstaltungen aufeinander. Die einen sind klassische Feiern wie die Weihnachtsfeier der Firma, die Hochzeit oder der runde Geburtstag. Die anderen sind Messen. Für beides hat Emilian ein passendes Format.",
      "Bei Feiern zeigt er Close-up beim Empfang oder zwischen den Gängen. Als Programmpunkt kommt eine Bühnenshow mit 15, 30 oder 45 Minuten in Frage, auch im Anschluss an das Close-up. Bei Hochzeiten verteilt er die Auftritte auf Sektempfang, Essen und den Moment vor dem Tanz.",
      "Auf Fachmessen in der NürnbergMesse geht es darum, Besucher am Stand zu halten. Emilian arbeitet dort mit kurzen Close-up-Effekten direkt am Gang, danach übernimmt Ihr Standteam das Gespräch. Das funktioniert auf Deutsch und auf Anfrage auch auf Englisch, was bei internationalem Fachpublikum wichtig ist.",
    ],
    faq: [
      {
        q: "Was kostet ein Zauberer in Nürnberg?",
        a: "Das hängt von Format, Dauer und Anfahrt ab. Nach dem Erstgespräch am Telefon erhalten Sie ein schriftliches Angebot mit festem Preis. Die Anfahrt aus Regensburg, gut eine Stunde, wird nach Entfernung berechnet und steht offen im Angebot.",
      },
      {
        q: "Kann Emilian für einen Messestand auf der NürnbergMesse angefragt werden?",
        a: "Ja. Der Auftritt am Messestand ist ein eigenes Format: Close-up-Effekte, die Vorbeigehende stoppen, und danach eine Übergabe an Ihr Standteam. Möglich sind ein halber Tag, ein ganzer Tag oder mehrere Messetage, auf Deutsch oder Englisch.",
      },
      {
        q: "Kommt Emilian auch nach Fürth, Erlangen oder Schwabach?",
        a: "Ja, die ganze Metropolregion liegt im Einsatzgebiet. Die Anfahrt richtet sich nach dem genauen Ort und steht vorab im Angebot.",
      },
    ],
  },
  augsburg: {
    einleitung:
      "Augsburg liegt am Rand des Einsatzgebiets von Emilian Leber, von Regensburg aus knapp zwei Stunden mit dem Auto. Für Firmenfeiern, Hochzeiten und Geburtstage in der Fuggerstadt und in Bayerisch-Schwaben zeigt er Close-up an den Tischen und die Bühnenshow mit 15, 30 oder 45 Minuten.",
    besonderheit:
      "Bei knapp zwei Stunden Anfahrt lohnt sich eine genaue Planung. Im Erstgespräch klärt Emilian mit Ihnen Beginn, Ende und Aufbau und ob bei einem späten Ende eine Übernachtung sinnvoll ist.",
    absaetze: [
      "Augsburg ist mit rund 300.000 Einwohnern die drittgrößte Stadt Bayerns, mit Universität, Hochschule und vielen Unternehmen aus Industrie und Technologie. Entsprechend breit sind die Anlässe. Firmen feiern Weihnachtsfeiern und Jubiläen, Paare heiraten in historischen Sälen, und runde Geburtstage finden im kleinen Kreis statt.",
      "Für Firmenfeiern empfiehlt Emilian meist Close-up beim Empfang und später eine Bühnenshow mit 15, 30 oder 45 Minuten. Bei Hochzeiten begleitet er Sektempfang, Essen und den Moment vor dem Tanz. Für Feiern bis etwa 30 Gäste reicht Close-up direkt am Tisch.",
      "Von Regensburg nach Augsburg sind es knapp zwei Stunden. Die Anfahrt wird nach Entfernung berechnet, bei einem sehr späten Ende kann eine Übernachtung dazukommen. Beides wird vorab geklärt und steht im Angebot, eine Nachberechnung gibt es nicht.",
    ],
    faq: [
      {
        q: "Was kostet ein Zauberer in Augsburg?",
        a: "Das hängt von Format, Dauer und Anfahrt ab. Nach dem Erstgespräch am Telefon erhalten Sie ein schriftliches Angebot mit festem Preis. Die Anfahrt aus Regensburg, knapp zwei Stunden, wird nach Entfernung berechnet. Falls die Feier spät endet, kann eine Übernachtung dazukommen. Beides steht offen im Angebot, bevor Sie zusagen.",
      },
      {
        q: "Lohnt sich bei der Anfahrt ein längeres Programm?",
        a: "Oft ja. Da die Anfahrt ohnehin anfällt, kann es sinnvoll sein, Close-up beim Empfang mit einer Bühnenshow später am Abend zu verbinden. Welche Länge zu Ihrem Ablauf passt, bespricht Emilian mit Ihnen im Erstgespräch.",
      },
      {
        q: "Kommt Emilian auch nach Friedberg, Gersthofen oder Königsbrunn?",
        a: "Ja, das Augsburger Umland liegt ebenfalls im Einsatzgebiet. Die Anfahrt wird für den konkreten Ort berechnet und im Angebot ausgewiesen.",
      },
    ],
  },
  wuerzburg: {
    einleitung:
      "Würzburg erreicht Emilian Leber von Regensburg aus in rund zwei Stunden über die A3. Bei Hochzeiten, Firmenfeiern und privaten Feiern in Würzburg und Unterfranken zeigt er Close-up an den Tischen und die Bühnenshow mit 15, 30 oder 45 Minuten.",
    besonderheit:
      "Würzburg ist Weinstadt. Close-up am Tisch passt gut zu einer Weinprobe oder einem Winzer-Dinner, weil kurze Effekte zwischen den Weinen die Verkostung nicht stören.",
    absaetze: [
      "Würzburg verbindet die barocke Residenz, die zum UNESCO-Welterbe gehört, eine große Universität und den Frankenwein. Viele Feiern drehen sich hier um Wein, etwa Weinproben, Winzer-Dinner oder Hochzeiten auf Weingütern. Close-up fügt sich in die kleinen Pausen ein, und niemand muss dafür aufstehen.",
      "Für Firmenfeiern und größere Hochzeiten kommt eine Bühnenshow mit 15, 30 oder 45 Minuten dazu, als Programmpunkt zwischen Essen und Tanz. Bei kleineren Feiern bis etwa 30 Gäste reicht Close-up am Tisch.",
      "Würzburg liegt am Rand des Einsatzgebiets, rund zwei Stunden über die A3. Die Anfahrt wird nach Entfernung berechnet. Bei einem späten Ende kann eine Übernachtung sinnvoll sein. Beides wird vor der Buchung geklärt und steht im Angebot.",
    ],
    faq: [
      {
        q: "Was kostet ein Zauberer in Würzburg?",
        a: "Das hängt von Format, Dauer und Anfahrt ab. Nach dem Erstgespräch am Telefon erhalten Sie ein schriftliches Angebot mit festem Preis. Würzburg liegt rund zwei Stunden von Regensburg entfernt. Die Anfahrt wird nach Entfernung berechnet, bei spätem Ende kommt gegebenenfalls eine Übernachtung dazu.",
      },
      {
        q: "Passt Zauberei zu einer Weinprobe?",
        a: "Ja. Close-up am Tisch lässt sich in die Pausen zwischen den Weinen einbauen. Emilian bleibt ein paar Minuten pro Tisch, dann geht die Verkostung weiter. Den zeitlichen Ablauf stimmt er im Erstgespräch mit Ihnen und dem Gastgeber ab.",
      },
      {
        q: "Kommt Emilian auch nach Kitzingen, Schweinfurt oder ins Umland?",
        a: "Nach Absprache ja. Würzburg liegt schon am Rand des Einsatzgebiets, weiter entfernte Orte sind je nach Termin möglich. Die Anfahrt steht in jedem Fall vorher im Angebot.",
      },
    ],
  },
  ingolstadt: {
    einleitung:
      "Ingolstadt liegt knapp eine Stunde von Regensburg entfernt, nah genug für kurze Absprachen und flexible Zeiten. Emilian Leber zeigt bei Firmenfeiern, Hochzeiten und Geburtstagen in Ingolstadt und der Region Close-up von Gruppe zu Gruppe und die Bühnenshow mit 15, 30 oder 45 Minuten.",
    besonderheit:
      "Vor jeder Firmenfeier gibt es ein Erstgespräch am Telefon. Darin geht es um Ablauf, Ton und Themen, die tabu sind. Vertrauliches bleibt vertraulich.",
    absaetze: [
      "Ingolstadt ist Sitz von Audi und MediaMarktSaturn und mit der Technischen Hochschule auch Hochschulstadt. Viele Feiern sind hier Firmenveranstaltungen mit großem Publikum, etwa Sommerfeste, Jubiläen und Weihnachtsfeiern. Dafür eignet sich Close-up beim Empfang und eine Bühnenshow mit 15, 30 oder 45 Minuten als fester Programmpunkt.",
      "Bei Hochzeiten verteilt Emilian die Auftritte auf Sektempfang, Essen und den Moment vor dem Tanz. Für kleinere Feiern bis etwa 30 Gäste reicht Close-up am Tisch.",
      "Von Regensburg nach Ingolstadt ist es knapp eine Stunde. Die Anfahrt wird nach Entfernung berechnet und steht im Angebot. Für Weihnachtsfeiern empfiehlt Emilian 8 bis 12 Wochen Vorlauf, sonst reichen meist 4 bis 6 Wochen.",
    ],
    faq: [
      {
        q: "Was kostet ein Zauberer in Ingolstadt?",
        a: "Das hängt von Format, Dauer und Anfahrt ab. Nach dem Erstgespräch am Telefon erhalten Sie ein schriftliches Angebot mit festem Preis. Die Anfahrt aus Regensburg, knapp eine Stunde, wird nach Entfernung berechnet und steht offen im Angebot.",
      },
      {
        q: "Kann die Show auf unser Unternehmen zugeschnitten werden?",
        a: "Ja. Im Erstgespräch fragt Emilian nach Ihrem Team, dem Anlass und dem gewünschten Ton. Daraus baut er einzelne Effekte mit Bezug zu Ihrem Unternehmen ein. Was vertraulich ist, bleibt vertraulich, und sensible Themen lässt er bewusst weg.",
      },
      {
        q: "Kommt Emilian auch nach Eichstätt, Neuburg oder Pfaffenhofen?",
        a: "Ja, die Region um Ingolstadt liegt im Einsatzgebiet. Die Anfahrt wird für den konkreten Ort berechnet und im Angebot ausgewiesen.",
      },
    ],
  },
  passau: {
    einleitung:
      "Passau erreicht Emilian Leber von Regensburg in gut einer Stunde über die A3. Bei Hochzeiten, Firmenfeiern und Geburtstagen in der Dreiflüssestadt und im Passauer Land zeigt er Close-up an den Tischen und die Bühnenshow.",
    besonderheit:
      "Viele Passauer Feiern finden in historischen Räumen oder direkt am Wasser statt. Close-up braucht keine Bühne und keine Technik und funktioniert deshalb auch dort, wo kein Platz für eine Show ist.",
    absaetze: [
      "Passau mit Donau, Inn und Ilz, der Universität und der historischen Altstadt ist ein beliebter Ort für Hochzeiten und Feiern. Viele Räume sind klein, verwinkelt oder historisch. Close-up passt dorthin, weil es ohne Aufbau auskommt und direkt bei den Gästen stattfindet.",
      "Für Firmenfeiern und größere Hochzeiten ab etwa 50 Gästen kann eine Bühnenshow mit 15, 30 oder 45 Minuten dazukommen. Headset und Ton bringt Emilian mit.",
      "Von Regensburg nach Passau ist es gut eine Stunde über die A3. Die Anfahrt wird nach Entfernung berechnet und im Angebot ausgewiesen. Ihre Anfrage geht an das Büro Emilian Leber und wird innerhalb von 24 Stunden beantwortet.",
    ],
    faq: [
      {
        q: "Was kostet ein Zauberer in Passau?",
        a: "Das hängt von Format, Dauer und Anfahrt ab. Nach dem Erstgespräch am Telefon erhalten Sie ein schriftliches Angebot mit festem Preis. Die Anfahrt aus Regensburg, gut eine Stunde, wird nach Entfernung berechnet und steht offen im Angebot.",
      },
      {
        q: "Braucht Emilian eine Bühne?",
        a: "Für Close-up nicht. Er geht von Tisch zu Tisch oder von Gruppe zu Gruppe. Für eine Bühnenshow ab etwa 50 Gästen reicht eine freie Fläche, die alle sehen. Headset und Ton bringt er mit.",
      },
      {
        q: "Kommt Emilian auch nach Vilshofen oder in den Bayerischen Wald?",
        a: "Ja, das Umland von Passau liegt im Einsatzgebiet. Die Anfahrt wird für den konkreten Ort berechnet und steht im Angebot.",
      },
    ],
  },
  landshut: {
    einleitung:
      "Landshut liegt rund 50 Minuten südlich von Regensburg. Emilian Leber zeigt in der niederbayerischen Bezirkshauptstadt Close-up von Gruppe zu Gruppe und die Bühnenshow mit 15, 30 oder 45 Minuten, bei Firmenfeiern ebenso wie bei Hochzeiten und Geburtstagen.",
    besonderheit:
      "Die Anfahrt ist kurz, Absprachen gehen schnell. Für eine Anfrage genügen Datum, Anlass und Gästezahl, das Büro Emilian Leber antwortet innerhalb von 24 Stunden.",
    absaetze: [
      "Landshut ist Bezirkshauptstadt Niederbayerns und bekannt für die Burg Trausnitz, die Martinskirche und die Landshuter Hochzeit. Neben der historischen Altstadt gibt es viele Unternehmen und eine Hochschule. Die Anlässe reichen von Weihnachtsfeiern und Jubiläen bis zu Hochzeiten und runden Geburtstagen.",
      "Für Firmenfeiern empfiehlt Emilian Close-up beim Empfang und eine Bühnenshow mit 15, 30 oder 45 Minuten als Programmpunkt. Bei Hochzeiten begleitet er Sektempfang, Essen und den Moment vor dem Tanz.",
      "Von Regensburg nach Landshut sind es rund 50 Minuten. Die Anfahrt wird nach Entfernung berechnet und steht im Angebot. Das Programm gibt es auf Deutsch oder Englisch.",
    ],
    faq: [
      {
        q: "Was kostet ein Zauberer in Landshut?",
        a: "Das hängt von Format, Dauer und Anfahrt ab. Nach dem Erstgespräch am Telefon erhalten Sie ein schriftliches Angebot mit festem Preis. Die Anfahrt aus Regensburg, rund 50 Minuten, wird nach Entfernung berechnet und steht offen im Angebot.",
      },
      {
        q: "Welches Format passt zu einer Hochzeit in Landshut?",
        a: "Bewährt hat sich eine Aufteilung in drei Teile: Close-up beim Sektempfang, Zauberkunst am Tisch während des Essens und eine kurze Bühnenshow vor dem Eröffnungstanz. Bei kleineren Hochzeiten reicht auch Close-up allein.",
      },
      {
        q: "Kommt Emilian auch in den Landkreis Landshut?",
        a: "Ja, zum Beispiel nach Ergolding, Vilsbiburg oder Rottenburg. Die Anfahrt wird für den Ort berechnet und steht im Angebot.",
      },
    ],
  },
  bamberg: {
    einleitung:
      "Bamberg erreicht Emilian Leber von Regensburg aus in rund anderthalb Stunden. Bei Hochzeiten, Firmenfeiern und Geburtstagen in der Welterbestadt und in Oberfranken zeigt er Close-up an den Tischen und die Bühnenshow mit 15, 30 oder 45 Minuten.",
    besonderheit:
      "In Bamberg wird gern in Brauereigaststätten und Kellern gefeiert. Close-up funktioniert dort gut, weil es keinen Aufbau braucht und direkt am Tisch passiert.",
    absaetze: [
      "Bamberg ist UNESCO-Welterbestadt, Universitätsstadt und für seine Brauereien bekannt. Viele Feiern finden in Brauereigaststätten, Kellern oder historischen Sälen statt. Close-up passt dazu, weil es ohne Bühne auskommt. Für größere Runden ab etwa 50 Gästen kommt eine Bühnenshow mit 15, 30 oder 45 Minuten dazu.",
      "Bei Hochzeiten verteilt Emilian die Auftritte auf Sektempfang, Essen und den Moment vor dem Tanz. Bei Firmenfeiern wird am häufigsten Close-up beim Empfang mit einer kurzen Show als Programmpunkt verbunden.",
      "Von Regensburg nach Bamberg sind es rund 1,5 Stunden. Die Anfahrt wird nach Entfernung berechnet und im Angebot ausgewiesen.",
    ],
    faq: [
      {
        q: "Was kostet ein Zauberer in Bamberg?",
        a: "Das hängt von Format, Dauer und Anfahrt ab. Nach dem Erstgespräch am Telefon erhalten Sie ein schriftliches Angebot mit festem Preis. Die Anfahrt aus Regensburg, rund 1,5 Stunden, wird nach Entfernung berechnet und steht offen im Angebot.",
      },
      {
        q: "Passt ein Zauberer zu einer Feier in der Brauerei oder im Bierkeller?",
        a: "Ja. Close-up am Tisch passt gut zu geselligen Runden, auch wenn es etwas lauter ist. Eine Bühnenshow braucht dagegen einen Moment, in dem alle zuhören. Diesen Moment plant Emilian im Erstgespräch mit Ihnen ein.",
      },
      {
        q: "Kommt Emilian auch nach Forchheim oder ins Bamberger Land?",
        a: "Ja, nach Absprache. Die Anfahrt wird für den konkreten Ort berechnet und steht im Angebot.",
      },
    ],
  },
  bayreuth: {
    einleitung:
      "Bayreuth liegt gut anderthalb Stunden von Regensburg entfernt. Emilian Leber zeigt bei Firmenfeiern, Galas, Hochzeiten und Geburtstagen in Bayreuth und Oberfranken Close-up von Gruppe zu Gruppe und die Bühnenshow mit 15, 30 oder 45 Minuten.",
    besonderheit:
      "Rund um die Festspiele im Sommer gibt es in Bayreuth viele Empfänge. Dafür eignet sich Close-up von Gruppe zu Gruppe, ohne Bühne und direkt bei den Gästen.",
    absaetze: [
      "Bayreuth ist durch die Richard-Wagner-Festspiele und das Markgräfliche Opernhaus bekannt und außerdem Universitätsstadt. Neben Firmenfeiern und Hochzeiten gibt es hier viele Empfänge mit kulturellem Rahmen. Bei solchen Anlässen geht Emilian mit Close-up von Gruppe zu Gruppe. Das ergänzt die Gespräche der Gäste, statt sie zu unterbrechen.",
      "Für Galas und Firmenfeiern mit festem Programmteil kommt eine Bühnenshow mit 15, 30 oder 45 Minuten dazu. Bei Hochzeiten begleitet Emilian Sektempfang, Essen und den Moment vor dem Tanz.",
      "Von Regensburg nach Bayreuth sind es gut 1,5 Stunden. Die Anfahrt wird nach Entfernung berechnet, bei spätem Ende kann eine Übernachtung sinnvoll sein. Beides steht vorab im Angebot.",
    ],
    faq: [
      {
        q: "Was kostet ein Zauberer in Bayreuth?",
        a: "Das hängt von Format, Dauer und Anfahrt ab. Nach dem Erstgespräch am Telefon erhalten Sie ein schriftliches Angebot mit festem Preis. Die Anfahrt aus Regensburg, gut 1,5 Stunden, wird nach Entfernung berechnet und steht offen im Angebot.",
      },
      {
        q: "Eignet sich Zauberei für einen Empfang oder ein Rahmenprogramm während der Festspielzeit?",
        a: "Ja. Bei Empfängen geht Emilian mit Close-up von Gruppe zu Gruppe, ohne dass jemand Platz nehmen muss. Den Ton stimmt er auf den Rahmen ab, auch elegant und leise, wenn es der Anlass verlangt.",
      },
      {
        q: "Wie früh sollten wir anfragen?",
        a: "Für Weihnachtsfeiern und Hochzeiten in der Hochsaison am besten 8 bis 12 Wochen vorher, sonst reichen meist 4 bis 6 Wochen. Das Büro Emilian Leber antwortet innerhalb von 24 Stunden.",
      },
    ],
  },
  erlangen: {
    einleitung:
      "Erlangen erreicht Emilian Leber von Regensburg in rund einer Stunde und 15 Minuten. In der Universitätsstadt zeigt er Close-up, Mentalmagie und die Bühnenshow mit 15, 30 oder 45 Minuten, bei Firmenfeiern, Hochzeiten und Geburtstagen.",
    besonderheit:
      "Erlangen ist geprägt von Forschung, Medizintechnik und Universität. Viele Teams sind international, deshalb gibt es die Show auch auf Englisch.",
    absaetze: [
      "Erlangen ist Universitätsstadt und Standort großer Unternehmen aus Medizintechnik und Industrie, dazu kommen Forschungseinrichtungen wie Fraunhofer. Für ein Publikum, das gern mitdenkt, ist Mentalmagie eine gute Wahl. Bei diesen Effekten sind die Gäste selbst Teil des Experiments.",
      "Für Firmenfeiern empfiehlt Emilian Close-up beim Empfang und eine Bühnenshow mit 15, 30 oder 45 Minuten. Die Show läuft auf Deutsch, auf Anfrage auch auf Englisch. Bei Hochzeiten begleitet er Sektempfang, Essen und den Moment vor dem Tanz.",
      "Von Regensburg nach Erlangen sind es rund eine Stunde und 15 Minuten. Die Anfahrt wird nach Entfernung berechnet und steht im Angebot.",
    ],
    faq: [
      {
        q: "Was kostet ein Zauberer in Erlangen?",
        a: "Das hängt von Format, Dauer und Anfahrt ab. Nach dem Erstgespräch am Telefon erhalten Sie ein schriftliches Angebot mit festem Preis. Die Anfahrt aus Regensburg, rund eine Stunde und 15 Minuten, wird nach Entfernung berechnet und steht offen im Angebot.",
      },
      {
        q: "Funktioniert die Show auch für ein internationales Team?",
        a: "Ja. Close-up und Bühnenshow laufen auf Deutsch, auf Anfrage auch auf Englisch. Welche Sprache besser passt, klärt Emilian mit Ihnen im Erstgespräch.",
      },
      {
        q: "Kommt Emilian auch nach Herzogenaurach oder Fürth?",
        a: "Ja, die Metropolregion Nürnberg liegt im Einsatzgebiet. Die Anfahrt wird für den konkreten Ort berechnet und steht im Angebot.",
      },
    ],
  },
  fuerth: {
    einleitung:
      "Fürth erreicht Emilian Leber von Regensburg in gut einer Stunde. Bei Firmenfeiern, Hochzeiten und Geburtstagen in der Kleeblattstadt zeigt er Close-up an den Tischen und die Bühnenshow mit 15, 30 oder 45 Minuten.",
    besonderheit:
      "Fürth und Nürnberg liegen direkt nebeneinander. Für Veranstaltungen in beiden Städten gelten die gleichen Formate, nur die Anfahrt wird für den genauen Ort berechnet.",
    absaetze: [
      "Fürth ist eine eigenständige Großstadt direkt neben Nürnberg, mit historischer Altstadt und vielen Gaststätten und Sälen für Feiern. Die Anlässe reichen vom runden Geburtstag im Familienkreis bis zur Firmenfeier mit mehreren hundert Gästen.",
      "Für kleine Feiern bis etwa 30 Gäste eignet sich Close-up am Tisch. Für Firmenfeiern und größere Hochzeiten kommt eine Bühnenshow mit 15, 30 oder 45 Minuten dazu. Headset und Ton bringt Emilian mit.",
      "Von Regensburg nach Fürth ist es gut eine Stunde. Die Anfahrt wird nach Entfernung berechnet und steht im Angebot. Anfragen beantwortet das Büro Emilian Leber innerhalb von 24 Stunden.",
    ],
    faq: [
      {
        q: "Was kostet ein Zauberer in Fürth?",
        a: "Das hängt von Format, Dauer und Anfahrt ab. Nach dem Erstgespräch am Telefon erhalten Sie ein schriftliches Angebot mit festem Preis. Die Anfahrt aus Regensburg, gut eine Stunde, wird nach Entfernung berechnet und steht offen im Angebot.",
      },
      {
        q: "Welches Format passt zu einem runden Geburtstag?",
        a: "Bei bis zu etwa 30 Gästen reicht meist Close-up am Tisch, persönlich und ohne Aufbau. Bei größeren Feiern kann eine kurze Bühnenshow dazukommen. Auf Wunsch baut Emilian Geschichten über das Geburtstagskind ein.",
      },
      {
        q: "Kommt Emilian auch nach Nürnberg, Erlangen oder Zirndorf?",
        a: "Ja, die ganze Metropolregion liegt im Einsatzgebiet. Die Anfahrt steht für jeden Ort vorab im Angebot.",
      },
    ],
  },
  rosenheim: {
    einleitung:
      "Rosenheim liegt am Rand des Einsatzgebiets von Emilian Leber, rund zwei Stunden von Regensburg. Bei Firmenfeiern, Hochzeiten und Geburtstagen in Rosenheim und im Inntal zeigt er Close-up von Gruppe zu Gruppe und die Bühnenshow mit 15, 30 oder 45 Minuten.",
    besonderheit:
      "Bei rund zwei Stunden Anfahrt werden Zeiten und Aufbau genau geplant. Vorab wird auch geklärt, ob bei spätem Ende eine Übernachtung sinnvoll ist. Alles steht im Angebot, bevor Sie zusagen.",
    absaetze: [
      "Rosenheim liegt zwischen München und den Alpen am Inn und ist unter anderem für das Herbstfest und die Hochschule bekannt. Viele Hochzeiten in der Region finden in Gasthöfen, auf Schlössern oder in Locations mit Bergblick statt. Dazu kommen Firmenfeiern von Mittelstand und Industrie.",
      "Bei Hochzeiten begleitet Emilian Sektempfang, Essen und den Moment vor dem Tanz. Für Firmenfeiern empfiehlt er Close-up beim Empfang und eine Bühnenshow mit 15, 30 oder 45 Minuten.",
      "Rosenheim liegt rund zwei Stunden von Regensburg und damit am Rand des Einsatzgebiets. Die Anfahrt wird nach Entfernung berechnet. Eine Übernachtung bei spätem Ende wird vorab geklärt, beides steht im Angebot.",
    ],
    faq: [
      {
        q: "Was kostet ein Zauberer in Rosenheim?",
        a: "Das hängt von Format, Dauer und Anfahrt ab. Nach dem Erstgespräch am Telefon erhalten Sie ein schriftliches Angebot mit festem Preis. Die Anfahrt aus Regensburg, rund zwei Stunden, wird nach Entfernung berechnet. Bei spätem Ende kann eine Übernachtung dazukommen. Beides steht vorab offen im Angebot.",
      },
      {
        q: "Kommt Emilian auch an den Chiemsee?",
        a: "Nach Absprache ja. Orte am Chiemsee liegen etwas weiter entfernt als Rosenheim selbst. Ob und wie es passt, hängt von Datum und Uhrzeit ab. Die Anfahrt steht vorher im Angebot.",
      },
      {
        q: "Lohnt sich bei der Anfahrt ein längeres Programm?",
        a: "Häufig ja. Da die Anfahrt ohnehin anfällt, kann sich Close-up beim Empfang mit einer Bühnenshow später am Abend lohnen. Welche Länge zu Ihrem Ablauf passt, bespricht Emilian mit Ihnen im Erstgespräch.",
      },
    ],
  },
  straubing: {
    einleitung:
      "Straubing liegt rund 40 Minuten von Regensburg entfernt, direkt über die A3. Emilian Leber zeigt bei Firmenfeiern, Hochzeiten und Geburtstagen im Gäuboden Close-up an den Tischen und die Bühnenshow mit 15, 30 oder 45 Minuten.",
    besonderheit:
      "Straubing liegt so nah an Regensburg, dass die Anfahrt kaum ins Gewicht fällt. Auch kurzfristige Anfragen prüft das Büro Emilian Leber gern und antwortet innerhalb von 24 Stunden.",
    absaetze: [
      "Straubing ist bekannt für das Gäubodenvolksfest und als Standort des TUM Campus Straubing. Von Regensburg aus ist die Stadt schnell erreichbar, was Planung und Absprachen einfach macht.",
      "Für Firmenfeiern empfiehlt Emilian Close-up beim Empfang und eine Bühnenshow mit 15, 30 oder 45 Minuten. Bei Hochzeiten begleitet er Sektempfang, Essen und den Moment vor dem Tanz. Bei kleineren Feiern bis etwa 30 Gäste reicht Close-up am Tisch.",
      "Von Regensburg nach Straubing sind es rund 40 Minuten über die A3. Die Anfahrt wird nach Entfernung berechnet und steht im Angebot.",
    ],
    faq: [
      {
        q: "Was kostet ein Zauberer in Straubing?",
        a: "Das hängt von Format, Dauer und Anfahrt ab. Nach dem Erstgespräch am Telefon erhalten Sie ein schriftliches Angebot mit festem Preis. Die Anfahrt aus Regensburg, rund 40 Minuten, wird nach Entfernung berechnet und steht offen im Angebot.",
      },
      {
        q: "Funktioniert Zauberei rund ums Gäubodenvolksfest?",
        a: "Bei Empfängen, Firmenabenden oder Feiern in ruhigeren Bereichen ja. Close-up funktioniert, solange man sich am Tisch unterhalten kann. Mitten im lauten Festzelt ist eine Bühnenshow dagegen nicht sinnvoll. Wie Ihr Rahmen aussieht, klärt Emilian mit Ihnen im Erstgespräch.",
      },
      {
        q: "Kommt Emilian auch in den Landkreis Straubing-Bogen?",
        a: "Ja, zum Beispiel nach Bogen oder Mallersdorf-Pfaffenberg. Die Anfahrt wird für den Ort berechnet und steht im Angebot.",
      },
    ],
  },
  freising: {
    einleitung:
      "Freising erreicht Emilian Leber von Regensburg in gut einer Stunde. Bei Firmenfeiern, Konferenzen, Hochzeiten und Geburtstagen in Freising und rund um den Münchner Flughafen zeigt er Close-up und die Bühnenshow, auf Deutsch oder Englisch.",
    besonderheit:
      "Rund um den Flughafen finden viele Tagungen mit internationalen Gästen statt. Close-up und Bühnenshow gibt es auf Anfrage auch auf Englisch, zum Beispiel als Programmpunkt am Konferenzabend.",
    absaetze: [
      "Freising ist Domstadt, Hochschulstandort mit dem Campus Weihenstephan und direkter Nachbar des Münchner Flughafens. Viele Veranstaltungen hier sind Tagungen und Konferenzen mit Gästen aus aller Welt. Dazu kommen Hochzeiten und Firmenfeiern aus der Region.",
      "Für Tagungsabende und Firmenfeiern empfiehlt Emilian Close-up beim Get-together und eine Bühnenshow mit 15, 30 oder 45 Minuten, auf Deutsch und auf Anfrage auch auf Englisch. Bei Hochzeiten begleitet er Sektempfang, Essen und den Moment vor dem Tanz.",
      "Von Regensburg nach Freising ist es gut eine Stunde. Die Anfahrt wird nach Entfernung berechnet und steht im Angebot.",
    ],
    faq: [
      {
        q: "Was kostet ein Zauberer in Freising?",
        a: "Das hängt von Format, Dauer und Anfahrt ab. Nach dem Erstgespräch am Telefon erhalten Sie ein schriftliches Angebot mit festem Preis. Die Anfahrt aus Regensburg, gut eine Stunde, wird nach Entfernung berechnet und steht offen im Angebot.",
      },
      {
        q: "Eignet sich Zauberei für einen Konferenzabend oder Tagungsabend?",
        a: "Ja. Close-up beim Get-together bringt die Teilnehmenden ins Gespräch. Eine Bühnenshow mit 15, 30 oder 45 Minuten passt als Programmpunkt nach dem Abendessen. Beides gibt es auf Deutsch oder Englisch.",
      },
      {
        q: "Kommt Emilian auch nach Erding oder Moosburg?",
        a: "Ja, das Umland liegt im Einsatzgebiet. Die Anfahrt wird für den konkreten Ort berechnet und steht im Angebot.",
      },
    ],
  },
  amberg: {
    einleitung:
      "Amberg liegt wie Regensburg in der Oberpfalz, knapp eine Stunde entfernt. Emilian Leber zeigt bei Firmenfeiern, Hochzeiten und Geburtstagen in Amberg und im Landkreis Amberg-Sulzbach Close-up an den Tischen und die Bühnenshow mit 15, 30 oder 45 Minuten.",
    besonderheit:
      "Amberg und Regensburg liegen beide in der Oberpfalz. Die Anfahrt ist überschaubar und steht offen im Angebot.",
    absaetze: [
      "Amberg ist eine der alten Oberpfälzer Städte mit gut erhaltener Altstadt, dazu Hochschulstandort und Sitz mehrerer Industrieunternehmen. Typische Anlässe sind Weihnachtsfeiern und Jubiläen, Hochzeiten und runde Geburtstage.",
      "Für Firmenfeiern empfiehlt Emilian Close-up beim Empfang und eine Bühnenshow mit 15, 30 oder 45 Minuten. Bei Hochzeiten begleitet er Sektempfang, Essen und den Moment vor dem Tanz. Kleine Feiern bis etwa 30 Gäste funktionieren mit Close-up am Tisch.",
      "Von Regensburg nach Amberg ist es knapp eine Stunde. Die Anfahrt wird nach Entfernung berechnet und steht im Angebot. Für die Bühnenshow im Saal beginnt der Aufbau etwa 30 Minuten vor dem Auftritt.",
    ],
    faq: [
      {
        q: "Was kostet ein Zauberer in Amberg?",
        a: "Das hängt von Format, Dauer und Anfahrt ab. Nach dem Erstgespräch am Telefon erhalten Sie ein schriftliches Angebot mit festem Preis. Die Anfahrt aus Regensburg, knapp eine Stunde, wird nach Entfernung berechnet und steht offen im Angebot.",
      },
      {
        q: "Was braucht es für eine Bühnenshow im Saal?",
        a: "Eine freie Fläche, die alle Gäste sehen können, und einen kurzen Moment Ruhe im Ablauf. Headset und Ton bringt Emilian mit, einen Tech-Rider gibt es auf Anfrage. Der Aufbau beginnt etwa 30 Minuten vor dem Auftritt.",
      },
      {
        q: "Kommt Emilian auch nach Sulzbach-Rosenberg oder Schwandorf?",
        a: "Ja, die ganze Oberpfalz liegt im Einsatzgebiet. Die Anfahrt wird für den Ort berechnet und steht im Angebot.",
      },
    ],
  },
  "weiden-in-der-oberpfalz": {
    einleitung:
      "Weiden erreicht Emilian Leber von Regensburg in rund einer Stunde über die A93. Bei Firmenfeiern, Hochzeiten und Geburtstagen in Weiden und der nördlichen Oberpfalz zeigt er Close-up von Gruppe zu Gruppe und die Bühnenshow mit 15, 30 oder 45 Minuten.",
    besonderheit:
      "Weiden ist das Zentrum der nördlichen Oberpfalz. Auch Feiern in Neustadt an der Waldnaab, Tirschenreuth oder Vohenstrauß sind von hier gut erreichbar.",
    absaetze: [
      "Weiden ist Oberzentrum der nördlichen Oberpfalz und Standort der OTH Amberg-Weiden. Typische Anlässe sind Weihnachtsfeiern und Jubiläen von Unternehmen, Hochzeiten und runde Geburtstage.",
      "Für Firmenfeiern empfiehlt Emilian Close-up beim Empfang und eine Bühnenshow mit 15, 30 oder 45 Minuten nach dem Essen. Bei Hochzeiten begleitet er Sektempfang, Essen und den Moment vor dem Tanz.",
      "Von Regensburg nach Weiden ist es rund eine Stunde über die A93. Die Anfahrt wird nach Entfernung berechnet und steht im Angebot. Für Termine im Dezember lohnt sich eine Anfrage 8 bis 12 Wochen vorher.",
    ],
    faq: [
      {
        q: "Was kostet ein Zauberer in Weiden?",
        a: "Das hängt von Format, Dauer und Anfahrt ab. Nach dem Erstgespräch am Telefon erhalten Sie ein schriftliches Angebot mit festem Preis. Die Anfahrt aus Regensburg, rund eine Stunde, wird nach Entfernung berechnet und steht offen im Angebot.",
      },
      {
        q: "Eignet sich ein Zauberer für eine Weihnachtsfeier in Weiden?",
        a: "Ja. Bewährt hat sich Close-up beim Empfang und eine Bühnenshow mit 15, 30 oder 45 Minuten nach dem Essen. Den Ton stimmt Emilian im Erstgespräch auf Ihr Team ab. Für Termine im Dezember fragen Sie am besten 8 bis 12 Wochen vorher an.",
      },
      {
        q: "Kommt Emilian auch nach Tirschenreuth oder Neustadt an der Waldnaab?",
        a: "Ja, die nördliche Oberpfalz liegt im Einsatzgebiet. Die Anfahrt wird für den Ort berechnet und steht im Angebot.",
      },
    ],
  },
  deggendorf: {
    einleitung:
      "Deggendorf liegt rund 50 Minuten von Regensburg entfernt, über die A3. Emilian Leber zeigt bei Hochzeiten, Firmenfeiern und Geburtstagen in Deggendorf und am Rand des Bayerischen Waldes Close-up an den Tischen und die Bühnenshow mit 15, 30 oder 45 Minuten.",
    besonderheit:
      "Viele Hochzeiten in der Region finden in Hotels und Gasthöfen im Bayerischen Wald statt. Close-up braucht keinen Aufbau und passt in jeden Raum, für die Bühnenshow reicht eine freie Fläche.",
    absaetze: [
      "Deggendorf liegt an der Donau am Übergang zum Bayerischen Wald und ist Standort der Technischen Hochschule Deggendorf. Typische Anlässe in der Region sind Hochzeiten in Hotels und Gasthöfen sowie Firmenfeiern von Mittelstand und Industrie.",
      "Bei Hochzeiten begleitet Emilian Sektempfang, Essen und den Moment vor dem Tanz. Für Firmenfeiern empfiehlt er Close-up beim Empfang und eine Bühnenshow mit 15, 30 oder 45 Minuten.",
      "Von Regensburg nach Deggendorf sind es rund 50 Minuten über die A3. Die Anfahrt wird nach Entfernung berechnet und steht im Angebot. Bei abgelegenen Locations im Bayerischen Wald werden Zufahrt und Aufbau vorher kurz geklärt.",
    ],
    faq: [
      {
        q: "Was kostet ein Zauberer in Deggendorf?",
        a: "Das hängt von Format, Dauer und Anfahrt ab. Nach dem Erstgespräch am Telefon erhalten Sie ein schriftliches Angebot mit festem Preis. Die Anfahrt aus Regensburg, rund 50 Minuten, wird nach Entfernung berechnet und steht offen im Angebot.",
      },
      {
        q: "Kommt Emilian auch zu Hochzeiten im Bayerischen Wald?",
        a: "Ja. Die Anfahrt wird für die konkrete Location berechnet und steht vorab im Angebot. Bei abgelegenen Orten werden Zufahrt und Aufbau vorher kurz geklärt.",
      },
      {
        q: "Welches Format passt zu einer Hochzeit?",
        a: "Meist Close-up beim Sektempfang, Zauberkunst am Tisch während des Essens und eine kurze Bühnenshow vor dem Eröffnungstanz. Bei kleineren Hochzeiten reicht Close-up allein.",
      },
    ],
  },
  erding: {
    einleitung:
      "Erding erreicht Emilian Leber von Regensburg in gut einer Stunde. Bei Firmenfeiern, Sommerfesten, Hochzeiten und Geburtstagen in Erding und im Landkreis zeigt er Close-up von Tisch zu Tisch und die Bühnenshow mit 15, 30 oder 45 Minuten.",
    besonderheit:
      "Erding liegt nah am Münchner Flughafen. Bei Veranstaltungen mit internationalen Gästen gibt es das Programm auch auf Englisch.",
    absaetze: [
      "Erding ist bekannt für die Therme, das Weißbier und das Herbstfest und liegt nah am Münchner Flughafen. Neben Firmenfeiern und Hochzeiten gibt es hier viele Sommerfeste und Feiern im Freien.",
      "Für Feiern draußen und im Biergarten eignet sich Close-up, weil es ohne Bühne und Technik auskommt. Für Firmenfeiern mit festem Programmteil kommt eine Bühnenshow mit 15, 30 oder 45 Minuten dazu. Bei Hochzeiten begleitet Emilian Sektempfang, Essen und den Moment vor dem Tanz.",
      "Von Regensburg nach Erding ist es gut eine Stunde. Die Anfahrt wird nach Entfernung berechnet und steht im Angebot.",
    ],
    faq: [
      {
        q: "Was kostet ein Zauberer in Erding?",
        a: "Das hängt von Format, Dauer und Anfahrt ab. Nach dem Erstgespräch am Telefon erhalten Sie ein schriftliches Angebot mit festem Preis. Die Anfahrt aus Regensburg, gut eine Stunde, wird nach Entfernung berechnet und steht offen im Angebot.",
      },
      {
        q: "Passt Zauberei zu einem Sommerfest oder einer Feier im Biergarten?",
        a: "Close-up ja. Emilian geht von Tisch zu Tisch, auch draußen. Eine Bühnenshow braucht dagegen einen Moment, in dem alle zuhören, und bei Tageslicht eine gut sichtbare Fläche. Beides wird im Erstgespräch eingeplant.",
      },
      {
        q: "Kommt Emilian auch nach Dorfen oder Freising?",
        a: "Ja, das Umland liegt im Einsatzgebiet. Die Anfahrt wird für den Ort berechnet und steht im Angebot.",
      },
    ],
  },
  kelheim: {
    einleitung:
      "Kelheim liegt nur rund 30 Minuten von Regensburg entfernt. Emilian Leber zeigt bei Hochzeiten, Firmenfeiern und Geburtstagen in Kelheim, rund um Weltenburg und im Altmühltal Close-up an den Tischen und die Bühnenshow mit 15, 30 oder 45 Minuten.",
    besonderheit:
      "Die Anfahrt ist kurz und die Anfahrtskosten sind gering. Kelheim, Weltenburg und das untere Altmühltal liegen direkt vor der Regensburger Haustür.",
    absaetze: [
      "Kelheim liegt an der Mündung der Altmühl in die Donau, mit der Befreiungshalle über der Stadt und dem Donaudurchbruch zum Kloster Weltenburg. Die Landschaft macht die Gegend beliebt für Hochzeiten und Feiern im kleineren Rahmen.",
      "Bei Hochzeiten begleitet Emilian Sektempfang, Essen und den Moment vor dem Tanz. Für Firmenfeiern empfiehlt er Close-up beim Empfang und eine Bühnenshow mit 15, 30 oder 45 Minuten.",
      "Von Regensburg nach Kelheim sind es rund 30 Minuten. Die Anfahrt wird nach Entfernung berechnet und steht im Angebot. Sein eigenes Magic Dinner veranstaltet Emilian im Restaurant Wald & Wiese in Sinzing bei Regensburg, von Kelheim aus schnell erreichbar.",
    ],
    faq: [
      {
        q: "Was kostet ein Zauberer in Kelheim?",
        a: "Das hängt von Format, Dauer und Anfahrt ab. Nach dem Erstgespräch am Telefon erhalten Sie ein schriftliches Angebot mit festem Preis. Die Anfahrt aus Regensburg, rund 30 Minuten, wird nach Entfernung berechnet und steht offen im Angebot.",
      },
      {
        q: "Kommt Emilian auch zu Hochzeiten in Weltenburg oder im Altmühltal?",
        a: "Ja, die Region liegt direkt vor seiner Haustür. Die Anfahrt wird für die konkrete Location berechnet und steht im Angebot.",
      },
      {
        q: "Gibt es das Magic Dinner auch in der Nähe von Kelheim?",
        a: "Ja. Das Magic Dinner findet im Restaurant Wald & Wiese in Sinzing bei Regensburg statt, von Kelheim aus schnell erreichbar. Ein Magic Dinner in Ihrer eigenen Location ist auf Anfrage möglich.",
      },
    ],
  },
  "neumarkt-in-der-oberpfalz": {
    einleitung:
      "Neumarkt liegt zwischen Regensburg und Nürnberg, rund 45 Minuten über die A3. Emilian Leber zeigt bei Firmenfeiern, Hochzeiten und Geburtstagen in Neumarkt und im Oberpfälzer Jura Close-up von Gruppe zu Gruppe und die Bühnenshow mit 15, 30 oder 45 Minuten.",
    besonderheit:
      "Neumarkt liegt an der A3 Richtung Nürnberg. Die Anfahrt ist kurz und steht offen im Angebot, Anfragen werden innerhalb von 24 Stunden beantwortet.",
    absaetze: [
      "Neumarkt in der Oberpfalz liegt verkehrsgünstig an der A3 zwischen Regensburg und Nürnberg und hat einen starken Mittelstand. Typische Anlässe sind Firmenfeiern, Hochzeiten und runde Geburtstage.",
      "Für Firmenfeiern empfiehlt Emilian Close-up beim Empfang und eine Bühnenshow mit 15, 30 oder 45 Minuten nach dem Essen. Bei Hochzeiten begleitet er Sektempfang, Essen und den Moment vor dem Tanz. Kleine Feiern bis etwa 30 Gäste funktionieren mit Close-up am Tisch.",
      "Von Regensburg nach Neumarkt sind es rund 45 Minuten über die A3. Die Anfahrt wird nach Entfernung berechnet und steht im Angebot.",
    ],
    faq: [
      {
        q: "Was kostet ein Zauberer in Neumarkt in der Oberpfalz?",
        a: "Das hängt von Format, Dauer und Anfahrt ab. Nach dem Erstgespräch am Telefon erhalten Sie ein schriftliches Angebot mit festem Preis. Die Anfahrt aus Regensburg, rund 45 Minuten, wird nach Entfernung berechnet und steht offen im Angebot.",
      },
      {
        q: "Welches Format passt zu einer Firmenfeier?",
        a: "Meist Close-up beim Empfang und eine Bühnenshow mit 15, 30 oder 45 Minuten nach dem Essen. Im Erstgespräch klärt Emilian mit Ihnen Anlass, Publikum und Ton, damit die Show zu Ihrem Team passt.",
      },
      {
        q: "Kommt Emilian auch nach Berching, Parsberg oder Velburg?",
        a: "Ja, der Landkreis Neumarkt liegt im Einsatzgebiet. Die Anfahrt wird für den Ort berechnet und steht im Angebot.",
      },
    ],
  },
  cham: {
    einleitung:
      "Cham liegt knapp eine Stunde nordöstlich von Regensburg. Emilian Leber zeigt bei Hochzeiten, Firmenfeiern und Geburtstagen in Cham und im Landkreis Close-up an den Tischen und die Bühnenshow mit 15, 30 oder 45 Minuten.",
    besonderheit:
      "Viele Feiern im Landkreis Cham finden in Gasthöfen und Hotels auf dem Land statt. Close-up braucht keinen Aufbau, für die Bühnenshow reicht eine freie Fläche. Headset und Ton bringt Emilian mit.",
    absaetze: [
      "Cham ist Kreisstadt im Osten der Oberpfalz, am Übergang zum Bayerischen Wald. Typische Anlässe im Landkreis sind Hochzeiten in Gasthöfen und Hotels, Weihnachtsfeiern von Unternehmen und runde Geburtstage.",
      "Für Firmenfeiern empfiehlt Emilian Close-up beim Empfang und eine Bühnenshow mit 15, 30 oder 45 Minuten. Bei Hochzeiten begleitet er Sektempfang, Essen und den Moment vor dem Tanz.",
      "Von Regensburg nach Cham ist es knapp eine Stunde. Die Anfahrt wird nach Entfernung berechnet und steht im Angebot. Für Weihnachtsfeiern im Dezember sind die Freitage und Samstage zuerst vergeben.",
    ],
    faq: [
      {
        q: "Was kostet ein Zauberer in Cham?",
        a: "Das hängt von Format, Dauer und Anfahrt ab. Nach dem Erstgespräch am Telefon erhalten Sie ein schriftliches Angebot mit festem Preis. Die Anfahrt aus Regensburg, knapp eine Stunde, wird nach Entfernung berechnet und steht offen im Angebot.",
      },
      {
        q: "Kommt Emilian auch nach Roding, Furth im Wald oder Bad Kötzting?",
        a: "Ja, der Landkreis Cham liegt im Einsatzgebiet. Die Anfahrt wird für den Ort berechnet und steht im Angebot.",
      },
      {
        q: "Wie früh sollten wir für eine Weihnachtsfeier anfragen?",
        a: "Für Termine im Dezember am besten 8 bis 12 Wochen vorher, die Freitage und Samstage sind zuerst vergeben. Sonst reichen meist 4 bis 6 Wochen. Das Büro Emilian Leber antwortet innerhalb von 24 Stunden.",
      },
    ],
  },
};
