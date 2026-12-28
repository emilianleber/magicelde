/** VOLTAGE Shell — Lenis + Helmet(SEO) + Header + Footer. Jede /demo/* Seite nutzt das. */
import { useEffect, type ReactNode } from "react";
import { Helmet } from "react-helmet-async";
import Lenis from "lenis";
import { INK, WHITE, SANS, SITE_URL, VoltageGlobalStyle } from "./theme";
import { Kopf27, Fuss27 } from "@/s27/Rahmen";
import Chatbot from "@/components/landing/Chatbot";
import SEO_META from "@/data/seoMeta.json";

type SeoPages = Record<string, { title: string; description: string } | undefined>;

interface Props {
  title: string;
  description: string;
  path?: string;          // z.B. "/demo/buehnenshow" → canonical
  children: ReactNode;
  noindex?: boolean;      // Prototyp: default noindex
  image?: string;         // og:image (Pfad unter /public oder absolute URL)
}

export default function VoltageShell({ title: titleProp, description: descriptionProp, path = "/demo", children, noindex = true, image }: Props) {
  // Single Source: Titel/Beschreibung aus seoMeta.json — dieselben Texte
  // schreibt scripts/inject-meta.mjs ins vorgerenderte HTML.
  const meta = (SEO_META.pages as SeoPages)[path];
  const title = meta?.title ?? titleProp;
  const description = meta?.description ?? descriptionProp;
    useEffect(() => {
    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      // Overlays/Modals (Show-Planer, Chatbot, Popups) nativ scrollen lassen — Lenis nicht greifen lassen.
      prevent: (node: Element) =>
        !!(node as HTMLElement).closest?.('[role="dialog"], [data-lenis-prevent], [aria-modal="true"]'),
    });
    (window as unknown as { __lenis?: unknown }).__lenis = lenis;
    let raf = 0;
    const loop = (t: number) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); };
  }, []);

  return (
    <div className="voltage-root pv-root min-h-screen overflow-x-hidden" style={{ background: WHITE, color: INK, fontFamily: SANS }}>
      <Helmet>
        <html lang="de" />
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="robots" content={noindex ? "noindex,nofollow" : "index,follow,max-image-preview:large"} />
        <link rel="canonical" href={`${SITE_URL}${path}`} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        {image && <meta property="og:image" content={image.startsWith("http") ? image : `${SITE_URL}${image}`} />}
        {image && <meta name="twitter:image" content={image.startsWith("http") ? image : `${SITE_URL}${image}`} />}
      </Helmet>
      <VoltageGlobalStyle />

      {noindex && (
        <div className="fixed bottom-4 left-4 z-[60] text-[10px] tracking-[0.16em] uppercase font-bold px-3 py-1.5 rounded-full" style={{ background: INK, color: WHITE }}>Demo · nicht live</div>
      )}

      {/* Design 2027: neuer Kopf und Fuß, Inhalt der Seite noch im alten Aufbau */}
      <Kopf27 />
      <main>{children}</main>
      <Fuss27 />
      <Chatbot />
    </div>
  );
}
