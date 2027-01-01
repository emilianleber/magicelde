import { Link, useLocation } from "react-router-dom";

const WA = "https://wa.me/4915563744696";
const TEL = "tel:+4915563744696";

export const WaZeichen = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" style={{ flex: "none" }}>
    <path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.5.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3a.5.5 0 0 0 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.1 11.1 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6a2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .1-1.2c0-.1-.2-.2-.6-.4Z" />
  </svg>
);
export const TelZeichen = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" style={{ flex: "none" }}>
    <path d="M5 3.5h3.6l1.7 4.6-2.1 1.7a13 13 0 0 0 6 6l1.7-2.1 4.6 1.7V19a1.6 1.6 0 0 1-1.7 1.6A16.5 16.5 0 0 1 3.4 5.2 1.6 1.6 0 0 1 5 3.5Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
  </svg>
);

/** Schmale Zeile ganz oben (nur am Laptop, scrollt weg): wer, wofür, wie erreichbar. */
export function Obenzeile() {
  return (
    <div className="oz">
      <div className="w">
        <span>5,0 Sterne bei Google · 2× TV-Finalist · in ganz Deutschland buchbar</span>
        <span>
          Werktags meist direkt erreichbar
          <a href={WA} target="_blank" rel="noopener noreferrer"><WaZeichen />WhatsApp</a>
          <a href={TEL}><TelZeichen />+49 155 63744696</a>
        </span>
      </div>
    </div>
  );
}

/** Immer griffbereit: am Handy eine Leiste unten, am Laptop ein WhatsApp-Knopf in der Ecke. */
export default function Schnell() {
  const { pathname } = useLocation();
  const formular = pathname === "/buchung";
  return (
    <nav className="schnell" aria-label="Schnell anfragen">
      {formular ? <a className="b sa" href="#anfrage">Anfragen</a> : <Link className="b sa" to="/buchung">Anfragen</Link>}
      <a className="b sw" href={WA} target="_blank" rel="noopener noreferrer">
        <WaZeichen />
        <span>WhatsApp<small>Werktags meist direkt erreichbar</small></span>
      </a>
      <a className="b st" href={TEL} aria-label="Anrufen: +49 155 63744696"><TelZeichen /></a>
    </nav>
  );
}
