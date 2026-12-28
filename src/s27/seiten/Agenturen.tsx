import Seite from "@/s27/Seite";
import { st } from "@/s27/st";
import Anfrage from "@/s27/Anfrage";
import Buchung2 from "@/s27/teile/Buchung2";
import Div from "@/s27/teile/Div";
import Kuenstler2 from "@/s27/teile/Kuenstler2";
import Section from "@/s27/teile/Section";
import Tape2 from "@/s27/teile/Tape2";

export default function Agenturen() {
  return (
    <Seite pfad="/event-agenturen" farbe="#111">
      <section id="top" style={st("padding: 10px clamp(8px, 1.4vw, 20px) 0")}>
        <div className="hp" style={st("position: relative; background: #0a0c22; color: #fff; border-radius: 28px; overflow: hidden")}>
          <img className="hbg" src="/b27/firma.jpg" alt="Emilian Leber auf der Bühne neben einem Gast am Tisch" style={st("--hl:25%;--hw:100%;--hp:50% 25%;--hpm:50% 25%")} />
          {" "}
          <div className="hsc" aria-hidden="true" />
          {" "}
          <ul className="hlb hlb2" aria-hidden="true" style={st("list-style: none; margin: 14px 0 0; padding: 0; display: flex; flex-wrap: nowrap; gap: 2cqw; color: #fff")}>
            <li style={st("position: relative; display: grid; place-content: center; text-align: center; line-height: 1.15")}>
              <svg aria-hidden="true" viewBox="0 0 300 256" fill="currentColor" style={st("position: absolute; inset: 0; width: 100%; height: 100%; color: #ffd23f")}>
                <g>
                  <path d="M111.7 233.2A112 112 0 0 1 115.4 21.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  <ellipse cx="104.7" cy="240.2" rx="15.0" ry="5.6" transform="rotate(-196.0 104.7 240.2)" />
                  <ellipse cx="111.4" cy="223.5" rx="15.0" ry="5.6" transform="rotate(-120.0 111.4 223.5)" />
                  <ellipse cx="80.3" cy="226.9" rx="14.5" ry="5.4" transform="rotate(-182.8 80.3 226.9)" />
                  <ellipse cx="90.6" cy="212.2" rx="14.5" ry="5.4" transform="rotate(-106.8 90.6 212.2)" />
                  <ellipse cx="59.5" cy="208.3" rx="13.9" ry="5.2" transform="rotate(-169.6 59.5 208.3)" />
                  <ellipse cx="73.0" cy="196.4" rx="13.9" ry="5.2" transform="rotate(-93.6 73.0 196.4)" />
                  <ellipse cx="43.6" cy="185.6" rx="13.4" ry="5.0" transform="rotate(-156.4 43.6 185.6)" />
                  <ellipse cx="59.4" cy="177.0" rx="13.4" ry="5.0" transform="rotate(-80.4 59.4 177.0)" />
                  <ellipse cx="33.2" cy="159.7" rx="12.9" ry="4.8" transform="rotate(-143.2 33.2 159.7)" />
                  <ellipse cx="50.6" cy="155.0" rx="12.9" ry="4.8" transform="rotate(-67.2 50.6 155.0)" />
                  <ellipse cx="29.1" cy="132.2" rx="12.4" ry="4.6" transform="rotate(-130.0 29.1 132.2)" />
                  <ellipse cx="47.1" cy="131.6" rx="12.4" ry="4.6" transform="rotate(-54.0 47.1 131.6)" />
                  <ellipse cx="31.3" cy="104.5" rx="11.9" ry="4.4" transform="rotate(-116.8 31.3 104.5)" />
                  <ellipse cx="49.0" cy="108.0" rx="11.9" ry="4.4" transform="rotate(-40.8 49.0 108.0)" />
                  <ellipse cx="39.8" cy="78.0" rx="11.3" ry="4.2" transform="rotate(-103.6 39.8 78.0)" />
                  <ellipse cx="56.2" cy="85.5" rx="11.3" ry="4.2" transform="rotate(-27.6 56.2 85.5)" />
                  <ellipse cx="54.1" cy="54.2" rx="10.8" ry="4.0" transform="rotate(-90.4 54.1 54.2)" />
                  <ellipse cx="68.4" cy="65.2" rx="10.8" ry="4.0" transform="rotate(-14.4 68.4 65.2)" />
                  <ellipse cx="73.5" cy="34.2" rx="10.3" ry="3.8" transform="rotate(-77.2 73.5 34.2)" />
                  <ellipse cx="84.9" cy="48.2" rx="10.3" ry="3.8" transform="rotate(-1.2 84.9 48.2)" />
                  <ellipse cx="97.0" cy="19.2" rx="9.7" ry="3.6" transform="rotate(-64.0 97.0 19.2)" />
                  <ellipse cx="104.8" cy="35.4" rx="9.7" ry="3.6" transform="rotate(12.0 104.8 35.4)" />
                  <ellipse cx="117.6" cy="20.8" rx="12" ry="4.6" transform="rotate(-16.8 117.6 20.8)" />
                </g>
                <g transform="translate(300 0) scale(-1 1)">
                  <path d="M111.7 233.2A112 112 0 0 1 115.4 21.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  <ellipse cx="104.7" cy="240.2" rx="15.0" ry="5.6" transform="rotate(-196.0 104.7 240.2)" />
                  <ellipse cx="111.4" cy="223.5" rx="15.0" ry="5.6" transform="rotate(-120.0 111.4 223.5)" />
                  <ellipse cx="80.3" cy="226.9" rx="14.5" ry="5.4" transform="rotate(-182.8 80.3 226.9)" />
                  <ellipse cx="90.6" cy="212.2" rx="14.5" ry="5.4" transform="rotate(-106.8 90.6 212.2)" />
                  <ellipse cx="59.5" cy="208.3" rx="13.9" ry="5.2" transform="rotate(-169.6 59.5 208.3)" />
                  <ellipse cx="73.0" cy="196.4" rx="13.9" ry="5.2" transform="rotate(-93.6 73.0 196.4)" />
                  <ellipse cx="43.6" cy="185.6" rx="13.4" ry="5.0" transform="rotate(-156.4 43.6 185.6)" />
                  <ellipse cx="59.4" cy="177.0" rx="13.4" ry="5.0" transform="rotate(-80.4 59.4 177.0)" />
                  <ellipse cx="33.2" cy="159.7" rx="12.9" ry="4.8" transform="rotate(-143.2 33.2 159.7)" />
                  <ellipse cx="50.6" cy="155.0" rx="12.9" ry="4.8" transform="rotate(-67.2 50.6 155.0)" />
                  <ellipse cx="29.1" cy="132.2" rx="12.4" ry="4.6" transform="rotate(-130.0 29.1 132.2)" />
                  <ellipse cx="47.1" cy="131.6" rx="12.4" ry="4.6" transform="rotate(-54.0 47.1 131.6)" />
                  <ellipse cx="31.3" cy="104.5" rx="11.9" ry="4.4" transform="rotate(-116.8 31.3 104.5)" />
                  <ellipse cx="49.0" cy="108.0" rx="11.9" ry="4.4" transform="rotate(-40.8 49.0 108.0)" />
                  <ellipse cx="39.8" cy="78.0" rx="11.3" ry="4.2" transform="rotate(-103.6 39.8 78.0)" />
                  <ellipse cx="56.2" cy="85.5" rx="11.3" ry="4.2" transform="rotate(-27.6 56.2 85.5)" />
                  <ellipse cx="54.1" cy="54.2" rx="10.8" ry="4.0" transform="rotate(-90.4 54.1 54.2)" />
                  <ellipse cx="68.4" cy="65.2" rx="10.8" ry="4.0" transform="rotate(-14.4 68.4 65.2)" />
                  <ellipse cx="73.5" cy="34.2" rx="10.3" ry="3.8" transform="rotate(-77.2 73.5 34.2)" />
                  <ellipse cx="84.9" cy="48.2" rx="10.3" ry="3.8" transform="rotate(-1.2 84.9 48.2)" />
                  <ellipse cx="97.0" cy="19.2" rx="9.7" ry="3.6" transform="rotate(-64.0 97.0 19.2)" />
                  <ellipse cx="104.8" cy="35.4" rx="9.7" ry="3.6" transform="rotate(12.0 104.8 35.4)" />
                  <ellipse cx="117.6" cy="20.8" rx="12" ry="4.6" transform="rotate(-16.8 117.6 20.8)" />
                </g>
              </svg>
              <b className="x" style={st("position: relative; font-size: 1.06em")}>Kreativpreis</b>
              <span style={st("position: relative; font-size: .62em; margin-top: 3px")}>Talents of Magic</span>
              <span style={st("position: relative; font-size: .7em; font-weight: 700; margin-top: 2px")}>2024</span>
            </li>
            <li style={st("position: relative; display: grid; place-content: center; text-align: center; line-height: 1.15")}>
              <svg aria-hidden="true" viewBox="0 0 300 256" fill="currentColor" style={st("position: absolute; inset: 0; width: 100%; height: 100%; color: #ffd23f")}>
                <g>
                  <path d="M111.7 233.2A112 112 0 0 1 115.4 21.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  <ellipse cx="104.7" cy="240.2" rx="15.0" ry="5.6" transform="rotate(-196.0 104.7 240.2)" />
                  <ellipse cx="111.4" cy="223.5" rx="15.0" ry="5.6" transform="rotate(-120.0 111.4 223.5)" />
                  <ellipse cx="80.3" cy="226.9" rx="14.5" ry="5.4" transform="rotate(-182.8 80.3 226.9)" />
                  <ellipse cx="90.6" cy="212.2" rx="14.5" ry="5.4" transform="rotate(-106.8 90.6 212.2)" />
                  <ellipse cx="59.5" cy="208.3" rx="13.9" ry="5.2" transform="rotate(-169.6 59.5 208.3)" />
                  <ellipse cx="73.0" cy="196.4" rx="13.9" ry="5.2" transform="rotate(-93.6 73.0 196.4)" />
                  <ellipse cx="43.6" cy="185.6" rx="13.4" ry="5.0" transform="rotate(-156.4 43.6 185.6)" />
                  <ellipse cx="59.4" cy="177.0" rx="13.4" ry="5.0" transform="rotate(-80.4 59.4 177.0)" />
                  <ellipse cx="33.2" cy="159.7" rx="12.9" ry="4.8" transform="rotate(-143.2 33.2 159.7)" />
                  <ellipse cx="50.6" cy="155.0" rx="12.9" ry="4.8" transform="rotate(-67.2 50.6 155.0)" />
                  <ellipse cx="29.1" cy="132.2" rx="12.4" ry="4.6" transform="rotate(-130.0 29.1 132.2)" />
                  <ellipse cx="47.1" cy="131.6" rx="12.4" ry="4.6" transform="rotate(-54.0 47.1 131.6)" />
                  <ellipse cx="31.3" cy="104.5" rx="11.9" ry="4.4" transform="rotate(-116.8 31.3 104.5)" />
                  <ellipse cx="49.0" cy="108.0" rx="11.9" ry="4.4" transform="rotate(-40.8 49.0 108.0)" />
                  <ellipse cx="39.8" cy="78.0" rx="11.3" ry="4.2" transform="rotate(-103.6 39.8 78.0)" />
                  <ellipse cx="56.2" cy="85.5" rx="11.3" ry="4.2" transform="rotate(-27.6 56.2 85.5)" />
                  <ellipse cx="54.1" cy="54.2" rx="10.8" ry="4.0" transform="rotate(-90.4 54.1 54.2)" />
                  <ellipse cx="68.4" cy="65.2" rx="10.8" ry="4.0" transform="rotate(-14.4 68.4 65.2)" />
                  <ellipse cx="73.5" cy="34.2" rx="10.3" ry="3.8" transform="rotate(-77.2 73.5 34.2)" />
                  <ellipse cx="84.9" cy="48.2" rx="10.3" ry="3.8" transform="rotate(-1.2 84.9 48.2)" />
                  <ellipse cx="97.0" cy="19.2" rx="9.7" ry="3.6" transform="rotate(-64.0 97.0 19.2)" />
                  <ellipse cx="104.8" cy="35.4" rx="9.7" ry="3.6" transform="rotate(12.0 104.8 35.4)" />
                  <ellipse cx="117.6" cy="20.8" rx="12" ry="4.6" transform="rotate(-16.8 117.6 20.8)" />
                </g>
                <g transform="translate(300 0) scale(-1 1)">
                  <path d="M111.7 233.2A112 112 0 0 1 115.4 21.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  <ellipse cx="104.7" cy="240.2" rx="15.0" ry="5.6" transform="rotate(-196.0 104.7 240.2)" />
                  <ellipse cx="111.4" cy="223.5" rx="15.0" ry="5.6" transform="rotate(-120.0 111.4 223.5)" />
                  <ellipse cx="80.3" cy="226.9" rx="14.5" ry="5.4" transform="rotate(-182.8 80.3 226.9)" />
                  <ellipse cx="90.6" cy="212.2" rx="14.5" ry="5.4" transform="rotate(-106.8 90.6 212.2)" />
                  <ellipse cx="59.5" cy="208.3" rx="13.9" ry="5.2" transform="rotate(-169.6 59.5 208.3)" />
                  <ellipse cx="73.0" cy="196.4" rx="13.9" ry="5.2" transform="rotate(-93.6 73.0 196.4)" />
                  <ellipse cx="43.6" cy="185.6" rx="13.4" ry="5.0" transform="rotate(-156.4 43.6 185.6)" />
                  <ellipse cx="59.4" cy="177.0" rx="13.4" ry="5.0" transform="rotate(-80.4 59.4 177.0)" />
                  <ellipse cx="33.2" cy="159.7" rx="12.9" ry="4.8" transform="rotate(-143.2 33.2 159.7)" />
                  <ellipse cx="50.6" cy="155.0" rx="12.9" ry="4.8" transform="rotate(-67.2 50.6 155.0)" />
                  <ellipse cx="29.1" cy="132.2" rx="12.4" ry="4.6" transform="rotate(-130.0 29.1 132.2)" />
                  <ellipse cx="47.1" cy="131.6" rx="12.4" ry="4.6" transform="rotate(-54.0 47.1 131.6)" />
                  <ellipse cx="31.3" cy="104.5" rx="11.9" ry="4.4" transform="rotate(-116.8 31.3 104.5)" />
                  <ellipse cx="49.0" cy="108.0" rx="11.9" ry="4.4" transform="rotate(-40.8 49.0 108.0)" />
                  <ellipse cx="39.8" cy="78.0" rx="11.3" ry="4.2" transform="rotate(-103.6 39.8 78.0)" />
                  <ellipse cx="56.2" cy="85.5" rx="11.3" ry="4.2" transform="rotate(-27.6 56.2 85.5)" />
                  <ellipse cx="54.1" cy="54.2" rx="10.8" ry="4.0" transform="rotate(-90.4 54.1 54.2)" />
                  <ellipse cx="68.4" cy="65.2" rx="10.8" ry="4.0" transform="rotate(-14.4 68.4 65.2)" />
                  <ellipse cx="73.5" cy="34.2" rx="10.3" ry="3.8" transform="rotate(-77.2 73.5 34.2)" />
                  <ellipse cx="84.9" cy="48.2" rx="10.3" ry="3.8" transform="rotate(-1.2 84.9 48.2)" />
                  <ellipse cx="97.0" cy="19.2" rx="9.7" ry="3.6" transform="rotate(-64.0 97.0 19.2)" />
                  <ellipse cx="104.8" cy="35.4" rx="9.7" ry="3.6" transform="rotate(12.0 104.8 35.4)" />
                  <ellipse cx="117.6" cy="20.8" rx="12" ry="4.6" transform="rotate(-16.8 117.6 20.8)" />
                </g>
              </svg>
              <b className="x" style={st("position: relative; font-size: 1.06em")}>2× Finalist</b>
              <span style={st("position: relative; font-size: .62em; margin-top: 3px")}>TV-Talentshows</span>
              <span style={st("position: relative; font-size: .7em; font-weight: 700; margin-top: 2px")}>2023 · 2024</span>
            </li>
          </ul>
          {" "}
          <div className="a2 htx" style={st("position: relative")}>
            <h1 className="x" style={st("font-size: clamp(2.4rem, 4.3vw, 4.6rem); line-height: 1.02")}>
              <span style={st("display: block; font-size: .4em; line-height: 1; letter-spacing: .01em; margin-bottom: .55em")}>Emilian Leber</span>
              <span style={st("display: block; color: #ffd23f")}>Ein Showact, auf den Sie sich verlassen können.</span>
            </h1>
            {" "}
            <p style={st("margin: 22px 0 0; max-width: 26em; font-size: clamp(1.05rem, 1.3vw, 1.2rem)")}>
              Für Agenturen, Planer und Locations: feste Formate, klare Absprachen, ein Ansprechpartner.
            </p>
            {" "}
            <div style={st("display: flex; flex-wrap: wrap; align-items: center; gap: 12px; margin-top: 28px")}>
              <a className="b" href="#anfrage" style={st("background: #ffd23f; color: #111")}>
                Als Agentur anfragen
                <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18">
                  <path d="M4 10h11M10.5 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" />
                </svg>
              </a>
              {" "}
              <a className="b" href="#ablauf" style={st("border: 2px solid #fff; color: #fff")}>So läuft der Abend</a>
            </div>
            {" "}
            <a href="#stimmen" style={st("display: inline-flex; align-items: center; gap: 10px; min-height: 48px; margin-top: 18px; text-decoration: none; color: #fff")}>
              <span style={st("display: inline-flex; background: #fff; border-radius: 50%; padding: 5px")}>
                <svg role="img" aria-label="Google" viewBox="0 0 48 48" width="22" height="22" style={st("flex: none")}>
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                </svg>
              </span>
              <strong>5,0</strong>
              <svg role="img" aria-label="5 von 5 Sternen" viewBox="0 0 120 24" width="95" height="19" style={st("flex: none")}>
                <path fill="#FBBC05" transform="translate(0 0)" d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
                <path fill="#FBBC05" transform="translate(24 0)" d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
                <path fill="#FBBC05" transform="translate(48 0)" d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
                <path fill="#FBBC05" transform="translate(72 0)" d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
                <path fill="#FBBC05" transform="translate(96 0)" d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
              </svg>
              <span style={st("font-size: 16px")}>bei Google</span>
            </a>
            {" "}
            <ul className="hlb" style={st("list-style: none; margin: 14px 0 0; padding: 0; display: flex; flex-wrap: nowrap; gap: 2cqw; color: #fff")}>
              <li style={st("position: relative; display: grid; place-content: center; text-align: center; line-height: 1.15")}>
                <svg aria-hidden="true" viewBox="0 0 300 256" fill="currentColor" style={st("position: absolute; inset: 0; width: 100%; height: 100%; color: #ffd23f")}>
                  <g>
                    <path d="M111.7 233.2A112 112 0 0 1 115.4 21.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                    <ellipse cx="104.7" cy="240.2" rx="15.0" ry="5.6" transform="rotate(-196.0 104.7 240.2)" />
                    <ellipse cx="111.4" cy="223.5" rx="15.0" ry="5.6" transform="rotate(-120.0 111.4 223.5)" />
                    <ellipse cx="80.3" cy="226.9" rx="14.5" ry="5.4" transform="rotate(-182.8 80.3 226.9)" />
                    <ellipse cx="90.6" cy="212.2" rx="14.5" ry="5.4" transform="rotate(-106.8 90.6 212.2)" />
                    <ellipse cx="59.5" cy="208.3" rx="13.9" ry="5.2" transform="rotate(-169.6 59.5 208.3)" />
                    <ellipse cx="73.0" cy="196.4" rx="13.9" ry="5.2" transform="rotate(-93.6 73.0 196.4)" />
                    <ellipse cx="43.6" cy="185.6" rx="13.4" ry="5.0" transform="rotate(-156.4 43.6 185.6)" />
                    <ellipse cx="59.4" cy="177.0" rx="13.4" ry="5.0" transform="rotate(-80.4 59.4 177.0)" />
                    <ellipse cx="33.2" cy="159.7" rx="12.9" ry="4.8" transform="rotate(-143.2 33.2 159.7)" />
                    <ellipse cx="50.6" cy="155.0" rx="12.9" ry="4.8" transform="rotate(-67.2 50.6 155.0)" />
                    <ellipse cx="29.1" cy="132.2" rx="12.4" ry="4.6" transform="rotate(-130.0 29.1 132.2)" />
                    <ellipse cx="47.1" cy="131.6" rx="12.4" ry="4.6" transform="rotate(-54.0 47.1 131.6)" />
                    <ellipse cx="31.3" cy="104.5" rx="11.9" ry="4.4" transform="rotate(-116.8 31.3 104.5)" />
                    <ellipse cx="49.0" cy="108.0" rx="11.9" ry="4.4" transform="rotate(-40.8 49.0 108.0)" />
                    <ellipse cx="39.8" cy="78.0" rx="11.3" ry="4.2" transform="rotate(-103.6 39.8 78.0)" />
                    <ellipse cx="56.2" cy="85.5" rx="11.3" ry="4.2" transform="rotate(-27.6 56.2 85.5)" />
                    <ellipse cx="54.1" cy="54.2" rx="10.8" ry="4.0" transform="rotate(-90.4 54.1 54.2)" />
                    <ellipse cx="68.4" cy="65.2" rx="10.8" ry="4.0" transform="rotate(-14.4 68.4 65.2)" />
                    <ellipse cx="73.5" cy="34.2" rx="10.3" ry="3.8" transform="rotate(-77.2 73.5 34.2)" />
                    <ellipse cx="84.9" cy="48.2" rx="10.3" ry="3.8" transform="rotate(-1.2 84.9 48.2)" />
                    <ellipse cx="97.0" cy="19.2" rx="9.7" ry="3.6" transform="rotate(-64.0 97.0 19.2)" />
                    <ellipse cx="104.8" cy="35.4" rx="9.7" ry="3.6" transform="rotate(12.0 104.8 35.4)" />
                    <ellipse cx="117.6" cy="20.8" rx="12" ry="4.6" transform="rotate(-16.8 117.6 20.8)" />
                  </g>
                  <g transform="translate(300 0) scale(-1 1)">
                    <path d="M111.7 233.2A112 112 0 0 1 115.4 21.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                    <ellipse cx="104.7" cy="240.2" rx="15.0" ry="5.6" transform="rotate(-196.0 104.7 240.2)" />
                    <ellipse cx="111.4" cy="223.5" rx="15.0" ry="5.6" transform="rotate(-120.0 111.4 223.5)" />
                    <ellipse cx="80.3" cy="226.9" rx="14.5" ry="5.4" transform="rotate(-182.8 80.3 226.9)" />
                    <ellipse cx="90.6" cy="212.2" rx="14.5" ry="5.4" transform="rotate(-106.8 90.6 212.2)" />
                    <ellipse cx="59.5" cy="208.3" rx="13.9" ry="5.2" transform="rotate(-169.6 59.5 208.3)" />
                    <ellipse cx="73.0" cy="196.4" rx="13.9" ry="5.2" transform="rotate(-93.6 73.0 196.4)" />
                    <ellipse cx="43.6" cy="185.6" rx="13.4" ry="5.0" transform="rotate(-156.4 43.6 185.6)" />
                    <ellipse cx="59.4" cy="177.0" rx="13.4" ry="5.0" transform="rotate(-80.4 59.4 177.0)" />
                    <ellipse cx="33.2" cy="159.7" rx="12.9" ry="4.8" transform="rotate(-143.2 33.2 159.7)" />
                    <ellipse cx="50.6" cy="155.0" rx="12.9" ry="4.8" transform="rotate(-67.2 50.6 155.0)" />
                    <ellipse cx="29.1" cy="132.2" rx="12.4" ry="4.6" transform="rotate(-130.0 29.1 132.2)" />
                    <ellipse cx="47.1" cy="131.6" rx="12.4" ry="4.6" transform="rotate(-54.0 47.1 131.6)" />
                    <ellipse cx="31.3" cy="104.5" rx="11.9" ry="4.4" transform="rotate(-116.8 31.3 104.5)" />
                    <ellipse cx="49.0" cy="108.0" rx="11.9" ry="4.4" transform="rotate(-40.8 49.0 108.0)" />
                    <ellipse cx="39.8" cy="78.0" rx="11.3" ry="4.2" transform="rotate(-103.6 39.8 78.0)" />
                    <ellipse cx="56.2" cy="85.5" rx="11.3" ry="4.2" transform="rotate(-27.6 56.2 85.5)" />
                    <ellipse cx="54.1" cy="54.2" rx="10.8" ry="4.0" transform="rotate(-90.4 54.1 54.2)" />
                    <ellipse cx="68.4" cy="65.2" rx="10.8" ry="4.0" transform="rotate(-14.4 68.4 65.2)" />
                    <ellipse cx="73.5" cy="34.2" rx="10.3" ry="3.8" transform="rotate(-77.2 73.5 34.2)" />
                    <ellipse cx="84.9" cy="48.2" rx="10.3" ry="3.8" transform="rotate(-1.2 84.9 48.2)" />
                    <ellipse cx="97.0" cy="19.2" rx="9.7" ry="3.6" transform="rotate(-64.0 97.0 19.2)" />
                    <ellipse cx="104.8" cy="35.4" rx="9.7" ry="3.6" transform="rotate(12.0 104.8 35.4)" />
                    <ellipse cx="117.6" cy="20.8" rx="12" ry="4.6" transform="rotate(-16.8 117.6 20.8)" />
                  </g>
                </svg>
                <b className="x" style={st("position: relative; font-size: 1.06em")}>Kreativpreis</b>
                <span style={st("position: relative; font-size: .62em; margin-top: 3px")}>Talents of Magic</span>
                <span style={st("position: relative; font-size: .7em; font-weight: 700; margin-top: 2px")}>2024</span>
              </li>
              <li style={st("position: relative; display: grid; place-content: center; text-align: center; line-height: 1.15")}>
                <svg aria-hidden="true" viewBox="0 0 300 256" fill="currentColor" style={st("position: absolute; inset: 0; width: 100%; height: 100%; color: #ffd23f")}>
                  <g>
                    <path d="M111.7 233.2A112 112 0 0 1 115.4 21.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                    <ellipse cx="104.7" cy="240.2" rx="15.0" ry="5.6" transform="rotate(-196.0 104.7 240.2)" />
                    <ellipse cx="111.4" cy="223.5" rx="15.0" ry="5.6" transform="rotate(-120.0 111.4 223.5)" />
                    <ellipse cx="80.3" cy="226.9" rx="14.5" ry="5.4" transform="rotate(-182.8 80.3 226.9)" />
                    <ellipse cx="90.6" cy="212.2" rx="14.5" ry="5.4" transform="rotate(-106.8 90.6 212.2)" />
                    <ellipse cx="59.5" cy="208.3" rx="13.9" ry="5.2" transform="rotate(-169.6 59.5 208.3)" />
                    <ellipse cx="73.0" cy="196.4" rx="13.9" ry="5.2" transform="rotate(-93.6 73.0 196.4)" />
                    <ellipse cx="43.6" cy="185.6" rx="13.4" ry="5.0" transform="rotate(-156.4 43.6 185.6)" />
                    <ellipse cx="59.4" cy="177.0" rx="13.4" ry="5.0" transform="rotate(-80.4 59.4 177.0)" />
                    <ellipse cx="33.2" cy="159.7" rx="12.9" ry="4.8" transform="rotate(-143.2 33.2 159.7)" />
                    <ellipse cx="50.6" cy="155.0" rx="12.9" ry="4.8" transform="rotate(-67.2 50.6 155.0)" />
                    <ellipse cx="29.1" cy="132.2" rx="12.4" ry="4.6" transform="rotate(-130.0 29.1 132.2)" />
                    <ellipse cx="47.1" cy="131.6" rx="12.4" ry="4.6" transform="rotate(-54.0 47.1 131.6)" />
                    <ellipse cx="31.3" cy="104.5" rx="11.9" ry="4.4" transform="rotate(-116.8 31.3 104.5)" />
                    <ellipse cx="49.0" cy="108.0" rx="11.9" ry="4.4" transform="rotate(-40.8 49.0 108.0)" />
                    <ellipse cx="39.8" cy="78.0" rx="11.3" ry="4.2" transform="rotate(-103.6 39.8 78.0)" />
                    <ellipse cx="56.2" cy="85.5" rx="11.3" ry="4.2" transform="rotate(-27.6 56.2 85.5)" />
                    <ellipse cx="54.1" cy="54.2" rx="10.8" ry="4.0" transform="rotate(-90.4 54.1 54.2)" />
                    <ellipse cx="68.4" cy="65.2" rx="10.8" ry="4.0" transform="rotate(-14.4 68.4 65.2)" />
                    <ellipse cx="73.5" cy="34.2" rx="10.3" ry="3.8" transform="rotate(-77.2 73.5 34.2)" />
                    <ellipse cx="84.9" cy="48.2" rx="10.3" ry="3.8" transform="rotate(-1.2 84.9 48.2)" />
                    <ellipse cx="97.0" cy="19.2" rx="9.7" ry="3.6" transform="rotate(-64.0 97.0 19.2)" />
                    <ellipse cx="104.8" cy="35.4" rx="9.7" ry="3.6" transform="rotate(12.0 104.8 35.4)" />
                    <ellipse cx="117.6" cy="20.8" rx="12" ry="4.6" transform="rotate(-16.8 117.6 20.8)" />
                  </g>
                  <g transform="translate(300 0) scale(-1 1)">
                    <path d="M111.7 233.2A112 112 0 0 1 115.4 21.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                    <ellipse cx="104.7" cy="240.2" rx="15.0" ry="5.6" transform="rotate(-196.0 104.7 240.2)" />
                    <ellipse cx="111.4" cy="223.5" rx="15.0" ry="5.6" transform="rotate(-120.0 111.4 223.5)" />
                    <ellipse cx="80.3" cy="226.9" rx="14.5" ry="5.4" transform="rotate(-182.8 80.3 226.9)" />
                    <ellipse cx="90.6" cy="212.2" rx="14.5" ry="5.4" transform="rotate(-106.8 90.6 212.2)" />
                    <ellipse cx="59.5" cy="208.3" rx="13.9" ry="5.2" transform="rotate(-169.6 59.5 208.3)" />
                    <ellipse cx="73.0" cy="196.4" rx="13.9" ry="5.2" transform="rotate(-93.6 73.0 196.4)" />
                    <ellipse cx="43.6" cy="185.6" rx="13.4" ry="5.0" transform="rotate(-156.4 43.6 185.6)" />
                    <ellipse cx="59.4" cy="177.0" rx="13.4" ry="5.0" transform="rotate(-80.4 59.4 177.0)" />
                    <ellipse cx="33.2" cy="159.7" rx="12.9" ry="4.8" transform="rotate(-143.2 33.2 159.7)" />
                    <ellipse cx="50.6" cy="155.0" rx="12.9" ry="4.8" transform="rotate(-67.2 50.6 155.0)" />
                    <ellipse cx="29.1" cy="132.2" rx="12.4" ry="4.6" transform="rotate(-130.0 29.1 132.2)" />
                    <ellipse cx="47.1" cy="131.6" rx="12.4" ry="4.6" transform="rotate(-54.0 47.1 131.6)" />
                    <ellipse cx="31.3" cy="104.5" rx="11.9" ry="4.4" transform="rotate(-116.8 31.3 104.5)" />
                    <ellipse cx="49.0" cy="108.0" rx="11.9" ry="4.4" transform="rotate(-40.8 49.0 108.0)" />
                    <ellipse cx="39.8" cy="78.0" rx="11.3" ry="4.2" transform="rotate(-103.6 39.8 78.0)" />
                    <ellipse cx="56.2" cy="85.5" rx="11.3" ry="4.2" transform="rotate(-27.6 56.2 85.5)" />
                    <ellipse cx="54.1" cy="54.2" rx="10.8" ry="4.0" transform="rotate(-90.4 54.1 54.2)" />
                    <ellipse cx="68.4" cy="65.2" rx="10.8" ry="4.0" transform="rotate(-14.4 68.4 65.2)" />
                    <ellipse cx="73.5" cy="34.2" rx="10.3" ry="3.8" transform="rotate(-77.2 73.5 34.2)" />
                    <ellipse cx="84.9" cy="48.2" rx="10.3" ry="3.8" transform="rotate(-1.2 84.9 48.2)" />
                    <ellipse cx="97.0" cy="19.2" rx="9.7" ry="3.6" transform="rotate(-64.0 97.0 19.2)" />
                    <ellipse cx="104.8" cy="35.4" rx="9.7" ry="3.6" transform="rotate(12.0 104.8 35.4)" />
                    <ellipse cx="117.6" cy="20.8" rx="12" ry="4.6" transform="rotate(-16.8 117.6 20.8)" />
                  </g>
                </svg>
                <b className="x" style={st("position: relative; font-size: 1.06em")}>2× Finalist</b>
                <span style={st("position: relative; font-size: .62em; margin-top: 3px")}>TV-Talentshows</span>
                <span style={st("position: relative; font-size: .7em; font-weight: 700; margin-top: 2px")}>2023 · 2024</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section id="kurz" style={st("padding-bottom: clamp(80px, 10vw, 150px); padding-top: clamp(56px, 7vw, 110px)")}>
        <div className="w" style={st("display: flex; flex-wrap: wrap; gap: clamp(32px, 6vw, 96px)")}>
          <div className="rv" style={st("flex: 7 1 440px; min-width: 0")}>
            <p className="e" style={st("color: #111")}>Kurz gesagt</p>
            <h2 className="h" style={st("margin-top: 16px; font-size: clamp(2.1rem, 4.4vw, 3.8rem)")}>Zauberer für Eventagenturen und Planer: verlässlich buchbar</h2>
            <p style={st("margin: 24px 0 0; max-width: 36em; font-size: 1.15rem")}>
              Emilian Leber arbeitet mit Eventagenturen, Hochzeitsplanern und Locations zusammen. Agenturen buchen ihn als Showact für Firmenfeiern, Galas und Hochzeiten in ganz Deutschland.
            </p>
            <p style={st("margin: 16px 0 0; max-width: 36em")}>
              Für Planer zählt Verlässlichkeit. Deshalb gibt es feste Formate, klare Längen und einen Ansprechpartner im Büro Emilian Leber. Absprachen zu Ablauf, Raum und Technik laufen direkt mit Ihnen, nicht mit Ihrem Kunden.
            </p>
          </div>
          {" "}
          <dl className="rv" style={st("flex: 5 1 340px; margin: 0; align-self: stretch; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr)); align-content: space-between; gap: clamp(22px, 2.6vw, 36px) 24px; padding: clamp(26px, 3vw, 44px); border-radius: 24px; background: #111; color: #fff")}>
            <div>
              <dt className="e" style={st("color: #ffd23f")}>Für</dt>
              <dd className="x" style={st("margin: 8px 0 0; font-size: clamp(1.35rem, 1.9vw, 1.75rem); line-height: 1.08")}>Agenturen, Planer, Locations</dd>
            </div>
            <div>
              <dt className="e" style={st("color: #ffd23f")}>Formate</dt>
              <dd className="x" style={st("margin: 8px 0 0; font-size: clamp(1.35rem, 1.9vw, 1.75rem); line-height: 1.08")}>Close-up, Bühnenshow, Magic Dinner</dd>
            </div>
            <div>
              <dt className="e" style={st("color: #ffd23f")}>Show</dt>
              <dd className="x" style={st("margin: 8px 0 0; font-size: clamp(1.35rem, 1.9vw, 1.75rem); line-height: 1.08")}>15, 30 oder 45 Minuten</dd>
            </div>
            <div>
              <dt className="e" style={st("color: #ffd23f")}>Ansprechpartner</dt>
              <dd className="x" style={st("margin: 8px 0 0; font-size: clamp(1.35rem, 1.9vw, 1.75rem); line-height: 1.08")}>Büro Emilian Leber</dd>
            </div>
            <div>
              <dt className="e" style={st("color: #ffd23f")}>Wo</dt>
              <dd className="x" style={st("margin: 8px 0 0; font-size: clamp(1.35rem, 1.9vw, 1.75rem); line-height: 1.08")}>Bayern und deutschlandweit</dd>
            </div>
            <div>
              <dt className="e" style={st("color: #ffd23f")}>Bewertung</dt>
              <dd className="x" style={st("margin: 8px 0 0; font-size: clamp(1.35rem, 1.9vw, 1.75rem); line-height: 1.08")}>5,0 Sterne bei Google</dd>
            </div>
          </dl>
        </div>
      </section>
      <section id="worum" style={st("padding-bottom: clamp(80px, 10vw, 150px)")}>
        <div className="w">
          <div className="kap rv">
            <span>01</span>
            <span>Worum es geht</span>
          </div>
          {" "}
          <div style={st("display: flex; flex-wrap: wrap; gap: clamp(24px, 5vw, 80px); align-items: flex-end; margin-top: clamp(28px, 4vw, 56px)")}>
            <h2 className="x rv" style={st("flex: 7 1 420px; font-size: clamp(3rem, 8.4vw, 8.4rem); color: #111")}>Planbar von der ersten Mail an</h2>
            {" "}
            <p className="rv" style={st("flex: 4 1 300px; margin: 0; max-width: 26em; font-size: 1.2rem")}>
              Sie brauchen einen Programmpunkt, der sicher funktioniert und Ihrem Kunden keine Arbeit macht.
            </p>
          </div>
          {" "}
          <ol style={st("list-style: none; margin: clamp(40px, 5vw, 72px) 0 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr)); gap: clamp(16px, 2vw, 24px)")}>
            <li className="rv" style={st("background: #fff; color: #111; border-radius: 18px; padding: clamp(24px, 3vw, 40px); min-height: 280px; display: flex; flex-direction: column; justify-content: space-between; gap: 40px")}>
              <span className="x" style={st("font-size: clamp(4rem, 7vw, 6.6rem); color: #111")}>1</span>
              <span style={st("display: block")}>
                <p style={st("margin: 0; font-size: 17px")}>
                  <b>Feste Formate.</b>
                  {" Close-up, Bühnenshow in drei Längen und das Magic Dinner."}
                </p>
              </span>
            </li>
            <li className="rv" style={st("background: #111; color: #fff; border-radius: 18px; padding: clamp(24px, 3vw, 40px); min-height: 280px; display: flex; flex-direction: column; justify-content: space-between; gap: 40px")}>
              <span className="x" style={st("font-size: clamp(4rem, 7vw, 6.6rem); color: #ffd23f")}>2</span>
              <span style={st("display: block")}>
                <p style={st("margin: 0; font-size: 17px")}>
                  <b>Ein Ansprechpartner.</b>
                  {" Das Büro Emilian Leber klärt Ablauf und Technik direkt mit Ihnen."}
                </p>
              </span>
            </li>
            <li className="rv" style={st("background: #111; color: #fff; border-radius: 18px; padding: clamp(24px, 3vw, 40px); min-height: 280px; display: flex; flex-direction: column; justify-content: space-between; gap: 40px")}>
              <span className="x" style={st("font-size: clamp(4rem, 7vw, 6.6rem); color: #ffd23f")}>3</span>
              <span style={st("display: block")}>
                <p style={st("margin: 0; font-size: 17px")}>
                  <b>Belegbar.</b>
                  {" TV-Auftritte, Auszeichnungen und Bewertungen für Ihre Präsentation."}
                </p>
              </span>
            </li>
          </ol>
        </div>
      </section>
      <section id="angebot" style={st("background: #111; color: #fff; padding: clamp(64px, 8vw, 120px) 0 clamp(72px, 9vw, 130px)")}>
        <div className="w">
          <div className="kap rv">
            <span>02</span>
            <span>Formate</span>
          </div>
          {" "}
          <div style={st("display: flex; flex-wrap: wrap; gap: clamp(28px, 5vw, 72px); margin-top: clamp(28px, 4vw, 56px)")}>
            <div style={st("flex: 7 1 460px; min-width: 0")}>
              <h2 className="x rv" style={st("font-size: clamp(3rem, 7.4vw, 7.4rem); color: #ffd23f")}>Am Tisch, auf der Bühne oder beides</h2>
              {" "}
              <div style={st("margin-top: clamp(28px, 4vw, 48px); display: flex; flex-direction: column; gap: 10px")}>
                <div className="pk rv">
                  <h3 className="h" style={st("font-size: 1.6rem")}>Close-up</h3>
                  <p style={st("margin: 0; font-weight: 700; color: #ffd23f")}>Dauer nach Gästezahl</p>
                  <p style={st("margin: 0; font-size: 17px")}>Emilian geht von Tisch zu Tisch und von Gruppe zu Gruppe. Ohne Bühne, ohne Technik.</p>
                </div>
                {" "}
                <div className="pk rv">
                  <h3 className="h" style={st("font-size: 1.6rem")}>Bühnenshow</h3>
                  <p style={st("margin: 0; font-weight: 700; color: #ffd23f")}>15, 30 oder 45 Minuten</p>
                  <p style={st("margin: 0; font-size: 17px")}>Ein fester Programmpunkt für alle im Raum. Gäste dürfen mit auf die Bühne, niemand muss.</p>
                </div>
                {" "}
                <div className="pk rv">
                  <h3 className="h" style={st("font-size: 1.6rem")}>Beides</h3>
                  <p style={st("margin: 0; font-weight: 700; color: #ffd23f")}>Close-up und Show</p>
                  <p style={st("margin: 0; font-size: 17px")}>Erst im Kleinen beim Empfang, später das Finale für alle. So bekommt jeder etwas mit.</p>
                </div>
              </div>
              {" "}
              <a className="b rv" href="#anfrage" style={st("margin-top: 32px; background: #ffd23f; color: #111")}>
                Termin anfragen
                <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18">
                  <path d="M4 10h11M10.5 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" />
                </svg>
              </a>
            </div>
            {" "}
            <div className="zv rv" style={st("flex: 4 1 300px; min-height: 360px; border-radius: 18px; overflow: hidden")}>
              <img src="/b27/firma.jpg" alt="Emilian Leber auf der Bühne neben einem Gast, der an einem Tisch sitzt" style={st("display: block; width: 100%; height: 100%; object-fit: cover; object-position: 50% 20%")} />
            </div>
          </div>
        </div>
      </section>
      <Section />
      <section id="stimmen" style={st("background: #111; color: #fff; padding: clamp(72px, 9vw, 130px) 0")}>
        <div className="w">
          <div className="kap rv">
            <span>03</span>
            <span>Stimmen</span>
          </div>
          {" "}
          <div className="rv" style={st("margin-top: clamp(28px, 4vw, 56px); display: flex; flex-wrap: wrap; gap: 20px 48px; align-items: center; justify-content: space-between")}>
            <h2 className="h" style={st("font-size: clamp(2rem, 4.2vw, 3.6rem); max-width: 14em")}>Was Gastgeber nach dem Abend schreiben.</h2>
            {" "}
            <div style={st("display: flex; align-items: center; gap: 14px")}>
              <svg role="img" aria-label="Google" viewBox="0 0 48 48" width="38" height="38" style={st("flex: none")}>
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
              </svg>
              <div>
                <div style={st("display: flex; align-items: center; gap: 8px")}>
                  <span className="h" style={st("font-size: 1.8rem")}>5,0</span>
                  <svg role="img" aria-label="5 von 5 Sternen" viewBox="0 0 120 24" width="95" height="19" style={st("flex: none")}>
                    <path fill="#FBBC05" transform="translate(0 0)" d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
                    <path fill="#FBBC05" transform="translate(24 0)" d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
                    <path fill="#FBBC05" transform="translate(48 0)" d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
                    <path fill="#FBBC05" transform="translate(72 0)" d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
                    <path fill="#FBBC05" transform="translate(96 0)" d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
                  </svg>
                </div>
                <p className="m" style={st("margin: 4px 0 0; font-size: 15px")}>Sterne bei Google</p>
              </div>
            </div>
          </div>
          {" "}
          <div style={st("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr)); gap: clamp(16px, 2vw, 24px); margin-top: clamp(32px, 4vw, 56px); color: #111")}>
            <figure className="rc rv" style={st("margin: 0; padding: 26px")}>
              <div style={st("display: flex; align-items: center; gap: 12px")}>
                <span aria-hidden="true" style={st("flex: none; width: 46px; height: 46px; border-radius: 50%; background: #111; color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 700")}>
                  C
                </span>
                <figcaption style={st("flex: 1; min-width: 0")}>
                  <span style={st("display: block; font-weight: 700; line-height: 1.25")}>Christian Schürmann</span>
                  <span className="m" style={st("display: block; font-size: 15px")}>20er-Jahre-Party auf der Donau</span>
                </figcaption>
                <svg role="img" aria-label="Google" viewBox="0 0 48 48" width="22" height="22" style={st("flex: none")}>
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                </svg>
              </div>
              {" "}
              <div style={st("margin-top: 16px")}>
                <svg role="img" aria-label="5 von 5 Sternen" viewBox="0 0 120 24" width="95" height="19" style={st("flex: none")}>
                  <path fill="#FBBC05" transform="translate(0 0)" d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
                  <path fill="#FBBC05" transform="translate(24 0)" d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
                  <path fill="#FBBC05" transform="translate(48 0)" d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
                  <path fill="#FBBC05" transform="translate(72 0)" d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
                  <path fill="#FBBC05" transform="translate(96 0)" d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
                </svg>
              </div>
              {" "}
              <blockquote style={st("margin: 10px 0 0; font-size: 17px")}>
                Mit seinen beeindruckenden Kartentricks und anderen kleinen Zaubereien hat er die Gäste an den Tischen immer wieder überrascht und begeistert. Besonders schön war, wie er alle aktiv in seine Tricks eingebunden hat.
              </blockquote>
            </figure>
            {" "}
            <figure className="rc rv" style={st("margin: 0; padding: 26px")}>
              <div style={st("display: flex; align-items: center; gap: 12px")}>
                <span aria-hidden="true" style={st("flex: none; width: 46px; height: 46px; border-radius: 50%; background: #111; color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 700")}>
                  M
                </span>
                <figcaption style={st("flex: 1; min-width: 0")}>
                  <span style={st("display: block; font-weight: 700; line-height: 1.25")}>Martina Senftl</span>
                  <span className="m" style={st("display: block; font-size: 15px")}>Google-Rezension</span>
                </figcaption>
                <svg role="img" aria-label="Google" viewBox="0 0 48 48" width="22" height="22" style={st("flex: none")}>
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                </svg>
              </div>
              {" "}
              <div style={st("margin-top: 16px")}>
                <svg role="img" aria-label="5 von 5 Sternen" viewBox="0 0 120 24" width="95" height="19" style={st("flex: none")}>
                  <path fill="#FBBC05" transform="translate(0 0)" d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
                  <path fill="#FBBC05" transform="translate(24 0)" d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
                  <path fill="#FBBC05" transform="translate(48 0)" d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
                  <path fill="#FBBC05" transform="translate(72 0)" d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
                  <path fill="#FBBC05" transform="translate(96 0)" d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
                </svg>
              </div>
              {" "}
              <blockquote style={st("margin: 10px 0 0; font-size: 17px")}>
                Sympathischer junger Mann, der sich nicht selbst, sondern seine Zauberkunst in den Mittelpunkt stellt. Abwicklung des Auftrages sehr professionell. Gerne wieder!
              </blockquote>
            </figure>
            {" "}
            <figure className="rc rv" style={st("margin: 0; padding: 26px")}>
              <div style={st("display: flex; align-items: center; gap: 12px")}>
                <span aria-hidden="true" style={st("flex: none; width: 46px; height: 46px; border-radius: 50%; background: #111; color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 700")}>
                  P
                </span>
                <figcaption style={st("flex: 1; min-width: 0")}>
                  <span style={st("display: block; font-weight: 700; line-height: 1.25")}>Pruitti</span>
                  <span className="m" style={st("display: block; font-size: 15px")}>Bühnenshow, großer Geburtstag</span>
                </figcaption>
                <svg role="img" aria-label="Google" viewBox="0 0 48 48" width="22" height="22" style={st("flex: none")}>
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                </svg>
              </div>
              {" "}
              <div style={st("margin-top: 16px")}>
                <svg role="img" aria-label="5 von 5 Sternen" viewBox="0 0 120 24" width="95" height="19" style={st("flex: none")}>
                  <path fill="#FBBC05" transform="translate(0 0)" d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
                  <path fill="#FBBC05" transform="translate(24 0)" d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
                  <path fill="#FBBC05" transform="translate(48 0)" d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
                  <path fill="#FBBC05" transform="translate(72 0)" d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
                  <path fill="#FBBC05" transform="translate(96 0)" d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
                </svg>
              </div>
              {" "}
              <blockquote style={st("margin: 10px 0 0; font-size: 17px")}>
                Sein Auftreten war der Wahnsinn. Er hat mit seiner lustigen Art die Gäste direkt in der ersten Minute begeistert. Die Leute waren fasziniert von der Show.
              </blockquote>
            </figure>
          </div>
        </div>
      </section>
      <Kuenstler2 nr="04" />
      <Buchung2 nr="05" />
      <section id="region" style={st("padding-bottom: clamp(80px, 10vw, 150px)")}>
        <div className="w">
          <div className="kap rv">
            <span>06</span>
            <span>Region</span>
          </div>
          {" "}
          <div style={st("display: flex; flex-wrap: wrap; gap: clamp(24px, 5vw, 80px); align-items: flex-end; margin-top: clamp(28px, 4vw, 56px)")}>
            <h2 className="x rv" style={st("flex: 7 1 420px; font-size: clamp(3rem, 8.4vw, 8.4rem); color: #111")}>Unterwegs in ganz Deutschland</h2>
            {" "}
            <p className="rv" style={st("flex: 4 1 300px; margin: 0; max-width: 26em; font-size: 1.15rem")}>
              Emilian tritt deutschlandweit auf, der Schwerpunkt liegt in Bayern.
            </p>
          </div>
          {" "}
          <ul className="rv" style={st("list-style: none; margin: clamp(32px, 4vw, 56px) 0 0; padding: 0; display: flex; flex-wrap: wrap; gap: 10px")}>
            <li className="h" style={st("display: inline-flex; align-items: center; min-height: 52px; padding: 0 22px; border: 2px solid #111; border-radius: 999px; font-size: 1.25rem")}>
              Regensburg
            </li>
            <li className="h" style={st("display: inline-flex; align-items: center; min-height: 52px; padding: 0 22px; border: 2px solid #111; border-radius: 999px; font-size: 1.25rem")}>
              München
            </li>
            <li className="h" style={st("display: inline-flex; align-items: center; min-height: 52px; padding: 0 22px; border: 2px solid #111; border-radius: 999px; font-size: 1.25rem")}>
              Nürnberg
            </li>
            <li className="h" style={st("display: inline-flex; align-items: center; min-height: 52px; padding: 0 22px; border: 2px solid #111; border-radius: 999px; font-size: 1.25rem")}>
              Augsburg
            </li>
            <li className="h" style={st("display: inline-flex; align-items: center; min-height: 52px; padding: 0 22px; border: 2px solid #111; border-radius: 999px; font-size: 1.25rem")}>
              Ingolstadt
            </li>
            <li className="h" style={st("display: inline-flex; align-items: center; min-height: 52px; padding: 0 22px; border: 2px solid #111; border-radius: 999px; font-size: 1.25rem")}>
              Landshut
            </li>
            <li className="h" style={st("display: inline-flex; align-items: center; min-height: 52px; padding: 0 22px; border: 2px solid #111; border-radius: 999px; font-size: 1.25rem")}>
              Passau
            </li>
            <li className="h" style={st("display: inline-flex; align-items: center; min-height: 52px; padding: 0 22px; border: 2px solid #111; border-radius: 999px; font-size: 1.25rem")}>
              Straubing
            </li>
            <li className="h" style={st("display: inline-flex; align-items: center; min-height: 52px; padding: 0 22px; border: 2px solid #111; border-radius: 999px; font-size: 1.25rem")}>
              Würzburg
            </li>
            <li className="h" style={st("display: inline-flex; align-items: center; min-height: 52px; padding: 0 22px; border: 2px solid #111; border-radius: 999px; font-size: 1.25rem")}>
              Bamberg
            </li>
            <li className="h" style={st("display: inline-flex; align-items: center; min-height: 52px; padding: 0 22px; border: 2px solid #111; border-radius: 999px; font-size: 1.25rem")}>
              Amberg
            </li>
            <li className="h" style={st("display: inline-flex; align-items: center; min-height: 52px; padding: 0 22px; border: 2px solid #111; border-radius: 999px; font-size: 1.25rem")}>
              Deggendorf
            </li>
          </ul>
        </div>
      </section>
      <section id="fragen" style={st("padding-bottom: clamp(80px, 10vw, 150px)")}>
        <div className="w" style={st("margin-bottom: clamp(28px, 4vw, 56px)")}>
          <div className="kap rv">
            <span>07</span>
            <span>Häufige Fragen</span>
          </div>
        </div>
        {" "}
        <div className="w" style={st("display: flex; flex-wrap: wrap; gap: clamp(28px, 5vw, 80px)")}>
          <div className="rv" style={st("flex: 4 1 300px")}>
            <h2 className="h" style={st("font-size: clamp(2.1rem, 4.6vw, 3.9rem)")}>Gut zu wissen.</h2>
            <p style={st("margin: 18px 0 0; max-width: 24em")}>Etwas anderes auf dem Herzen? Im Erstgespräch ist Zeit für jede Frage.</p>
          </div>
          {" "}
          <div className="rv" style={st("flex: 7 1 420px; display: flex; flex-direction: column; gap: 10px")}>
            <details>
              <summary className="h" style={st("display: flex; align-items: center; justify-content: space-between; gap: 20px; min-height: 76px; font-size: 1.35rem")}>
                Wie läuft die Zusammenarbeit mit Agenturen?
                <svg className="pl" aria-hidden="true" viewBox="0 0 20 20" width="22" height="22" style={st("flex: none")}>
                  <path d="M10 3v14M3 10h14" stroke="#111" strokeWidth="2.4" />
                </svg>
              </summary>
              <p style={st("margin: 0; padding: 0 40px 24px 0; max-width: 38em")}>
                Sie schicken Datum, Ort und Anlass. Das Büro Emilian Leber meldet sich mit Verfügbarkeit und einem Angebot, das Sie an Ihren Kunden weitergeben können.
              </p>
            </details>
            {" "}
            <details>
              <summary className="h" style={st("display: flex; align-items: center; justify-content: space-between; gap: 20px; min-height: 76px; font-size: 1.35rem")}>
                Braucht Emilian eine Bühne?
                <svg className="pl" aria-hidden="true" viewBox="0 0 20 20" width="22" height="22" style={st("flex: none")}>
                  <path d="M10 3v14M3 10h14" stroke="#111" strokeWidth="2.4" />
                </svg>
              </summary>
              <p style={st("margin: 0; padding: 0 40px 24px 0; max-width: 38em")}>
                Für Close-up braucht er nichts, er zaubert direkt an den Tischen. Für die Bühnenshow reichen ein Mikrofon und ein paar Meter Platz, den jeder gut sieht.
              </p>
            </details>
            {" "}
            <details>
              <summary className="h" style={st("display: flex; align-items: center; justify-content: space-between; gap: 20px; min-height: 76px; font-size: 1.35rem")}>
                Was kostet ein Zauberer?
                <svg className="pl" aria-hidden="true" viewBox="0 0 20 20" width="22" height="22" style={st("flex: none")}>
                  <path d="M10 3v14M3 10h14" stroke="#111" strokeWidth="2.4" />
                </svg>
              </summary>
              <p style={st("margin: 0; padding: 0 40px 24px 0; max-width: 38em")}>
                Das hängt von Format, Dauer und Anfahrt ab. Nach dem Erstgespräch gibt es ein schriftliches Angebot mit festem Preis.
              </p>
            </details>
            {" "}
            <details>
              <summary className="h" style={st("display: flex; align-items: center; justify-content: space-between; gap: 20px; min-height: 76px; font-size: 1.35rem")}>
                Gibt es Material für die Kundenpräsentation?
                <svg className="pl" aria-hidden="true" viewBox="0 0 20 20" width="22" height="22" style={st("flex: none")}>
                  <path d="M10 3v14M3 10h14" stroke="#111" strokeWidth="2.4" />
                </svg>
              </summary>
              <p style={st("margin: 0; padding: 0 40px 24px 0; max-width: 38em")}>Ja: Fotos, den TV-Beitrag und eine Kurzbeschreibung der Formate.</p>
            </details>
            {" "}
            <details>
              <summary className="h" style={st("display: flex; align-items: center; justify-content: space-between; gap: 20px; min-height: 76px; font-size: 1.35rem")}>
                Kann das Magic Dinner in einer Location stattfinden?
                <svg className="pl" aria-hidden="true" viewBox="0 0 20 20" width="22" height="22" style={st("flex: none")}>
                  <path d="M10 3v14M3 10h14" stroke="#111" strokeWidth="2.4" />
                </svg>
              </summary>
              <p style={st("margin: 0; padding: 0 40px 24px 0; max-width: 38em")}>
                {"Ja. Der Abend ist im Restaurant Wald & Wiese erprobt und lässt sich auf andere Häuser übertragen."}
              </p>
            </details>
          </div>
        </div>
      </section>
      <Tape2 />
      <Div />
      <Anfrage nr="08" titel="Showact für Ihr Projekt?" text="Für Agenturen und Planer: Ein paar Angaben reichen. Das Büro Emilian Leber meldet sich mit Verfügbarkeit und Angebot." anlass="Restaurant oder Agentur" />
    </Seite>
  );
}
