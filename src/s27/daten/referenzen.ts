import buehneZuschauer from "@/assets/buehne-zuschauer.jpg";
import emotionen from "@/assets/emotionen.jpg";
import stageShow from "@/assets/stage-show.jpg";
import nextime from "@/assets/nextime-weihnachtsfeier.jpg";

/**
 * Referenzen für /referenzen (Design 2027), dritte Person.
 * Inhalte aus der bisherigen Referenzen-Seite übernommen; nichts hinzuerfunden.
 * Zitate sind wörtliche Auszüge aus Google-Rezensionen.
 */
export interface Referenz {
  name: string;
  /** Fehlt das Logo, steht der Name als Schriftzug. */
  logo?: string;
  /** Kurzzeile: Anlass und Größe. */
  zeile: string;
  ort?: string;
  jahr: number;
  format?: string;
  text: string;
  zitat?: string;
  zitatVon?: string;
  bild?: string;
  bildLage?: string;
}

/** Ausführlich erzählte Aufträge. */
export const FAELLE: Referenz[] = [
  {
    name: "Versicherungskammer Bayern",
    logo: "/logos/vkb.png",
    zeile: "Mitarbeiterfest, 200 Gäste",
    ort: "Nähe Ingolstadt",
    jahr: 2024,
    format: "Magic Camp und Bühnenshow",
    text: "Gewünscht war ein Zauber-Workshop für kleine Gruppen. Emilian entwickelte dafür ein eigenes Konzept: ein Magic Camp mit wechselnden Stationen, an denen jeder Gast selbst ein, zwei Kunststücke lernt. Am Ende führte eine Show auf der Bühne alle Stationen zusammen.",
    zitat: "… rund 200 geladene Gäste eines Bayerischen Versicherungsunternehmens mit einer eigens entwickelten Zaubertrickshow in einem inszenierten Magic Camp begeistert hat - es war einfach Mega!",
    zitatVon: "Jan von Lehmann, Agenturgruppe Wächter, München",
    bild: buehneZuschauer,
    bildLage: "center 25%",
  },
  {
    name: "STRABAG",
    logo: "/logos/strabag.png",
    zeile: "Weihnachtsfeier, 80 Gäste",
    ort: "Regensburg",
    jahr: 2024,
    format: "Close-up und Bühnenshow",
    text: "Angefragt war eine reine Bühnenshow im Restaurant. Nach einem Blick auf Raum und Tische empfahl Emilian etwas anderes: Close-up beim Glühweinempfang, Zauberei an den Tischen während des Essens und die Show nach dem Hauptgang. So wurde aus 25 Minuten ein Programm über den ganzen Abend.",
    bild: emotionen,
    bildLage: "center 30%",
  },
  {
    name: "XXXLutz",
    logo: "/logos/xxxlutz.png",
    zeile: "Firmenveranstaltung, rund 250 Gäste",
    ort: "Würzburg",
    jahr: 2025,
    format: "Close-up und Bühnenshow",
    text: "Führungskreis, Vertriebspartner und langjährige Mitarbeiter an einem Abend. Im Vorgespräch sammelte Emilian Geschichten aus dem Haus, die später in der Show auftauchten. Beim Empfang zauberte er an den Tischen, danach folgten 25 Minuten auf der Bühne zwischen Rede und Buffet.",
    bild: stageShow,
    bildLage: "center 30%",
  },
  {
    name: "NEXTIME",
    logo: "/logos/nextime.png",
    zeile: "Weihnachtsfeier, 30 Gäste",
    ort: "Regensburg",
    jahr: 2026,
    format: "Close-up und Show",
    text: "Rund 30 Gäste an einer festlich gedeckten Tafel im Prüfeninger Schlossgarten. Gewünscht waren Zauberei direkt am Platz und ein gemeinsamer Moment für alle. In kleiner Runde geht beides ohne Bühne.",
    bild: nextime,
    bildLage: "center 40%",
  },
  {
    name: "Stadt Deggendorf",
    logo: "/logos/stadt-deggendorf.svg",
    zeile: "50 Jahre Tourist-Information",
    ort: "Deggendorf",
    jahr: 2026,
    format: "Close-up an zwei Eingängen",
    text: "Zum Jubiläum sollten Besucher die Stände im eigenen Haus wahrnehmen und nicht nur durchlaufen. Emilian stand deshalb an beiden Eingängen. Wer hereinkam, erlebte ein kurzes Kunststück und bekam danach den Hinweis, welcher Stand ein paar Meter weiter wartet.",
  },
  {
    name: "Holz-Weiß",
    logo: "/logos/holz-weiss.png",
    zeile: "Weihnachtsfeier",
    jahr: 2026,
    text: "Auftritt bei der Weihnachtsfeier der Bau- und Möbelschreinerei mit Holzfachmarkt am 4. Dezember 2026.",
    zitat: "Wir fanden es richtig cool und auch unsere Gäste waren begeistert. Eine tolle Unterhaltung und ein echtes Highlight unserer Feier.",
    zitatVon: "Julia Weiß, Holz Weiß Schreinerei",
  },
];

/** Weitere Auftritte, kurz. */
export const WEITERE: Referenz[] = [
  { name: "Sixt", logo: "/logos/sixt.png", zeile: "Kundenabend", ort: "München", jahr: 2025, format: "Close-up", text: "Kundenabend an Stehtischen. Emilian ging von Gruppe zu Gruppe und brachte Vertrieb und Kunden ins Gespräch." },
  { name: "Sparkasse", logo: "/logos/sparkasse.png", zeile: "Mitarbeiterfeier", ort: "Regensburg", jahr: 2024, format: "Bühnenshow", text: "30 Minuten Show zwischen Vorstandsrede und Buffet, für alle im Haus gleichermaßen gedacht." },
  { name: "NORMA", logo: "/logos/norma.png", zeile: "Einstimmung der Gäste", jahr: 2026, format: "Close-up", text: "Close-up zur Einstimmung am 9. Dezember 2026, direkt bei den Gästen." },
  { name: "HEIM & HAUS", logo: "/logos/heim-haus.png", zeile: "Vertriebstagung", ort: "Nürnberg", jahr: 2025, format: "Bühnenshow", text: "Show am Ende eines langen Tages voller Vorträge. Danach war der Kopf wieder frei." },
  { name: "Schneider Weisse", logo: "/logos/schneider-weisse.png", zeile: "Kundenabend mit Verkostung", ort: "Kelheim", jahr: 2024, format: "Close-up", text: "Bierverkostung in der historischen Brauerei, Zauberei an den Tischen zwischen den Runden." },
  { name: "Wald & Wiese", logo: "/logos/wald-wiese.png", zeile: "Magic Dinner", ort: "Sinzing bei Regensburg", jahr: 2026, format: "Magic Dinner", text: "Das Restaurant, in dem Emilian sein eigenes Magic Dinner veranstaltet: vier Gänge, Close-up an jedem Tisch." },
  { name: "Stadt Regensburg", logo: "/logos/stadt-regensburg.png", zeile: "Offizieller Empfang", ort: "Regensburg", jahr: 2024, format: "Close-up", text: "Empfang mit Gästen aus Wirtschaft und Politik. Close-up in den ersten 90 Minuten, bevor die Reden beginnen." },
  { name: "Oktoberfest", logo: "/logos/oktoberfest.png", zeile: "Private Feier im Festzelt", ort: "München", jahr: 2024, format: "Close-up", text: "Laut, eng, ausgelassen. Close-up braucht kein Mikrofon und kommt an jeden Tisch." },
  { name: "Turmtheater", logo: "/logos/turmtheater.png", zeile: "Varieté-Abend", ort: "Regensburg", jahr: 2025, format: "Bühnenshow", text: "20 Minuten vor dem Finale eines Varieté-Abends, vor ausverkauftem Saal." },
  { name: "Steinhofer Ingenieure", logo: "/logos/steinhofer.png", zeile: "Firmenjubiläum", ort: "Regensburg", jahr: 2024, format: "Bühnenshow", text: "Jubiläum mit Mitarbeitern, Familien und Geschäftspartnern. Die Geschichte der Firma kam in der Show vor." },
  { name: "Drying Little Tears", logo: "/logos/drying-little-tears.png", zeile: "Benefizgala", ort: "München", jahr: 2025, format: "Close-up", text: "Gala zugunsten der Stiftung für krebskranke Kinder. Emilian trat ohne Gage auf." },
  { name: "Alte Mälzerei", zeile: "Galaabend", ort: "Regensburg", jahr: 2024, format: "Bühnenshow", text: "Bühnenshow in einer der bekanntesten Veranstaltungsstätten der Stadt." },
  { name: "Agenturgruppe Wächter", logo: "/logos/waechter.png", zeile: "Agentur", ort: "Bayern", jahr: 2025, text: "Die Agentur bucht Emilian mehrmals im Jahr für Firmenveranstaltungen in Ostbayern." },
  { name: "Business Entertainment", logo: "/logos/business-entertainment.png", zeile: "Agentur", ort: "Bayern", jahr: 2025, text: "Wiederkehrende Buchungen für Firmenveranstaltungen, vom Close-up bis zur Bühnenshow." },
  { name: "Greatest Talent", logo: "/logos/greatest-talent.png", zeile: "TV-Talentshow", ort: "München", jahr: 2023, text: "Auftritt vor Studiopublikum und Kamera, Einzug ins Finale." },
];
