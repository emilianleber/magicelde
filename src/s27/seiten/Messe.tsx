import FormatSeite from "@/s27/FormatSeite";
import { MESSE } from "@/s27/daten/formate";
import haende from "@/assets/haende-interaktion.jpg";
import publikum from "@/assets/audience-reactions.jpg";

/** /messe-magier */
export default function Messe() {
  return (
    <FormatSeite
      pfad="/messe-magier"
      farbe="#1e3a8a"
      d={MESSE}
      folge={["kurz", "ablauf", "nutzen", "passt"]}
      dunkel="ablauf"
      farbig="passt"
      held={{ bild: "/b27/firma.jpg", alt: "Emilian Leber zaubert für Gäste einer Firmenveranstaltung" }}
      bild={{ src: haende, alt: "Hände von Gästen bei einem Kunststück aus nächster Nähe" }}
      breit={{ src: publikum, alt: "Besucher reagieren auf ein Kunststück" }}
      zweit={["/close-up", "Close-up"]}
      anlass="Firmenfeier"
    />
  );
}
