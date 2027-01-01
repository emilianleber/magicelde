// Persoenliche Seite je Kontakt (/fuer/<adresse>). Wird auf dem Server gebaut, weil das Repo oeffentlich ist:
// Hier steht nur das Geruest, Name und eigener Satz kommen aus der Datenbank.
type Daten = Record<string, unknown>;
type Karte = { t: string; text: string; bild: string; lage?: string };
type Inhalt = {
  farbe: string;
  zeile: string;
  held: string;
  heldLage?: string;
  brief: string[];
  kartenTitel: string;
  karten: Karte[];
  sie: string[];
  ich: string[];
  gross: string[];
  grossText: string[];
  film: { datei: string; bild: string; titel: string };
  schluss: string;
  schlussText: string;
};

export const BROSCHUERE = "/fuer/Emilian-Leber-Leistungen-2027.pdf";
const esc = (s: unknown) => String(s ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const s = (d: Daten, k: string) => (typeof d[k] === "string" ? (d[k] as string).trim() : "");

export const perDu = (d: Daten) => s(d, "kenne") === "du" || (s(d, "ton") === "du" && s(d, "kenne") !== "sie");

function anrede(d: Daten, du: boolean) {
  const person = s(d, "person").replace(/\s*,\s*/g, ", ").replace(/, ([^,]+)$/, " und $1");
  if (!du) return person ? `Grüß Gott ${person},` : "Grüß Gott,";
  const erste = (s(d, "vorname") || person.split(/\s*[,&]\s*/)[0].replace(/^(Dr\.|Prof\.)\s*/g, "")).trim();
  if (!erste || /^Familie|\b\w\./.test(erste)) return "Hallo zusammen,";
  const zwei = erste.match(/^(\S+) und (\S+)/);
  return zwei ? "Hallo zusammen," : `Hallo ${s(d, "vorname") || erste.split(" ")[0]},`;
}

const DINNERFILM = { datei: "/videos/magic-dinner-showreel-16x9.mp4", bild: "/videos/magic-dinner-showreel-16x9.jpg", titel: "So sieht ein Magic Dinner aus" };
const IMAGEFILM = { datei: "/videos/imagefilm-2027.mp4", bild: "/b27/imagefilm-poster.jpg", titel: "Dreißig Sekunden Emilian" };

function restaurant(d: Daten, du: boolean): Inhalt {
  const w = (a: string, b: string) => (du ? b : a);
  const zweiter = s(d, "vorlage") === "restaurant-zauber";
  return {
    farbe: "#0e6b4a",
    zeile: zweiter ? "Ein zusätzlicher Abend mit Menü und Zauberei" : "Ein Abend mit Menü und Zauberei",
    held: "/b27/raum.jpg",
    heldLage: "50% 30%",
    brief: [
      "Im Wald & Wiese in Sinzing mache ich seit drei Jahren das Magic Dinner. Die Küche serviert ein Menü, und zwischen den Gängen zaubere ich an den Tischen.",
      zweiter
        ? w("Ich will niemandem einen Abend wegnehmen. Aber falls Sie einmal einen zusätzlichen Termin machen möchten, könnte er so aussehen.", "Ich will niemandem einen Abend wegnehmen. Aber falls ihr einmal einen zusätzlichen Termin machen wollt, könnte er so aussehen.")
        : w("Bisher war jeder Abend ausverkauft. 2027 kommt das Magic Dinner in weitere Häuser, und so stelle ich es mir bei Ihnen vor.", "Bisher war jeder Abend ausverkauft. 2027 kommt das Magic Dinner in weitere Häuser, und so stelle ich es mir bei euch vor."),
    ],
    kartenTitel: "Der Abend",
    karten: [
      { t: "Ankommen", text: "Die Gäste setzen sich, die ersten Getränke kommen. Am ersten Tisch verschwindet schon etwas.", bild: "/b27/tisch.jpg", lage: "50% 50%" },
      { t: "Vorspeise", text: w("Ihre Küche legt vor. Danach zaubere ich für den ganzen Raum, damit alle in denselben Abend finden.", "Eure Küche legt vor. Danach zaubere ich für den ganzen Raum, damit alle in denselben Abend finden."), bild: "/b27/dinnerraum.jpg", lage: "60% 30%" },
      { t: "Hauptgang", text: "Während in der Küche angerichtet wird, bin ich an den Tischen. Das Warten fällt niemandem auf.", bild: "/b27/ballon.jpg", lage: "50% 20%" },
      { t: "Dessert", text: "Zum Schluss gibt es noch etwas für alle. Danach bleiben die meisten sitzen und reden darüber.", bild: "/b27/dinner.jpg", lage: "50% 20%" },
    ],
    sie: ["Menü und Service", "Der Raum", "Alle Getränke"],
    ich: ["Das ganze Programm", "Karten und Gästeliste", "Plakat und Werbung"],
    gross: ["Im 3. Jahr.", "300 Plätze.", "Alle voll."],
    grossText: [
      "Gebucht haben mich unter anderem Sixt, STRABAG, Sparkasse, XXXLutz, Schneider Weisse und die Stadt Regensburg. Dazu kommen zwei TV-Finals, der Kreativpreis 2024 und 5,0 Sterne bei Google.",
      w("Eine Gage zahlen Sie nicht. Sie bekommen einen festen Betrag pro Gast, den wir zusammen festlegen. Die Getränke rechnen Sie selbst ab.", "Eine Gage zahlt ihr nicht. Ihr bekommt einen festen Betrag pro Gast, den wir zusammen festlegen. Die Getränke rechnet ihr selbst ab."),
      "Im Wald & Wiese kostet die Karte 89,90 € mit Menü und Programm. Gut passt der Abend für 20 bis 50 Gäste.",
    ],
    film: DINNERFILM,
    schluss: "Ein Abend zur Probe.",
    schlussText: w("Danach entscheiden wir beide, ob es weitergeht. Am liebsten komme ich vorher einmal vorbei. Wann ist es bei Ihnen ruhig?", "Danach entscheiden wir zusammen, ob es weitergeht. Am liebsten komme ich vorher auf einen Kaffee vorbei."),
  };
}

function empfehler(d: Daten, du: boolean): Inhalt {
  const w = (a: string, b: string) => (du ? b : a);
  const v = s(d, "vorlage");
  const planer = v === "planer", kollegen = v === "kollegen" || v === "dank", agentur = v === "agentur";
  const wem = planer ? "Paare" : agentur ? "Kunden" : "Gäste";
  return {
    farbe: planer ? "#d63a5a" : "#2438ff",
    zeile: kollegen ? "Zwei, die auf denselben Feiern sind" : `Zauberei für ${w("Ihre", "eure")} ${wem}`,
    held: planer ? "/b27/dinner.jpg" : kollegen ? "/b27/raum.jpg" : "/b27/dinnerraum.jpg",
    heldLage: planer ? "60% 25%" : "50% 25%",
    brief: [
      "Ich bin Emilian Leber, Zauberer aus Regensburg. Auf Hochzeiten und Firmenfeiern gehe ich von Gruppe zu Gruppe und zaubere den Gästen direkt in die Hände.",
      kollegen
        ? w("Ich empfehle gern Leute weiter, die ich kenne. Damit Sie mich einordnen können, steht hier kurz, was ich mache.", "Ich empfehle gern Leute weiter, die ich kenne. Damit ihr mich einordnen könnt, steht hier kurz, was ich mache.")
        : w("Falls einmal jemand nach Programm fragt, sollen Sie wissen, wen Sie da empfehlen.", "Falls einmal jemand nach Programm fragt, sollt ihr wissen, wen ihr da empfehlt."),
    ],
    kartenTitel: "Wann ich zaubere",
    karten: [
      { t: "Empfang", text: planer ? "Das Brautpaar ist beim Fotografieren, die Gäste kennen sich noch nicht. In dieser Stunde bin ich am liebsten da." : "Alle haben ein Glas in der Hand und kennen sich noch nicht. Nach zwei Kunststücken reden sie miteinander.", bild: "/b27/stehtisch.jpg", lage: "50% 50%" },
      { t: "Essen", text: "Zwischen den Gängen gehe ich von Tisch zu Tisch. Mit Küche und Service spreche ich mich vorher ab.", bild: "/b27/ballon.jpg", lage: "50% 20%" },
      { t: "Show", text: "15, 30 oder 45 Minuten für den ganzen Raum. Ein Mikrofon und ein paar Meter Platz genügen.", bild: "/b27/firma.jpg", lage: "60% 20%" },
    ],
    sie: kollegen ? [w("Ihr Teil des Abends", "Euer Teil des Abends"), "Ein guter Draht", "Ein Tipp, wenn es passt"] : agentur ? ["Datum, Ort und Anlass", w("Der Draht zu Ihrem Kunden", "Der Draht zu eurem Kunden"), "Sonst nichts"] : ["Ein Tipp, wenn jemand fragt", "Sonst nichts"],
    ich: kollegen ? ["Die Stunden dazwischen", "Kein Aufbau, kein Strom", w("Ein Tipp für Sie zurück", "Ein Tipp für euch zurück")] : ["Absprache mit den Gastgebern", "Ablauf, Raum und Technik", "Eine faire Beteiligung am Auftrag"],
    gross: ["5,0 bei Google.", "2× TV-Finalist.", "Kreativpreis 2024."],
    grossText: ["Gebucht haben mich unter anderem die Sparkasse, STRABAG, Sixt, XXXLutz, die Stadt Regensburg und die Versicherungskammer Bayern.", "Ich komme aus Regensburg und bin in ganz Deutschland unterwegs."],
    film: IMAGEFILM,
    schluss: "Erst anschauen.",
    schlussText: w("Empfehlen sollten Sie nur jemanden, den Sie erlebt haben. Zehn Minuten genügen, und ich bringe ein Kartenspiel mit.", "Empfehlen solltet ihr nur jemanden, den ihr erlebt habt. Zehn Minuten genügen, und ich bringe ein Kartenspiel mit."),
  };
}

function anlass(d: Daten, du: boolean): Inhalt {
  const w = (a: string, b: string) => (du ? b : a);
  const v = s(d, "vorlage"), bau = v === "richtfest", jub = v.startsWith("jubilaeum");
  return {
    farbe: bau ? "#ff5a1f" : "#2438ff",
    zeile: bau ? "Zauberei zum Richtfest" : jub ? (s(d, "jahre") ? `${s(d, "jahre")} Jahre, ein Fest` : "Zauberei zum Jubiläum") : "Zauberei zur Eröffnung",
    held: "/b27/dinnerraum.jpg",
    heldLage: "60% 30%",
    brief: [
      "Ich bin Emilian Leber, Zauberer aus Regensburg.",
      bau
        ? "Auf so einem Fest stehen Handwerker, Bauherren und Nachbarn nebeneinander. Ich sorge dafür, dass sie ins Gespräch kommen. So könnte das aussehen."
        : w("Falls Sie für den Tag noch etwas suchen, könnte es so aussehen.", "Falls ihr für den Tag noch etwas sucht, könnte es so aussehen."),
    ],
    kartenTitel: "Der Tag",
    karten: [
      { t: "Empfang", text: "Die ersten Gäste kommen. Ich gehe von Gruppe zu Gruppe und zaubere direkt in ihren Händen.", bild: "/b27/empfang.jpg", lage: "60% 30%" },
      { t: "Festakt", text: w("Ein kurzer Moment, der mit Ihrer Geschichte zu tun hat, zum Beispiel nach den Grußworten.", "Ein kurzer Moment, der mit eurer Geschichte zu tun hat, zum Beispiel nach den Grußworten."), bild: "/b27/firma.jpg", lage: "60% 20%" },
      { t: "Show", text: "Auf Wunsch gibt es ein Programm für alle, 15, 30 oder 45 Minuten.", bild: "/b27/buehne.jpg", lage: "55% 20%" },
    ],
    sie: ["Datum und Ort", "Ungefähre Gästezahl", w("Eine Geschichte aus Ihrem Haus", "Eine Geschichte von euch")],
    ich: ["Ablauf und Absprachen", bau ? "Alles ohne Strom und Bühne" : "Raum und Technik", "Ein festes Angebot vorab"],
    gross: ["50 Jahre.", "200 Gäste.", "2 Eingänge."],
    grossText: ["Zum 50. Jubiläum der Tourist-Information Deggendorf stand ich an beiden Eingängen. Beim Mitarbeiterfest der Versicherungskammer Bayern waren es 200 Gäste.", "Bei Steinhofer Ingenieure kam die Geschichte der Firma in der Show vor. Gebucht haben mich außerdem Sixt, STRABAG, Sparkasse, XXXLutz und die Stadt Regensburg."],
    film: IMAGEFILM,
    schluss: "Kurz telefonieren.",
    schlussText: w("Steht das Programm schon, wünsche ich Ihnen einfach ein schönes Fest. Wenn nicht, erzählen Sie mir, was Sie vorhaben.", "Steht das Programm schon, wünsche ich euch einfach ein schönes Fest. Wenn nicht, erzählt mir, was ihr vorhabt."),
  };
}

function kunde(d: Daten, du: boolean): Inhalt {
  const w = (a: string, b: string) => (du ? b : a);
  return {
    ...anlass(d, du),
    farbe: "#2438ff",
    zeile: w("Zauberei für Ihre Gäste", "Zauberei für eure Gäste"),
    brief: [
      "Ich bin Emilian Leber, Zauberer aus Regensburg.",
      w("Falls Sie wieder einen Abend mit Gästen planen, könnte mein Teil davon so aussehen.", "Falls ihr wieder einen Abend mit Gästen plant, könnte mein Teil davon so aussehen."),
    ],
    kartenTitel: "Der Abend",
    grossText: ["Zum 50. Jubiläum der Tourist-Information Deggendorf stand ich an beiden Eingängen. Beim Mitarbeiterfest der Versicherungskammer Bayern waren es 200 Gäste.", "Gebucht haben mich außerdem die Sparkasse, STRABAG, Sixt und die Stadt Regensburg."],
    schluss: "Erst kennenlernen.",
    schlussText: w("Ich komme gern auf zehn Minuten vorbei und zeige Ihnen etwas. Danach wissen Sie, ob es zu Ihren Gästen passt.", "Ich komme gern auf zehn Minuten vorbei und zeige euch etwas. Danach wisst ihr, ob es zu euren Gästen passt."),
  };
}

/** Name in hoechstens drei moeglichst gleich lange Zeilen teilen, damit er das Plakat fuellt. */
function zeilen(name: string): string[] {
  const w = name.split(/\s+/);
  const n = name.length <= 13 ? 1 : name.length <= 30 ? 2 : 3;
  let beste = [name], wert = Infinity;
  const suche = (rest: string[], bisher: string[]) => {
    if (bisher.length === n - 1 || rest.length <= 1) {
      const l = [...bisher, rest.join(" ")].filter(Boolean), m = Math.max(...l.map((x) => x.length));
      if (m < wert) { wert = m; beste = l; }
      return;
    }
    for (let i = 1; i < rest.length; i++) suche(rest.slice(i), [...bisher, rest.slice(0, i).join(" ")]);
    suche([], [...bisher, rest.join(" ")]);
  };
  suche(w, []);
  return beste;
}

const kopf = (titel: string) => `<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow,noarchive"><meta name="referrer" content="no-referrer"><title>${esc(titel)}</title><link rel="icon" href="/favicon.ico"><link rel="preload" href="/fuer/archivo.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/fuer/seite.css"></head>`;
const fuss = `<footer><p class="x">Emilian<br>Leber</p><nav><a href="/">magicel.de</a><a href="/impressum">Impressum</a><a href="/datenschutz">Datenschutz</a></nav></footer>`;

export const fehltHtml = () => `${kopf("Seite nicht gefunden")}<body class="fehlt"><main><h1 class="x">Ver&shy;schwunden.</h1><p>Diese Seite gibt es nicht mehr. Auf magicel.de geht es weiter.</p><a class="kn gelb" href="/">Zu magicel.de</a></main></body></html>`;

export function seiteHtml(d: Daten): string {
  const du = perDu(d), liste = s(d, "liste"), name = s(d, "kurz") || s(d, "name");
  const i = liste === "anlass" ? anlass(d, du) : liste === "empfehler" ? empfehler(d, du) : liste === "kunde" ? kunde(d, du) : restaurant(d, du);
  const satz = du ? s(d, "satz_du") : s(d, "satz");
  const z = zeilen(name), lang = Math.max(...z.map((x) => x.length));
  const gruss = encodeURIComponent(`Hallo Emilian, es geht um ${name}. `);
  const li = (l: string[]) => l.map((x) => `<li>${esc(x)}</li>`).join("");
  return `${kopf(`${name} und Emilian Leber`)}
<body style="--f:${i.farbe}">
<header class="held"><div class="bild vorhang"><img src="${i.held}" alt="Emilian Leber zaubert vor Gästen" fetchpriority="high" style="object-position:${i.heldLage || "50% 30%"}"></div>
<div class="plakat"><p class="zeile">${esc(i.zeile)}</p><h1 class="x" style="--n:${lang};--z:${z.length}">${z.map((x) => `<span><b>${esc(x)}</b></span>`).join(" ")}</h1></div></header>
<main>
<section class="brief"><p class="anrede">${esc(anrede(d, du))}</p>${satz ? `<p class="satz">${esc(satz)}</p>` : ""}<div class="text">${i.brief.map((p) => `<p>${esc(p)}</p>`).join("")}</div></section>
<section class="stapel" aria-label="${esc(i.kartenTitel)}"><h2 class="x">${esc(i.kartenTitel)}</h2>${i.karten.map((k, n) => `<article class="karte k${n + 1}"><div><h3 class="x">${esc(k.t)}.</h3><p>${esc(k.text)}</p></div><img src="${k.bild}" alt="" loading="lazy" style="object-position:${k.lage || "50% 30%"}"></article>`).join("")}</section>
<section class="teilen"><div><h2 class="x">${du ? "Ihr" : "Sie"}</h2><ul>${li(i.sie)}</ul></div><div><h2 class="x">Ich</h2><ul>${li(i.ich)}</ul></div></section>
<section class="gross"><p class="x">${i.gross.map((g) => `<span><b>${esc(g)}</b></span>`).join(" ")}</p><div class="text">${i.grossText.map((p) => `<p>${esc(p)}</p>`).join("")}</div></section>
<section class="film"><video src="${i.film.datei}" poster="${i.film.bild}" preload="none" playsinline controlslist="nodownload" aria-label="${esc(i.film.titel)}"></video><button type="button" aria-label="Film abspielen"><i></i></button><p class="x">${esc(i.film.titel)}</p></section>
<section class="schluss"><h2 class="x">${esc(i.schluss)}</h2><p>${esc(i.schlussText)}</p>
<div class="tun"><a class="kn gelb" href="tel:+4915563744696">Anrufen</a><a class="kn hell" href="https://wa.me/4915563744696?text=${gruss}" rel="noreferrer">WhatsApp</a><a class="kn hell" href="mailto:el@magicel.de?subject=${encodeURIComponent(name)}">Mail schreiben</a></div>
<p class="heft"><a href="${BROSCHUERE}" target="_blank">Leistungen als PDF ansehen</a></p><p class="sign">Emilian Leber<br>+49 155 63744696<br>el@magicel.de</p></section>
</main>${fuss}<script src="/fuer/seite.js" defer></script></body></html>`;
}
