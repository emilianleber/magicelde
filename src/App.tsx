import { lazy, Suspense, useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes, useNavigate, useParams, useLocation } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import ScrollToTop from "./components/ScrollToTop.tsx";
import TabTitleSwitcher from "./components/TabTitleSwitcher.tsx";
import EmailReminderBanner from "./components/landing/EmailReminderBanner.tsx";


// Public pages — only loaded on www.magicel.de
// Design 2027: Seiten unter src/s27/seiten (aus dem abgenommenen Entwurf)
const Start = lazy(() => import("./s27/seiten/Start.tsx"));
const Stadt27 = lazy(() => import("./s27/seiten/Stadt.tsx"));
const Sommerfest = lazy(() => import("./s27/seiten/Sommerfest.tsx"));
const ShowPlaner = lazy(() => import("./s27/seiten/ShowPlaner.tsx"));
const StartDemo = lazy(() => import("./pages/StartDemo.tsx"));
// Voltage-Prototyp Unterseiten (/demo/*) — noindex
const DemoBuehnenshow = lazy(() => import("./pages/demo/Buehnenshow.tsx"));
const DemoHochzeit = lazy(() => import("./pages/demo/Hochzeit.tsx"));
const DemoUeber = lazy(() => import("./pages/demo/Ueber.tsx"));
const DemoReferenzen = lazy(() => import("./pages/demo/Referenzen.tsx"));
const DemoKontakt = lazy(() => import("./pages/demo/Kontakt.tsx"));
const DemoCloseUp = lazy(() => import("./pages/demo/CloseUp.tsx"));
const DemoMagicDinner = lazy(() => import("./pages/demo/MagicDinner.tsx"));
const DemoModeration = lazy(() => import("./pages/demo/Moderation.tsx"));
const DemoComedy = lazy(() => import("./pages/demo/Comedy.tsx"));
const DemoFirmenfeiern = lazy(() => import("./pages/demo/Firmenfeiern.tsx"));
const DemoGeburtstage = lazy(() => import("./pages/demo/Geburtstage.tsx"));
const DemoEventAgenturen = lazy(() => import("./pages/demo/EventAgenturen.tsx"));
const DemoMesse = lazy(() => import("./pages/demo/Messe.tsx"));
const DemoStadtRegensburg = lazy(() => import("./pages/demo/StadtRegensburg.tsx"));
const Hochzeit = lazy(() => import("./s27/seiten/Hochzeit.tsx"));
const Firmenfeiern = lazy(() => import("./s27/seiten/Firmenfeier.tsx"));
const Weihnachtsfeier = lazy(() => import("./s27/seiten/Weihnachtsfeier.tsx"));
const EventAgenturen = lazy(() => import("./s27/seiten/Agenturen.tsx"));
const MesseMagier = lazy(() => import("./s27/seiten/Messe.tsx"));
const Geburtstage = lazy(() => import("./s27/seiten/Geburtstag.tsx"));
const Buehnenshow = lazy(() => import("./s27/seiten/Buehnenshow.tsx"));
const CloseUp = lazy(() => import("./s27/seiten/CloseUp.tsx"));
const MagicDinner = lazy(() => import("./s27/seiten/MagicDinner.tsx"));
const Moderation = lazy(() => import("./s27/seiten/Moderation.tsx"));
const ComedyZauberei = lazy(() => import("./s27/seiten/Comedy.tsx"));
const UeberMich = lazy(() => import("./s27/seiten/Ueber.tsx"));
const Referenzen = lazy(() => import("./s27/seiten/Referenzen.tsx"));
const FAQPage = lazy(() => import("./s27/seiten/Fragen.tsx"));
const Presse = lazy(() => import("./s27/seiten/Presse.tsx"));
const Kontakt = lazy(() => import("./s27/seiten/Kontakt.tsx"));
const Buchung = lazy(() => import("./s27/seiten/Buchung.tsx"));
const Danke = lazy(() => import("./s27/seiten/Danke.tsx"));
const Blog = lazy(() => import("./s27/seiten/Magazin.tsx"));
const BlogPost = lazy(() => import("./s27/seiten/Artikel.tsx"));
const Tickets = lazy(() => import("./s27/seiten/Tickets.tsx"));
const EventDetail = lazy(() => import("./s27/seiten/Termin.tsx"));
const Datenschutz = lazy(() => import("./s27/seiten/Datenschutz.tsx"));
const Impressum = lazy(() => import("./s27/seiten/Impressum.tsx"));
const AGB = lazy(() => import("./s27/seiten/AGB.tsx"));
const StadtSeite = lazy(() => import("./pages/StadtSeite.tsx"));
const ServiceStadtSeite = lazy(() => import("./s27/seiten/FormatStadt.tsx"));
const WissenSeite = lazy(() => import("./s27/seiten/Wissen.tsx"));
const NotFound = lazy(() => import("./s27/seiten/Fehlt.tsx"));

const queryClient = new QueryClient();


// Hostname: nur noch localhost-Sonderfall fuer die Demo-Seiten.
const hostname = window.location.hostname;
const IS_DEV = hostname === "localhost" || hostname === "127.0.0.1";


// Globales Public-Chrome (Popup, ShowPlaner, Mail-Banner) — NICHT im Voltage-Prototyp /demo/*
const PublicChrome = () => {
  const { pathname } = useLocation();
  if (pathname.startsWith("/demo")) return null;
  return (
    <>
      {/* Design 2027: Aufklapp-Popup und schwebender Show-Planer-Knopf sind aus.
          Der Show-Planer ist jetzt eine eigene Seite (/show-planer), die Anfrage steht auf jeder Seite. */}
      <EmailReminderBanner />
    </>
  );
};


// Stadt-Seiten mit Praefix im selben Segment (/magic-dinner-regensburg,
// /zaubershow-regensburg). React Router v6 unterstuetzt "/zaubershow-:stadt"
// NICHT — solche Routen matchen nie. Bis 22.09.2026 landeten deshalb alle
// ~220 Seiten auf NotFound (noindex) — Google meldete sie als "Durch
// noindex ausgeschlossen". Deshalb hier im Catch-all per Pfad auswerten.
const SERVICE_STADT_NEUFORM = /^\/(magic-dinner|zaubershow)-[^/]+\/?$/;
const FallbackRoute = () => {
  const { pathname } = useLocation();
  return SERVICE_STADT_NEUFORM.test(pathname) ? <ServiceStadtSeite /> : <NotFound />;
};


// ── Oeffentliche Website (magicel.de) ────────────────────────────────────────
const PublicRoutes = () => (
  <Routes>
    <Route path="/" element={<Start />} />
    <Route path="/demo" element={<StartDemo />} />
    <Route path="/demo/buehnenshow" element={<DemoBuehnenshow />} />
    <Route path="/demo/close-up" element={<DemoCloseUp />} />
    <Route path="/demo/magic-dinner" element={<DemoMagicDinner />} />
    <Route path="/demo/moderation" element={<DemoModeration />} />
    <Route path="/demo/comedy" element={<DemoComedy />} />
    <Route path="/demo/hochzeit" element={<DemoHochzeit />} />
    <Route path="/demo/firmenfeiern" element={<DemoFirmenfeiern />} />
    <Route path="/demo/geburtstage" element={<DemoGeburtstage />} />
    <Route path="/demo/event-agenturen" element={<DemoEventAgenturen />} />
    <Route path="/demo/messe-magier" element={<DemoMesse />} />
    <Route path="/demo/zauberer-regensburg" element={<DemoStadtRegensburg />} />
    <Route path="/demo/ueber" element={<DemoUeber />} />
    <Route path="/demo/referenzen" element={<DemoReferenzen />} />
    <Route path="/demo/kontakt" element={<DemoKontakt />} />
    <Route path="/hochzeit" element={<Hochzeit />} />
    <Route path="/firmenfeiern" element={<Firmenfeiern />} />
    <Route path="/zauberer-weihnachtsfeier" element={<Weihnachtsfeier />} />
    <Route path="/zauberer-sommerfest" element={<Sommerfest />} />
    <Route path="/show-planer" element={<ShowPlaner />} />
    <Route path="/event-agenturen" element={<EventAgenturen />} />
    <Route path="/messe-magier" element={<MesseMagier />} />
    <Route path="/geburtstage" element={<Geburtstage />} />
    <Route path="/buehnenshow" element={<Buehnenshow />} />
    <Route path="/close-up" element={<CloseUp />} />
    <Route path="/magic-dinner" element={<MagicDinner />} />
    <Route path="/moderation" element={<Moderation />} />
    <Route path="/comedy-zauberei" element={<ComedyZauberei />} />
    <Route path="/ueber-mich" element={<UeberMich />} />
    <Route path="/referenzen" element={<Referenzen />} />
    <Route path="/faq" element={<FAQPage />} />
    <Route path="/presse" element={<Presse />} />
    <Route path="/kontakt" element={<Kontakt />} />
    <Route path="/buchung" element={<Buchung />} />
    <Route path="/danke" element={<Danke />} />
    <Route path="/blog" element={<Blog />} />
    <Route path="/blog/:slug" element={<BlogPost />} />
    <Route path="/tickets" element={<Tickets />} />
    <Route path="/tickets/:slug" element={<EventDetail />} />
    <Route path="/datenschutz" element={<Datenschutz />} />
    <Route path="/impressum" element={<Impressum />} />
    <Route path="/agb" element={<AGB />} />
    <Route path="/zauberer/:stadt" element={<Stadt27 />} />
    <Route path="/zauberer-hochzeit/:stadt" element={<ServiceStadtSeite />} />
    <Route path="/zauberer-firmenfeier/:stadt" element={<ServiceStadtSeite />} />
    <Route path="/zauberer-magic-dinner/:stadt" element={<ServiceStadtSeite />} />
    <Route path="/zauberer-close-up/:stadt" element={<ServiceStadtSeite />} />
    <Route path="/zauberer-buehnenshow/:stadt" element={<ServiceStadtSeite />} />
    {/* /magic-dinner-{stadt} und /zaubershow-{stadt} laufen ueber den Catch-all
        (FallbackRoute) — React Router v6 kennt keine Teil-Segmente wie
        "/zaubershow-:stadt". */}
    <Route path="/wissen/:slug" element={<WissenSeite />} />
    {/* Block admin on public domain */}
    <Route path="/admin/*" element={<Navigate to="/" replace />} />
    <Route path="*" element={<FallbackRoute />} />
  </Routes>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <TabTitleSwitcher />
        <Suspense
          fallback={
            <div className="min-h-screen flex items-center justify-center bg-white">
              <div
                className="w-10 h-10 rounded-full border-2 border-foreground/15 border-t-[#1D3FFF] animate-spin"
                aria-label="Lade"
                role="status"
              />
            </div>
          }
        >
          <PublicChrome />
          {IS_DEV ? (
            // localhost: beide Route-Sets verfügbar
            <Routes>
              <Route path="/" element={<Start />} />
              <Route path="/demo" element={<StartDemo />} />
              <Route path="/demo/buehnenshow" element={<DemoBuehnenshow />} />
              <Route path="/demo/close-up" element={<DemoCloseUp />} />
              <Route path="/demo/magic-dinner" element={<DemoMagicDinner />} />
              <Route path="/demo/moderation" element={<DemoModeration />} />
              <Route path="/demo/comedy" element={<DemoComedy />} />
              <Route path="/demo/hochzeit" element={<DemoHochzeit />} />
              <Route path="/demo/firmenfeiern" element={<DemoFirmenfeiern />} />
              <Route path="/demo/geburtstage" element={<DemoGeburtstage />} />
              <Route path="/demo/event-agenturen" element={<DemoEventAgenturen />} />
              <Route path="/demo/messe-magier" element={<DemoMesse />} />
              <Route path="/demo/zauberer-regensburg" element={<DemoStadtRegensburg />} />
              <Route path="/demo/ueber" element={<DemoUeber />} />
              <Route path="/demo/referenzen" element={<DemoReferenzen />} />
              <Route path="/demo/kontakt" element={<DemoKontakt />} />
              <Route path="/hochzeit" element={<Hochzeit />} />
              <Route path="/firmenfeiern" element={<Firmenfeiern />} />
              <Route path="/zauberer-weihnachtsfeier" element={<Weihnachtsfeier />} />
    <Route path="/zauberer-sommerfest" element={<Sommerfest />} />
    <Route path="/show-planer" element={<ShowPlaner />} />
              <Route path="/event-agenturen" element={<EventAgenturen />} />
              <Route path="/messe-magier" element={<MesseMagier />} />
              <Route path="/geburtstage" element={<Geburtstage />} />
              <Route path="/buehnenshow" element={<Buehnenshow />} />
              <Route path="/close-up" element={<CloseUp />} />
              <Route path="/magic-dinner" element={<MagicDinner />} />
              <Route path="/moderation" element={<Moderation />} />
    <Route path="/comedy-zauberei" element={<ComedyZauberei />} />
              <Route path="/ueber-mich" element={<UeberMich />} />
              <Route path="/referenzen" element={<Referenzen />} />
              <Route path="/faq" element={<FAQPage />} />
              <Route path="/presse" element={<Presse />} />
              <Route path="/kontakt" element={<Kontakt />} />
              <Route path="/buchung" element={<Buchung />} />
              <Route path="/danke" element={<Danke />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/tickets" element={<Tickets />} />
              <Route path="/tickets/:slug" element={<EventDetail />} />
              <Route path="/datenschutz" element={<Datenschutz />} />
              <Route path="/impressum" element={<Impressum />} />
              <Route path="/agb" element={<AGB />} />
              <Route path="/zauberer/:stadt" element={<Stadt27 />} />
              <Route path="/zauberer-hochzeit/:stadt" element={<ServiceStadtSeite />} />
              <Route path="/zauberer-firmenfeier/:stadt" element={<ServiceStadtSeite />} />
              <Route path="/zauberer-magic-dinner/:stadt" element={<ServiceStadtSeite />} />
              <Route path="/zauberer-close-up/:stadt" element={<ServiceStadtSeite />} />
              <Route path="/zauberer-buehnenshow/:stadt" element={<ServiceStadtSeite />} />
              <Route path="/wissen/:slug" element={<WissenSeite />} />
              <Route path="*" element={<FallbackRoute />} />
            </Routes>
          ) : <PublicRoutes />}
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
