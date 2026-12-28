import FormatSeite from "@/s27/FormatSeite";
import { MODERATION } from "@/s27/daten/formate";
import moderator from "@/assets/moderator-hero.jpg";
import buehne from "@/assets/buehne-zuschauer.jpg";

/** /moderation */
export default function Moderation() {
  return (
    <FormatSeite
      pfad="/moderation"
      farbe="#8a1c3c"
      d={MODERATION}
      folge={["kurz", "nutzen", "ablauf", "passt"]}
      dunkel="passt"
      farbig="nutzen"
      held={{ bild: "/b27/buehne.jpg", alt: "Emilian Leber auf der Bühne vor Publikum" }}
      bild={{ src: moderator, alt: "Emilian Leber mit Mikrofon auf der Bühne", lage: "center 20%" }}
      breit={{ src: buehne, alt: "Emilian Leber mit einem Gast auf der Bühne", lage: "center 25%" }}
      zweit={["/buehnenshow", "Bühnenshow"]}
      anlass="Firmenfeier"
    />
  );
}
