import FormatSeite from "@/s27/FormatSeite";
import { COMEDY } from "@/s27/daten/formate";
import emotionen from "@/assets/emotionen.jpg";
import zuschauer from "@/assets/zuschauer-blau.jpg";

/** /comedy-zauberei */
export default function Comedy() {
  return (
    <FormatSeite
      pfad="/comedy-zauberei"
      farbe="#c2410c"
      d={COMEDY}
      folge={["nutzen", "kurz", "passt", "ablauf"]}
      dunkel="ablauf"
      farbig="kurz"
      held={{ bild: "/b27/buehne2.jpg", alt: "Emilian Leber während der Show" }}
      bild={{ src: emotionen, alt: "Lachende Gäste während eines Kunststücks", lage: "center 30%" }}
      breit={{ src: zuschauer, alt: "Publikum im Saal während der Show" }}
      zweit={["/buehnenshow", "Bühnenshow"]}
    />
  );
}
