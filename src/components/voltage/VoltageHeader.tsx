/** VOLTAGE Header — Utility-Bar + Sticky-Nav (Konzepte/Anlässe-Dropdowns) + Vollbild-Mobile-Menü. */
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight, Phone, Mail, MapPin, ChevronDown, Menu, X, LogIn,
} from "lucide-react";
import {
  INK, WHITE, COBALT, L_LINE, L_DIM, D_DIM,
  PHONE_HREF, PHONE_DISPLAY, EMAIL_HREF, ANFRAGE_HREF, KONZEPTE, ANLAESSE_NAV, cta, panel,
} from "./theme";
import logo from "@/assets/logo-clean-128.webp";

const NAV_FLAT = [
  { t: "Referenzen", h: "/referenzen" },
  { t: "Tickets", h: "/tickets" },
  { t: "Magazin", h: "/blog" },
  { t: "Über mich", h: "/ueber-mich" },
  { t: "Presse", h: "/presse" },
  { t: "FAQ", h: "/faq" },
  { t: "Kontakt", h: "/kontakt" },
];

/* Unterpunkte am Desktop-Menüpunkt „Über mich" */
const UEBER_NAV = [
  { t: "Über mich", h: "/ueber-mich", d: "Werdegang, TV-Auftritte, Auszeichnungen" },
  { t: "Presse", h: "/presse", d: "Pressetext, Pressefotos, Kontakt für Redaktionen" },
  { t: "FAQ", h: "/faq", d: "Antworten auf die häufigsten Fragen" },
];

const Logo = () => (
  <Link to="/" className="flex items-center gap-2.5 shrink-0" aria-label="Emilian Leber — Startseite">
    <img src={logo} alt="Emilian Leber" className="h-7 w-auto" />
    <span className="text-[16px] font-extrabold tracking-tight" style={{ color: INK }}>Emilian Leber</span>
  </Link>
);

export default function VoltageHeader({ scrolled }: { scrolled: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const closeMenu = () => { setMenuOpen(false); setOpenGroup(null); };
  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [menuOpen]);

  const solid = scrolled || menuOpen;

  return (
    <>
      {/* Utility-Bar */}
      <div className="hidden md:flex items-center justify-between px-10 py-2.5 text-[12.5px]" style={{ background: INK, color: D_DIM }}>
        <div className="flex items-center gap-6">
          <a href={PHONE_HREF} className="hover:text-white inline-flex items-center gap-1.5"><Phone className="w-3.5 h-3.5" /> {PHONE_DISPLAY}</a>
          <a href={EMAIL_HREF} className="hover:text-white inline-flex items-center gap-1.5"><Mail className="w-3.5 h-3.5" /> el@magicel.de</a>
          <span className="inline-flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> Regensburg & deutschlandweit</span>
        </div>
        <span className="inline-flex items-center gap-2" style={{ color: WHITE }}><span className="inline-block w-1.5 h-1.5 rounded-full" style={{ background: COBALT }} /> Termine 2026 frei</span>
      </div>

      {/* Sticky-Nav */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-5 md:px-10 py-4 transition-colors duration-300" style={{ background: solid ? `${WHITE}f5` : "transparent", backdropFilter: solid ? "blur(14px)" : "none", borderBottom: `1px solid ${solid ? L_LINE : "transparent"}` }}>
        <Logo />
        <div className="hidden lg:flex items-center gap-7 text-[14px] font-medium" style={{ color: INK }}>
          {/* Konzepte */}
          <div className="pv-has-dd relative">
            <button className="inline-flex items-center gap-1 py-2">Konzepte <ChevronDown className="w-3.5 h-3.5" /></button>
            <div className="pv-dd absolute top-full left-0 pt-3 z-50">
              <div className="w-[460px] rounded-[18px] p-3 grid grid-cols-1 gap-1" style={panel}>
                {KONZEPTE.map(({ t, d, h, Icon }) => (
                  <Link key={t} to={h} className="flex gap-3 p-3 rounded-[12px] transition-colors hover:bg-[#F5F3EF]">
                    <span className="shrink-0 w-9 h-9 rounded-[9px] flex items-center justify-center" style={{ background: `${COBALT}12`, color: COBALT }}><Icon className="w-[18px] h-[18px]" /></span>
                    <span className="min-w-0"><span className="block text-[14px] font-semibold leading-tight" style={{ color: INK }}>{t}</span><span className="block text-[12px] leading-snug mt-0.5" style={{ color: L_DIM }}>{d}</span></span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
          {/* Anlässe */}
          <div className="pv-has-dd relative">
            <button className="inline-flex items-center gap-1 py-2">Anlässe <ChevronDown className="w-3.5 h-3.5" /></button>
            <div className="pv-dd absolute top-full left-0 pt-3 z-50">
              <div className="w-[420px] rounded-[18px] p-3 grid grid-cols-1 gap-1" style={panel}>
                {ANLAESSE_NAV.map(({ t, d, h }) => (
                  <Link key={t} to={h} className="flex items-center gap-3 p-3 rounded-[12px] transition-colors hover:bg-[#F5F3EF]">
                    <span className="shrink-0 w-2 h-2 rounded-full" style={{ background: COBALT }} />
                    <span className="min-w-0"><span className="block text-[14px] font-semibold leading-tight" style={{ color: INK }}>{t}</span><span className="block text-[12px] leading-snug mt-0.5" style={{ color: L_DIM }}>{d}</span></span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <Link to="/referenzen" className="pv-link py-2">Referenzen</Link>
          <Link to="/tickets" className="pv-link py-2">Tickets</Link>
          <Link to="/blog" className="pv-link py-2">Magazin</Link>
          {/* Über mich (mit Presse + FAQ) */}
          <div className="pv-has-dd relative">
            <Link to="/ueber-mich" className="inline-flex items-center gap-1 py-2">Über mich <ChevronDown className="w-3.5 h-3.5" /></Link>
            <div className="pv-dd absolute top-full right-0 pt-3 z-50">
              <div className="w-[340px] rounded-[18px] p-3 grid grid-cols-1 gap-1" style={panel}>
                {UEBER_NAV.map(({ t, d, h }) => (
                  <Link key={t} to={h} className="flex items-center gap-3 p-3 rounded-[12px] transition-colors hover:bg-[#F5F3EF]">
                    <span className="shrink-0 w-2 h-2 rounded-full" style={{ background: COBALT }} />
                    <span className="min-w-0"><span className="block text-[14px] font-semibold leading-tight" style={{ color: INK }}>{t}</span><span className="block text-[12px] leading-snug mt-0.5" style={{ color: L_DIM }}>{d}</span></span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <Link to="/kontakt" className="pv-link py-2">Kontakt</Link>
        </div>
        <div className="flex items-center gap-2">
          <Link to={ANFRAGE_HREF} className={`${cta} hidden sm:inline-flex`} style={{ background: COBALT, color: WHITE, padding: "10px 20px" }}>Anfragen <ArrowRight className="w-4 h-4" /></Link>
          <button className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full" style={{ border: `1px solid ${L_LINE}`, color: INK }} aria-label="Menü öffnen" onClick={() => setMenuOpen((v) => !v)}>
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile-Menü */}
      {menuOpen && (
        <div className="lg:hidden fixed inset-0 z-[55] flex flex-col" style={{ background: WHITE }}>
          <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: `1px solid ${L_LINE}` }}>
            <Logo />
            <button onClick={closeMenu} aria-label="Menü schließen" className="inline-flex items-center gap-2 justify-center h-11 px-4 rounded-full text-[14px] font-semibold" style={{ background: INK, color: WHITE }}>Schließen <X className="w-4 h-4" /></button>
          </div>
          <div data-lenis-prevent className="flex-1 overflow-y-auto overscroll-contain px-7 py-4">
            {[{ key: "formate", t: "Formate", items: KONZEPTE }, { key: "anlaesse", t: "Anlässe", items: ANLAESSE_NAV }].map((g) => (
              <div key={g.key} style={{ borderBottom: `1px solid ${L_LINE}` }}>
                <button onClick={() => setOpenGroup((v) => (v === g.key ? null : g.key))} className="w-full flex items-center justify-between py-4 font-extrabold tracking-[-0.02em]" style={{ fontSize: "clamp(1.4rem,6vw,1.9rem)", color: INK }}>
                  {g.t}<ChevronDown className="w-6 h-6 shrink-0 transition-transform" style={{ color: COBALT, transform: openGroup === g.key ? "rotate(180deg)" : "none" }} />
                </button>
                {openGroup === g.key && (
                  <div className="pb-4 pl-1 flex flex-col">
                    {g.items.map((it) => (
                      <Link key={it.t} to={it.h} onClick={closeMenu} className="py-2.5 text-[17px] font-semibold" style={{ color: L_DIM }}>{it.t}</Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {NAV_FLAT.map((n) => (
              <Link key={n.t} to={n.h} onClick={closeMenu} className="block py-4 font-extrabold tracking-[-0.02em]" style={{ fontSize: "clamp(1.4rem,6vw,1.9rem)", color: INK, borderBottom: `1px solid ${L_LINE}` }}>{n.t}<span style={{ color: COBALT }}>.</span></Link>
            ))}
          </div>
          <div className="px-7 pb-10 pt-4 space-y-5">
            <Link to={ANFRAGE_HREF} onClick={closeMenu} className="flex items-center justify-center gap-2 rounded-full px-6 py-4 text-[16px] font-semibold" style={{ background: COBALT, color: WHITE }}>Termin anfragen <ArrowRight className="w-4 h-4" /></Link>
            <div className="flex items-center gap-6 text-[15px]" style={{ color: L_DIM }}>
              <a href={PHONE_HREF} className="inline-flex items-center gap-2"><Phone className="w-4 h-4" style={{ color: COBALT }} /> Anrufen</a>
              <a href={EMAIL_HREF} className="inline-flex items-center gap-2"><Mail className="w-4 h-4" style={{ color: COBALT }} /> E-Mail</a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
