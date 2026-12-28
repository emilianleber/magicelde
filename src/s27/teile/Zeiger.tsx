import { useEffect, useRef } from "react";

/**
 * Begleiter des Mauszeigers: ein gelber Punkt, der weich folgt, über Links zum Ring
 * wird und über Bildern und Videos ein Wort zeigt. Der echte Zeiger bleibt sichtbar.
 * Nur mit Maus und ohne reduzierte Bewegung.
 */
export default function Zeiger() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let zx = 0, zy = 0, x = 0, y = 0, bild = 0, da = false;
    const lauf = () => {
      x += (zx - x) * 0.2;
      y += (zy - y) * 0.2;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      bild = Math.abs(zx - x) + Math.abs(zy - y) > 0.2 ? requestAnimationFrame(lauf) : 0;
    };
    const bewegt = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      zx = e.clientX;
      zy = e.clientY;
      if (!da) {
        da = true;
        x = zx;
        y = zy;
        el.dataset.da = "1";
      }
      const z = e.target instanceof Element ? e.target : null;
      const video = z?.closest(".tv, video");
      const karte = z?.closest("a.mz, a .zv, a.ph");
      const link = z?.closest("a, button, summary, input, select, textarea, label");
      el.dataset.art = video ? "wort" : karte ? "wort" : link ? "ring" : "";
      (el.firstElementChild as HTMLElement).dataset.w = video ? "Play" : karte ? "Ansehen" : "";
      if (!bild) bild = requestAnimationFrame(lauf);
    };
    const weg = () => {
      da = false;
      delete el.dataset.da;
    };
    window.addEventListener("pointermove", bewegt, { passive: true });
    document.documentElement.addEventListener("mouseleave", weg);
    return () => {
      window.removeEventListener("pointermove", bewegt);
      document.documentElement.removeEventListener("mouseleave", weg);
      if (bild) cancelAnimationFrame(bild);
    };
  }, []);

  return (
    <div ref={ref} className="zg" aria-hidden="true">
      <i />
    </div>
  );
}
