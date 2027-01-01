import FormatSeite from "@/s27/FormatSeite";
import { MESSE } from "@/s27/daten/formate";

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
      bild={{ src: "/b27/stehtisch.jpg", alt: "Emilian Leber zaubert an einem Stehtisch mit Ballons" }}
      breit={{ src: "/b27/dinnerraum.jpg", alt: "Emilian Leber steht vor einer Reihe lachender Gäste" }}
      zweit={["/close-up", "Close-up"]}
      anlass="Firmenfeier"
    />
  );
}
