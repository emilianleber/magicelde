/**
 * Ersatz für scrollgesteuerte CSS-Animationen (animation-timeline) in Browsern,
 * die sie nicht können (Firefox, ältere Safari-/iOS-Versionen).
 *
 * Dieselben Keyframes wie in site.css laufen hier als pausierte Web-Animationen,
 * deren Fortschritt beim Scrollen gesetzt wird. Positionen werden aus dem Layout
 * gelesen (offsetTop), damit die eigene Verschiebung die Messung nicht verfälscht.
 */

type Bereich = (h: number, vh: number) => [number, number];
interface Regel {
  sel: string;
  frames: Keyframe[] | ((el: HTMLElement) => Keyframe[]);
  /** "seite": Fortschritt aus der Scrollposition der Seite, sonst aus der Lage des Elements. */
  seite?: (vh: number) => number;
  bereich?: Bereich;
  nicht?: string;
}

// Strecke d = wie weit die Oberkante des Elements über die Unterkante des Fensters gestiegen ist.
const eintritt = (a: number, b: number): Bereich => (h, vh) => [a * Math.min(h, vh), b * Math.min(h, vh)];
const eintrittBisDecke = (a: number, b: number): Bereich => (h, vh) => [a * Math.min(h, vh), b * (h + vh)];
const ganz: Bereich = (h, vh) => [0, h + vh];

const REGELN: Regel[] = [
  { sel: ".hp", seite: (vh) => 0.9 * vh, frames: [{ scale: "1", opacity: 1 }, { scale: "0.9", opacity: 0.55 }] },
  { sel: ".kw", seite: () => 900, frames: [{ transform: "translate(0, 0)" }, { transform: "translate(var(--sx), var(--sy))" }] },
  { sel: ".rv", nicht: "h2.x", bereich: eintritt(0, 0.5), frames: [{ opacity: 0, transform: "translateY(50px)" }, { opacity: 1, transform: "translateY(0)" }] },
  {
    sel: "h2.x.rv",
    bereich: eintritt(0.1, 0.9),
    frames: [
      { clipPath: "inset(0 0 100% 0)", translate: "0 0.35em" },
      { clipPath: "inset(-10% 0 -10% 0)", translate: "0 0" },
    ],
  },
  {
    sel: "main :is(h2, h3, blockquote, details, figure, ul, ol, table)",
    nicht: ".rv, .rv *, .hp *, li *, details *, figure *, dialog *, form *, .nv, .nv *, :has(.rv)",
    bereich: eintritt(0, 0.45),
    frames: [{ opacity: 0, transform: "translateY(50px)" }, { opacity: 1, transform: "translateY(0)" }],
  },
  { sel: ".zv img", bereich: ganz, frames: [{ translate: "0 -5%" }, { translate: "0 5%" }] },
  { sel: ".zv img", bereich: eintrittBisDecke(0, 0.6), frames: [{ transform: "scale(1.18)" }, { transform: "scale(1)" }] },
  {
    sel: ".vr",
    bereich: eintrittBisDecke(0, 0.42),
    frames: (el) => [
      { transform: "scale(0.38)", borderRadius: "48px" },
      { transform: "scale(1)", borderRadius: getComputedStyle(el).borderRadius || "0px" },
    ],
  },
  { sel: ".sb", bereich: ganz, frames: [{ transform: "translateX(var(--von))" }, { transform: "translateX(var(--bis))" }] },
  { sel: ".fw", bereich: eintritt(0, 1), frames: [{ translate: "0 60%" }, { translate: "0 0" }] },
  { sel: ".t1 .tbi", bereich: ganz, frames: [{ translate: "-2% 0" }, { translate: "-38% 0" }] },
  { sel: ".t2 .tbi", bereich: ganz, frames: [{ translate: "-40% 0" }, { translate: "-4% 0" }] },
];

interface Lauf {
  el: HTMLElement;
  anim: Animation;
  regel: Regel;
  oben: number;
  hoehe: number;
}

const DAUER = 1000;

function lageOben(el: HTMLElement): number {
  let y = 0;
  let n: HTMLElement | null = el;
  while (n) {
    y += n.offsetTop;
    n = n.offsetParent as HTMLElement | null;
  }
  return y;
}

export function kannScrollAnimation(): boolean {
  // ?scrollersatz erzwingt den Ersatz zum Testen in Browsern, die es eigentlich können.
  if (typeof location !== "undefined" && location.search.includes("scrollersatz")) return false;
  return typeof CSS !== "undefined" && !!CSS.supports?.("animation-timeline: view()");
}

/** Startet den Ersatz unterhalb von `wurzel`. Gibt eine Funktion zum Aufräumen zurück. */
export function starteScrollErsatz(wurzel: HTMLElement): () => void {
  const laeufe = new Map<HTMLElement, Lauf[]>();
  let bild = 0;

  const messe = () => {
    for (const liste of laeufe.values())
      for (const l of liste) {
        l.oben = lageOben(l.el);
        l.hoehe = l.el.offsetHeight;
      }
  };

  const setze = () => {
    bild = 0;
    const y = window.scrollY;
    const vh = window.innerHeight;
    for (const liste of laeufe.values())
      for (const l of liste) {
        let p: number;
        if (l.regel.seite) p = y / l.regel.seite(vh);
        else {
          const [a, b] = (l.regel.bereich ?? ganz)(l.hoehe, vh);
          p = (y + vh - l.oben - a) / Math.max(1, b - a);
        }
        l.anim.currentTime = Math.min(1, Math.max(0, p)) * DAUER;
      }
  };
  const plane = () => {
    if (!bild) bild = requestAnimationFrame(setze);
  };

  const erfasse = () => {
    let neu = false;
    for (const regel of REGELN)
      wurzel.querySelectorAll<HTMLElement>(regel.sel).forEach((el) => {
        if (regel.nicht && el.matches(regel.nicht)) return;
        const liste = laeufe.get(el) ?? [];
        if (liste.some((l) => l.regel === regel)) return;
        const frames = typeof regel.frames === "function" ? regel.frames(el) : regel.frames;
        const anim = el.animate(frames, { duration: DAUER, fill: "both", easing: "linear" });
        anim.pause();
        liste.push({ el, anim, regel, oben: 0, hoehe: 0 });
        laeufe.set(el, liste);
        neu = true;
      });
    if (neu) {
      messe();
      plane();
    }
  };

  const neuMessen = () => {
    messe();
    plane();
  };

  erfasse();
  window.addEventListener("scroll", plane, { passive: true });
  window.addEventListener("resize", neuMessen);
  const mo = new MutationObserver(erfasse);
  mo.observe(wurzel, { childList: true, subtree: true });
  // Bilder und nachgeladene Abschnitte verschieben das Layout: Höhe der Seite beobachten.
  const ro = "ResizeObserver" in window ? new ResizeObserver(neuMessen) : null;
  ro?.observe(wurzel);

  return () => {
    window.removeEventListener("scroll", plane);
    window.removeEventListener("resize", neuMessen);
    mo.disconnect();
    ro?.disconnect();
    if (bild) cancelAnimationFrame(bild);
    for (const liste of laeufe.values()) for (const l of liste) l.anim.cancel();
    laeufe.clear();
  };
}
