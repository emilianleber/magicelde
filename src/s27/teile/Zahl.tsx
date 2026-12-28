import { useEffect, useRef, useState } from "react";

interface Props {
  wert: number;
  /** Nachkommastellen, z. B. 1 für "5,0". */
  nach?: number;
  /** Zeichen hinter der Zahl, z. B. "×". */
  hinten?: string;
}

const fmt = (n: number, nach: number) => n.toLocaleString("de-DE", { minimumFractionDigits: nach, maximumFractionDigits: nach });

/** Zahl, die einmal hochzählt, sobald sie ins Bild kommt. Ohne JavaScript oder bei reduzierter Bewegung steht sofort der Endwert. */
export default function Zahl({ wert, nach = 0, hinten = "" }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const [text, setText] = useState(fmt(wert, nach));

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Schon sichtbar beim Laden: nicht mehr zurücksetzen, das würde springen.
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    setText(fmt(0, nach));
    let bild = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const dauer = 1100;
        const schritt = (jetzt: number) => {
          const t = Math.min(1, (jetzt - start) / dauer);
          const sanft = 1 - Math.pow(1 - t, 4);
          setText(fmt(wert * sanft, nach));
          if (t < 1) bild = requestAnimationFrame(schritt);
        };
        bild = requestAnimationFrame(schritt);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (bild) cancelAnimationFrame(bild);
      setText(fmt(wert, nach));
    };
  }, [wert, nach]);

  return (
    <span ref={ref} aria-label={fmt(wert, nach) + hinten} style={{ fontVariantNumeric: "tabular-nums" }}>
      <span aria-hidden="true">
        {text}
        {hinten}
      </span>
    </span>
  );
}
