import { useState } from "react";
import Seite from "@/s27/Seite";
import Held from "@/s27/Held";
import { st } from "@/s27/st";
import { TVA_VIDEO_ID } from "@/lib/videos";
import portraitBuch from "@/assets/emilian-portrait-buch.jpg";
import portraitKarten from "@/assets/portrait-karten.jpg";
import closeGast from "@/assets/hero-start.jpg";
import portraitCards from "@/assets/emilian-portrait-cards.jpg";
import magicDinner from "@/assets/emilian-magic-dinner.jpg";
import buehneZuschauer from "@/assets/buehne-zuschauer.jpg";
import staunen from "@/assets/staunen.jpg";
import closeupTisch from "@/assets/closeup.jpg";
import greatestTalent from "@/assets/greatest-talent-presse.jpg";
import talentsTeam from "@/assets/talents-of-magic-team.jpg";

/* Inhalte aus der bisherigen Presseseite übernommen. */
const BERICHTE: { wann: string; wo: string; titel: string; text: string; url?: string }[] = [
  { wann: "7. Dezember 2026", wo: "Mittelbayerische", titel: "Ein Zauberer gegen das Bürochaos: Regensburger (18) will Künstlern die Arbeit erleichtern", text: "Die Mittelbayerische stellt Emilian Leber im Ressort Regionale Wirtschaft vor: als Zauberer auf der Bühne und als Gründer von Bookartist, einer Software, die Künstlerinnen und Künstlern Büroarbeit abnimmt.", url: "https://www.mittelbayerische.de/nachrichten/regionale-wirtschaft/ein-zauberer-gegen-das-buerochaos-regensburger-will-kuenstlern-die-arbeit-erleichtern-22578854" },
  { wann: "2025", wo: "TVA Fernsehen", titel: "Interview im Studio, mit 16 Jahren", text: "Aufzeichnung im Studio mit einem Kartenkunststück für den Moderator und Mentalmagie mit dem Publikum.", url: `https://www.youtube.com/watch?v=${TVA_VIDEO_ID}` },
  { wann: "idowa", wo: "idowa Regensburg", titel: "Aus Kindertraum wird Bühnenzauber", text: "Porträt über den Weg vom ersten Kunststück im Kinderzimmer bis zur Bühnenshow, mit Interview und Bühnenfotos.", url: "https://www.idowa.de/regionen/woerth-und-regensburg/regensburg/aus-kindertraum-wird-buehnenzauber-der-17-jaehrige-magier-emilian-leber-art-349796" },
];

const STATIONEN = [
  { jahr: "2025", name: "TVA Fernsehen", text: "Interview im bayerischen Regionalfernsehen." },
  { jahr: "2024", name: "Talents of Magic", text: "Finalist und Kreativpreis der Fachjury für eine eigene Nummer aus Mentalmagie und Comedy." },
  { jahr: "2024", name: "Deutsche Jugendmeisterschaft", text: "Unter den besten 30 beim Magischen Zirkel von Deutschland, Sparte Mentalmagie." },
  { jahr: "2023", name: "Greatest Talent", text: "Aus über 400 Bewerbungen ins Fernsehfinale, Auftritt vor Studiopublikum." },
];

const FOTOS = [
  { src: portraitBuch, alt: "Emilian Leber, Portrait im Studio mit Buch" },
  { src: portraitKarten, alt: "Emilian Leber, Portrait mit Karten" },
  { src: closeGast, alt: "Emilian Leber zaubert für Gäste aus nächster Nähe" },
  { src: portraitCards, alt: "Emilian Leber mit Spielkarten" },
  { src: magicDinner, alt: "Emilian Leber beim Magic Dinner" },
  { src: buehneZuschauer, alt: "Emilian Leber mit einem Zuschauer auf der Bühne" },
  { src: staunen, alt: "Staunende Gäste im Publikum" },
  { src: closeupTisch, alt: "Close-up am Tisch" },
  { src: greatestTalent, alt: "Emilian Leber im Fernsehstudio bei Greatest Talent" },
  { src: talentsTeam, alt: "Emilian Leber bei Talents of Magic 2024" },
];

const BIOS = [
  { laenge: "Kurz", wofuer: "Programmheft, Anmoderation", text: "Emilian Leber ist Zauberkünstler und Comedy-Magier aus Regensburg. Mit über 200 Auftritten seit 2016, einem Fernsehinterview bei TVA, dem Finale bei Greatest Talent und dem Kreativpreis bei Talents of Magic 2024 zählt er zu den profiliertesten jungen Zauberern in Deutschland." },
  { laenge: "Mittel", wofuer: "Vorbericht, Ankündigung", text: "Emilian Leber (geboren 2008) ist Zauberkünstler, Mentalmagier und Comedy-Entertainer aus Regensburg. Seit 2016 stand er über 200 Mal vor Publikum, vom Magic Dinner über Galaabende bis zu Firmenveranstaltungen mit 200 Gästen. 2023 war er Finalist bei Greatest Talent, 2024 Finalist und Kreativpreisträger bei Talents of Magic und unter den besten 30 der Deutschen Jugendmeisterschaft. 2025 folgte ein Interview im bayerischen Regionalfernsehen TVA. Sein Magic Dinner veranstaltet er im Restaurant Wald & Wiese in Sinzing bei Regensburg." },
  { laenge: "Lang", wofuer: "Porträt, Magazin", text: "Emilian Leber (geboren 2008) ist Zauberkünstler, Mentalmagier und Comedy-Entertainer aus Regensburg. Die ersten Kunststücke lernte er mit acht Jahren am Wohnzimmertisch, mit zwölf hatte er den ersten bezahlten Auftritt, 2023 die erste abendfüllende Show. Kurz darauf stand er im Finale von Greatest Talent, einem Fernsehwettbewerb mit über 400 Bewerbungen. 2024 folgte das Finale bei Talents of Magic, dazu der Kreativpreis für eine eigene Nummer aus Mentalmagie und Comedy. Im selben Jahr kam er bei der Deutschen Jugendmeisterschaft der Zauberkunst des Magischen Zirkels von Deutschland unter die besten 30. 2025 gab er mit 16 Jahren ein Interview im bayerischen Regionalfernsehen TVA. Seit 2016 hatte er über 200 Auftritte, von Hochzeiten und Magic-Dinner-Abenden im Restaurant Wald & Wiese in Sinzing bis zu Firmenveranstaltungen für Versicherungskammer Bayern, STRABAG, Sixt und Sparkasse. Er lebt in Regensburg und tritt in ganz Deutschland auf." },
];

const ANFRAGE_MAIL = "mailto:el@magicel.de?subject=Presseanfrage%20Emilian%20Leber";

export default function Presse() {
  const [bio, setBio] = useState(0);
  const [kopiert, setKopiert] = useState(false);

  const kopieren = async () => {
    try {
      await navigator.clipboard.writeText(BIOS[bio].text);
      setKopiert(true);
      window.setTimeout(() => setKopiert(false), 2000);
    } catch {
      /* Zwischenablage gesperrt: Text lässt sich weiter von Hand markieren */
    }
  };

  return (
    <Seite
      pfad="/presse"
      farbe="#2438ff"
      titel="Presse: Fotos, Berichte und Biografie | Emilian Leber"
      beschreibung="Pressematerial von Zauberer Emilian Leber aus Regensburg: Berichte, Fotos zum Herunterladen, Biografie in drei Längen und Pressekontakt."
    >
      <Held
        bild="/b27/runde.jpg"
        alt="Zwei Zuschauerinnen machen bei Emilian Leber mit, die Gäste schauen zu"
        titel="Presse und Material."
        text="Berichte, Fotos und Biografie für Redaktionen und Veranstalter. Alles frei verwendbar mit Bildnachweis."
        knopf="Zum Material"
        zweit={["/ueber-mich", "Über Emilian"]}
        stimmen="/referenzen"
      />

      <section id="berichte" style={st("padding: clamp(56px, 7vw, 110px) 0")}>
        <div className="w">
          <div className="kap rv">
            <span>01</span>
            <span>Berichte</span>
          </div>
          <h2 className="x rv" style={st("margin-top: clamp(28px, 4vw, 56px); font-size: clamp(3rem, 9.4vw, 9.4rem); color: var(--f)")}>In den Medien</h2>
          <ul style={st("list-style: none; margin: clamp(36px, 5vw, 72px) 0 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr)); gap: clamp(36px, 5vw, 72px)")}>
            {BERICHTE.map((b) => (
              <li key={b.titel} className="rv">
                <p className="e" style={st("color: var(--f)")}>{b.wo}</p>
                <h3 className="h" style={st("margin-top: 12px; font-size: 1.7rem")}>{b.titel}</h3>
                <p style={st("margin: 14px 0 0")}>{b.text}</p>
                {b.url && (
                  <a href={b.url} target="_blank" rel="noopener noreferrer" style={st("display: inline-flex; align-items: center; min-height: 48px; margin-top: 6px; font-weight: 700")}>
                    {b.url.includes("youtube") ? "Mitschnitt ansehen" : "Artikel lesen"}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="stationen" style={st("background: #111; color: #fff; padding: clamp(72px, 9vw, 130px) 0")}>
        <div className="w">
          <div className="kap rv">
            <span>02</span>
            <span>Auszeichnungen</span>
          </div>
          <ol style={st("list-style: none; margin: clamp(36px, 5vw, 72px) 0 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr)); gap: clamp(36px, 4vw, 56px)")}>
            {STATIONEN.map((s) => (
              <li key={s.name} className="rv">
                <p className="x" style={st("font-size: clamp(3rem, 5vw, 4.6rem); color: #ffd23f")}>{s.jahr}</p>
                <h3 className="h" style={st("margin-top: 10px; font-size: 1.5rem")}>{s.name}</h3>
                <p style={st("margin: 10px 0 0; opacity: .85")}>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="anfrage" style={st("padding: clamp(56px, 7vw, 110px) 0; scroll-margin-top: 64px")}>
        <div className="w">
          <div className="kap rv">
            <span>03</span>
            <span>Material</span>
          </div>
          <div style={st("display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 24px 48px; margin-top: clamp(28px, 4vw, 56px)")}>
            <h2 className="x rv" style={st("font-size: clamp(3rem, 8.4vw, 8.4rem); color: var(--f)")}>Fotos</h2>
            <div className="rv" style={st("display: flex; flex-wrap: wrap; gap: 12px")}>
              <a className="b" href="/portfolio/Emilian_Leber_Portfolio.pdf" download style={st("background: #111; color: #fff")}>Portfolio als PDF</a>
              <a className="b" href={ANFRAGE_MAIL} style={st("border: 2px solid #111")}>Druckdaten anfragen</a>
            </div>
          </div>
          <ul className="pfl" style={st("list-style: none; margin: clamp(32px, 4vw, 56px) 0 0; padding: 0; columns: 3 260px; column-gap: 14px")}>
            {FOTOS.map((f) => (
              <li key={f.src} className="rv" style={st("break-inside: avoid; margin: 0 0 14px")}>
                <a href={f.src} download aria-label={`${f.alt} herunterladen`} style={st("display: block")}>
                  <img src={f.src} alt={f.alt} loading="lazy" style={st("display: block; width: 100%; height: auto; border-radius: 14px")} />
                </a>
              </li>
            ))}
          </ul>
          <p className="m rv" style={st("margin: 18px 0 0; font-size: 15px")}>
            Ein Klick lädt das Foto in Web-Auflösung. Bildnachweis: MagicEL / Emilian Leber. Druckauflösung auf Anfrage.
          </p>
        </div>
      </section>

      <section id="bio" style={st("padding: 0 0 clamp(80px, 10vw, 150px)")}>
        <div className="w">
          <div className="kap rv">
            <span>04</span>
            <span>Biografie</span>
          </div>
          <div style={st("display: flex; flex-wrap: wrap; gap: clamp(24px, 5vw, 80px); margin-top: clamp(28px, 4vw, 56px)")}>
            <div className="rv" style={st("flex: 4 1 280px")}>
              <h2 className="h" style={st("font-size: clamp(2.1rem, 4.6vw, 3.9rem)")}>In drei Längen.</h2>
              <div role="group" aria-label="Länge" style={st("display: flex; flex-wrap: wrap; gap: 8px; margin-top: 24px")}>
                {BIOS.map((b, i) => (
                  <button key={b.laenge} type="button" aria-pressed={i === bio} onClick={() => setBio(i)} style={st(`min-height: 48px; padding: 0 20px; border-radius: 999px; border: 2px solid #111; font-weight: 700; font-size: 16px; cursor: pointer; background: ${i === bio ? "#111" : "transparent"}; color: ${i === bio ? "#fff" : "#111"}`)}>
                    {b.laenge}
                  </button>
                ))}
              </div>
              <p className="m" style={st("margin: 14px 0 0; font-size: 16px")}>Passend für: {BIOS[bio].wofuer}</p>
            </div>
            <div className="rv" style={st("flex: 7 1 420px; min-width: 0")}>
              <p style={st("margin: 0; font-size: 1.2rem; max-width: 34em")}>{BIOS[bio].text}</p>
              <button type="button" className="b" onClick={kopieren} style={st("margin-top: 24px; border: 0; background: var(--f); color: #fff; cursor: pointer")}>
                {kopiert ? "Kopiert" : "Text kopieren"}
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="pressekontakt" style={st("background: var(--f); color: #fff; padding: clamp(72px, 9vw, 130px) 0")}>
        <div className="w">
          <div className="kap rv">
            <span>05</span>
            <span>Pressekontakt</span>
          </div>
          <h2 className="x rv" style={st("margin-top: clamp(28px, 4vw, 56px); font-size: clamp(3.4rem, 12vw, 12rem); color: #ffd23f")}>Interview anfragen</h2>
          <div className="rv" style={st("display: flex; flex-wrap: wrap; gap: 20px clamp(32px, 6vw, 96px); align-items: center; margin-top: clamp(32px, 5vw, 64px)")}>
            <p style={st("margin: 0; flex: 1 1 320px; max-width: 28em; font-size: 1.2rem")}>
              Für Interviews, Drehs und Fotos meldet sich das Büro Emilian Leber innerhalb von 24 Stunden.
            </p>
            <div style={st("display: flex; flex-wrap: wrap; gap: 12px")}>
              <a className="b" href={ANFRAGE_MAIL} style={st("background: #ffd23f; color: #111")}>el@magicel.de</a>
              <a className="b" href="tel:+4915563744696" style={st("border: 2px solid #fff; color: #fff")}>+49 155 63744696</a>
            </div>
          </div>
        </div>
      </section>
    </Seite>
  );
}
