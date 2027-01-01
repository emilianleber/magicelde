import weddingImg from "@/assets/wedding-magic.jpg";
import dinnerHeroImg from "@/assets/hero-dinner.jpg";
import dinnerBookImg from "@/assets/magicdinner-book.jpg";
import dinnerBuehneImg from "@/assets/magicdinner-buehne.jpg";
import dinnerEmilianImg from "@/assets/emilian-magic-dinner.jpg";
import stageHeroImg from "@/assets/hero-stage.jpg";
import stageShowImg from "@/assets/stage-show.jpg";
import buehneZuschauerImg from "@/assets/buehne-zuschauer.jpg";
import buehneDpsgImg from "@/assets/buehne-dpsg.jpg";
import closeupHeroImg from "@/assets/hero-closeup.jpg";
import magicImg from "@/assets/hero-magic.jpg";
import firmenfeierImg from "@/assets/hero-firmenfeier-stock.jpg";
import audienceImg from "@/assets/audience-reactions.jpg";
import staunenImg from "@/assets/staunen.jpg";
import haendeImg from "@/assets/haende-interaktion.jpg";
import emotionenImg from "@/assets/emotionen.jpg";
import portraitKartenImg from "@/assets/portrait-karten.jpg";
import portraitBuchImg from "@/assets/emilian-portrait-buch.jpg";
import portraitImg from "@/assets/magician-portrait.jpg";
import schneiderImg from "@/assets/schneider-weisse-closeup.jpg";
import hochzeitStockImg from "@/assets/hero-hochzeit-stock.jpg";

/** Titelbilder der Magazin-Artikel, Schlüssel wie in blogPosts.ts (`cover`). */
const BILDER: Record<string, string> = {
  "wedding-magic": weddingImg,
  dinner: dinnerHeroImg,
  "dinner-book": dinnerBookImg,
  "dinner-buehne": dinnerBuehneImg,
  "dinner-emilian": dinnerEmilianImg,
  stage: stageHeroImg,
  "stage-show": stageShowImg,
  "buehne-zuschauer": buehneZuschauerImg,
  "buehne-dpsg": buehneDpsgImg,
  closeup: closeupHeroImg,
  magic: magicImg,
  firmenfeier: firmenfeierImg,
  haende: haendeImg,
  audience: audienceImg,
  staunen: staunenImg,
  emotionen: emotionenImg,
  "portrait-karten": portraitKartenImg,
  "portrait-buch": portraitBuchImg,
  portrait: portraitImg,
  schneider: schneiderImg,
  "hochzeit-stock": hochzeitStockImg,
  dinnerraum: "/b27/dinnerraum.jpg",
  empfang: "/b27/empfang.jpg",
  ballon: "/b27/ballon.jpg",
  feier: "/b27/feier.jpg",
  hocker: "/b27/hocker.jpg",
  hochzeit: "/b27/hochzeit.jpg",
  tisch: "/b27/tisch.jpg",
  runde: "/b27/runde.jpg",
  lachen: "/b27/lachen.jpg",
  zettel: "/b27/zettel.jpg",
};

export const titelbild = (schluessel: string) => BILDER[schluessel] ?? magicImg;

export const datum = (iso: string) =>
  new Date(iso).toLocaleDateString("de-DE", { day: "numeric", month: "long", year: "numeric" });

/** Sprungmarke aus einer Überschrift. */
export const marke = (text: string) =>
  text
    .toLowerCase()
    .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
