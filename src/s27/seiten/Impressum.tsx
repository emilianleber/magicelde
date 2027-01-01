import Rechtstext from "@/s27/Rechtstext";

/** /impressum: Wortlaut unverändert aus der bisherigen Seite übernommen. */
export default function Impressum() {
  return (
    <Rechtstext
      pfad="/impressum"
      titel="Impressum | Emilian Leber Zauberkünstler"
      beschreibung="Impressum von magicel.de — Emilian Leber, Zauberkünstler aus Bayern. Kontakt, Verantwortliche Stelle, Pflichtangaben nach § 5 TMG."
      ueberschrift="Impressum"
      stand="Stand: Mai 2026"
    >
      <div>
        <h2>
          Angaben gemäß § 5 TMG
        </h2>
        <p>
          Emilian Leber
          <br />
          MagicEL Entertainment
          <br />
          Reichsstiftstraße 18
          <br />
          93055 Regensburg, Bayern
          <br />
          Deutschland
        </p>
      </div>

      <div>
        <h2>Kontakt</h2>
        <p>
          E-Mail:{" "}
          <a
            href="mailto:el@magicel.de"
          >
            el@magicel.de
          </a>
          <br />
          Telefon: +49 15563744696
          <br />
          Web:{" "}
          <a
            href="https://www.magicel.de"
          >
            www.magicel.de
          </a>
        </p>
      </div>

      <div>
        <h2>
          Umsatzsteuer
        </h2>
        <p>
          Kleinunternehmer im Sinne von § 19 UStG. Es wird keine Umsatzsteuer
          ausgewiesen, eine Umsatzsteuer-Identifikationsnummer besteht nicht.
        </p>
      </div>

      <div>
        <h2>
          Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV
        </h2>
        <p>
          Emilian Leber
          <br />
          Anschrift wie oben
        </p>
      </div>

      <div>
        <h2>
          Streitschlichtung
        </h2>
        <p>
          Die Europäische Kommission stellt eine Plattform zur
          Online-Streitbeilegung (OS) bereit:{" "}
          <a
            href="https://ec.europa.eu/consumers/odr"
            target="_blank"
            rel="noopener noreferrer"
          >
            https://ec.europa.eu/consumers/odr
          </a>
          . Wir sind nicht bereit oder verpflichtet, an
          Streitbeilegungsverfahren vor einer
          Verbraucherschlichtungsstelle teilzunehmen.
        </p>
      </div>

      <div>
        <h2>
          Haftung für Inhalte
        </h2>
        <p>
          Als Diensteanbieter sind wir gemäß § 7 Abs. 1 TMG für eigene
          Inhalte auf diesen Seiten nach den allgemeinen Gesetzen
          verantwortlich. Nach §§ 8 bis 10 TMG sind wir als
          Diensteanbieter jedoch nicht verpflichtet, übermittelte oder
          gespeicherte fremde Informationen zu überwachen oder nach
          Umständen zu forschen, die auf eine rechtswidrige Tätigkeit
          hinweisen. Bei Bekanntwerden entsprechender Rechtsverletzungen
          werden wir diese Inhalte umgehend entfernen.
        </p>
      </div>

      <div>
        <h2>
          Haftung für Links
        </h2>
        <p>
          Unser Angebot enthält Links zu externen Websites Dritter, auf
          deren Inhalte wir keinen Einfluss haben. Für die Inhalte der
          verlinkten Seiten ist stets der jeweilige Anbieter oder
          Betreiber der Seiten verantwortlich.
        </p>
      </div>

      <div>
        <h2>
          Urheberrecht
        </h2>
        <p>
          Die durch den Seitenbetreiber erstellten Inhalte und Werke auf
          diesen Seiten unterliegen dem deutschen Urheberrecht.
          Vervielfältigung, Bearbeitung, Verbreitung und jede Art der
          Verwertung außerhalb der Grenzen des Urheberrechts bedürfen
          der schriftlichen Zustimmung.
        </p>
      </div>

      <div>
        <h2>
          Bildnachweis
        </h2>
        <p>
          Alle Fotos: © Emilian Leber / MagicEL Entertainment, sofern
          nicht anders angegeben. Studiofotos im blauen Anzug: Fotostudio Daniel.
        </p>
      </div>
    </Rechtstext>
  );
}
