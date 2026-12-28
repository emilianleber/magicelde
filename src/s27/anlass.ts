/** Kleiner Kanal zwischen Knöpfen auf der Seite und dem Anfrageformular. */
const NAME = "s27-anlass";

export type AnlassWahl = { anlass?: string; notiz?: string };

export function waehleAnlass(anlass: string, notiz?: string) {
  window.dispatchEvent(new CustomEvent<AnlassWahl>(NAME, { detail: { anlass, notiz } }));
}

export function hoereAnlass(fn: (w: AnlassWahl) => void) {
  const h = (e: Event) => fn((e as CustomEvent<AnlassWahl>).detail);
  window.addEventListener(NAME, h);
  return () => window.removeEventListener(NAME, h);
}
