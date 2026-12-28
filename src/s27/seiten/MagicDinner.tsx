import { Link } from "react-router-dom";
import Seite from "@/s27/Seite";
import { st } from "@/s27/st";
import Anfrage from "@/s27/Anfrage";
import Buchung2 from "@/s27/teile/Buchung2";
import Div from "@/s27/teile/Div";
import Kuenstler2 from "@/s27/teile/Kuenstler2";
import Tape2 from "@/s27/teile/Tape2";

export default function MagicDinner() {
  return (
    <Seite pfad="/magic-dinner" farbe="#111">
      <section id="top" style={st("padding: 10px clamp(8px, 1.4vw, 20px) 0")}>
        <div className="hp hu" style={st("position: relative; background: #0a0c22; color: #fff; border-radius: 28px; overflow: hidden")}>
          <img className="hbg" src="/b27/dinnerraum.jpg" alt="Emilian Leber steht beim Magic Dinner zwischen den Tischen, die Gäste schauen ihm zu" style={st("--hl:26%;--hw:100%;--hp:50% 30%;--hpm:35% 30%")} />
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
            <h1 className="x" style={st("font-size: clamp(3rem, 5.9vw, 6.2rem); line-height: 1.02")}>
              <span style={st("display: block; font-size: .4em; line-height: 1; letter-spacing: .01em; margin-bottom: .55em")}>Emilian Leber</span>
              <span style={st("display: block; color: #ffd23f")}>{"Magic Dinner im Wald & Wiese."}</span>
            </h1>
            {" "}
            <p style={st("margin: 22px 0 0; max-width: 26em; font-size: clamp(1.05rem, 1.3vw, 1.2rem)")}>
              Drei Gänge, dazwischen Zauberei direkt am Tisch. Nächster Termin mit freien Plätzen: 27. Februar 2027. Der 20. Februar ist ausverkauft.
            </p>
            {" "}
            <div style={st("display: flex; flex-wrap: wrap; align-items: center; gap: 12px; margin-top: 28px")}>
              <Link className="b" to="/tickets" style={st("background: #ffd23f; color: #111")}>
                Karten sichern
                <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18">
                  <path d="M4 10h11M10.5 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" />
                </svg>
              </Link>
              {" "}
              <a className="b" href="#angebot" style={st("border: 2px solid #fff; color: #fff")}>Für Restaurants</a>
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
      <section id="termine" style={st("padding-bottom: clamp(80px, 10vw, 150px); padding-top: clamp(56px, 7vw, 110px)")}>
        <div className="w">
          <div className="kap rv">
            <span>01</span>
            <span>Termine</span>
          </div>
          {" "}
          <ol style={st("list-style: none; margin: clamp(28px, 4vw, 56px) 0 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(340px, 100%), 1fr)); gap: clamp(16px, 2vw, 24px)")}>
            <li className="rv" style={st("background: #ffd23f; color: #111; border-radius: 18px; padding: clamp(24px, 3vw, 40px); display: flex; flex-direction: column; gap: 28px")}>
              <div style={st("display: flex; justify-content: space-between; gap: 16px; align-items: baseline")}>
                <p className="e">Samstag</p>
                <p className="e">{"Wald & Wiese"}</p>
              </div>
              <p className="x" style={st("font-size: clamp(4.6rem, 10vw, 9.6rem)")}>20.02.</p>
              <div style={st("display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px")}>
                <p style={st("margin: 0; font-weight: 700")}>Februar 2027 · 89,90 € pro Person</p>
                <p className="x" style={st("margin: 0; font-size: 1.5rem")}>Ausverkauft</p>
              </div>
            </li>
            <li className="rv" style={st("background: #ffd23f; color: #111; border-radius: 18px; padding: clamp(24px, 3vw, 40px); display: flex; flex-direction: column; gap: 28px")}>
              <div style={st("display: flex; justify-content: space-between; gap: 16px; align-items: baseline")}>
                <p className="e">Samstag</p>
                <p className="e">{"Wald & Wiese"}</p>
              </div>
              <p className="x" style={st("font-size: clamp(4.6rem, 10vw, 9.6rem)")}>27.02.</p>
              <div style={st("display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px")}>
                <p style={st("margin: 0; font-weight: 700")}>Februar 2027 · 89,90 € pro Person</p>
                <Link className="b" to="/tickets/magic-dinner-regensburg-sinzing-2027-02-27" style={st("background: #111; color: #fff")}>
                  Karten sichern
                  <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18">
                    <path d="M4 10h11M10.5 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" />
                  </svg>
                </Link>
              </div>
            </li>
          </ol>
        </div>
      </section>
      <section id="kurz" style={st("padding-bottom: clamp(80px, 10vw, 150px)")}>
        <div className="w" style={st("display: flex; flex-wrap: wrap; gap: clamp(32px, 6vw, 96px)")}>
          <div className="rv" style={st("flex: 7 1 440px; min-width: 0")}>
            <p className="e" style={st("color: #111")}>Kurz gesagt</p>
            <h2 className="h" style={st("margin-top: 16px; font-size: clamp(2.1rem, 4.4vw, 3.8rem)")}>
              Magic Dinner in Regensburg: Menü und Zaubershow an einem Abend
            </h2>
            <p style={st("margin: 24px 0 0; max-width: 36em; font-size: 1.15rem")}>
              {"Das Magic Dinner ist der eigene Abend von Zauberer Emilian Leber im Restaurant Wald & Wiese. Es gibt ein Menü in drei Gängen, dazwischen Zauberei direkt am Tisch und für den ganzen Raum."}
            </p>
            <p style={st("margin: 16px 0 0; max-width: 36em")}>
              Der Abend hat bereits sechsmal in Folge stattgefunden. Er eignet sich für Paare, Freundeskreise und kleine Teams und für alle, die Emilian erst erleben möchten, bevor sie ihn für die eigene Feier buchen.
            </p>
          </div>
          {" "}
          <dl className="rv" style={st("flex: 5 1 340px; margin: 0; align-self: stretch; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr)); align-content: space-between; gap: clamp(22px, 2.6vw, 36px) 24px; padding: clamp(26px, 3vw, 44px); border-radius: 24px; background: #111; color: #fff")}>
            <div>
              <dt className="e" style={st("color: #ffd23f")}>Was</dt>
              <dd className="x" style={st("margin: 8px 0 0; font-size: clamp(1.35rem, 1.9vw, 1.75rem); line-height: 1.08")}>Menü und Zaubershow</dd>
            </div>
            <div>
              <dt className="e" style={st("color: #ffd23f")}>Gänge</dt>
              <dd className="x" style={st("margin: 8px 0 0; font-size: clamp(1.35rem, 1.9vw, 1.75rem); line-height: 1.08")}>Drei</dd>
            </div>
            <div>
              <dt className="e" style={st("color: #ffd23f")}>Ort</dt>
              <dd className="x" style={st("margin: 8px 0 0; font-size: clamp(1.35rem, 1.9vw, 1.75rem); line-height: 1.08")}>{"Restaurant Wald & Wiese"}</dd>
            </div>
            <div>
              <dt className="e" style={st("color: #ffd23f")}>Nächste Termine</dt>
              <dd className="x" style={st("margin: 8px 0 0; font-size: clamp(1.35rem, 1.9vw, 1.75rem); line-height: 1.08")}>27. Februar 2027</dd>
            </div>
            <div>
              <dt className="e" style={st("color: #ffd23f")}>Karte</dt>
              <dd className="x" style={st("margin: 8px 0 0; font-size: clamp(1.35rem, 1.9vw, 1.75rem); line-height: 1.08")}>89,90 € pro Person</dd>
            </div>
            <div>
              <dt className="e" style={st("color: #ffd23f")}>Bewertung</dt>
              <dd className="x" style={st("margin: 8px 0 0; font-size: clamp(1.35rem, 1.9vw, 1.75rem); line-height: 1.08")}>5,0 Sterne bei Google</dd>
            </div>
          </dl>
        </div>
      </section>
      <section id="ablauf" style={st("padding-bottom: clamp(80px, 10vw, 150px)")}>
        <div className="w">
          <div className="kap rv">
            <span>02</span>
            <span>Der Abend</span>
          </div>
          {" "}
          <h2 className="x rv" style={st("margin-top: clamp(28px, 4vw, 56px); font-size: clamp(3.2rem, 11.4vw, 11.4rem); color: #111")}>Ein Abend in drei Gängen</h2>
          {" "}
          <ol style={st("list-style: none; margin: clamp(36px, 5vw, 72px) 0 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr)); gap: clamp(28px, 3vw, 40px) 0")}>
            <li className="rv" style={st("padding-right: clamp(16px, 2vw, 32px)")}>
              <span className="x" style={st("display: block; font-size: clamp(3.2rem, 5.6vw, 5.4rem)")}>Start</span>
              <p style={st("margin: 14px 0 0; font-size: 17px")}>
                <b>Ankommen.</b>
                {" Platz nehmen, Getränke, die ersten Kunststücke am Tisch."}
              </p>
            </li>
            <li className="rv" style={st("padding-right: clamp(16px, 2vw, 32px)")}>
              <span className="x" style={st("display: block; font-size: clamp(3.2rem, 5.6vw, 5.4rem)")}>Gang 1</span>
              <p style={st("margin: 14px 0 0; font-size: 17px")}>
                <b>Vorspeise.</b>
                {" Danach Zauberei für den ganzen Raum."}
              </p>
            </li>
            <li className="rv" style={st("padding-right: clamp(16px, 2vw, 32px)")}>
              <span className="x" style={st("display: block; font-size: clamp(3.2rem, 5.6vw, 5.4rem)")}>Gang 2</span>
              <p style={st("margin: 14px 0 0; font-size: 17px")}>
                <b>Hauptgang.</b>
                {" Zwischen den Tellern geht es am Tisch weiter."}
              </p>
            </li>
            <li className="rv" style={st("padding-right: clamp(16px, 2vw, 32px)")}>
              <span className="x" style={st("display: block; font-size: clamp(3.2rem, 5.6vw, 5.4rem)")}>Gang 3</span>
              <p style={st("margin: 14px 0 0; font-size: 17px")}>
                <b>Dessert.</b>
                {" Zum Schluss das Finale für alle."}
              </p>
            </li>
          </ol>
          {" "}
          <p className="m" style={st("margin: 28px 0 0; font-size: 17px")}>Der genaue Ablauf kann je Termin abweichen.</p>
        </div>
      </section>
      <section id="momente" style={st("padding-bottom: clamp(80px, 10vw, 150px)")}>
        <div className="w">
          <div className="kap rv">
            <span>03</span>
            <span>Momente</span>
          </div>
          {" "}
          <h2 className="x rv" style={st("margin-top: clamp(28px, 4vw, 56px); font-size: clamp(3.2rem, 11.4vw, 11.4rem); color: #111")}>Ein Abend zum Erzählen</h2>
          {" "}
          <div style={st("display: flex; flex-direction: column; gap: clamp(40px, 6vw, 96px); margin-top: clamp(40px, 6vw, 88px)")}>
            <div className="zq rv" style={st("display: flex; flex-direction: row; align-items: center; gap: clamp(24px, 5vw, 80px)")}>
              <div className="zv" style={st("flex: 6 1 0; min-width: 0; width: 100%; aspect-ratio: 4 / 3; border-radius: 18px; overflow: hidden")}>
                <img src="/b27/ballon.jpg" alt="Emilian Leber lässt am Tisch einen roten Ballon schweben, die Gäste lachen" style={st("display: block; width: 100%; height: 100%; object-fit: cover; object-position: 62% 30%")} />
              </div>
              {" "}
              <div style={st("flex: 5 1 0; min-width: 0")}>
                <span className="x" style={st("display: block; font-size: clamp(2.4rem, 3.4vw, 3.2rem); color: #111")}>01</span>
                <h3 className="x" style={st("margin-top: 14px; font-size: clamp(2.6rem, 4.8vw, 4.6rem)")}>Erst Stille, dann Gelächter</h3>
                <p style={st("margin: 18px 0 0; max-width: 26em; font-size: 1.15rem")}>
                  Es passiert direkt an Ihrem Tisch, oft in Ihren eigenen Händen. Einen Atemzug lang sagt niemand etwas. Dann lacht der ganze Tisch.
                </p>
              </div>
            </div>
            {" "}
            <div className="zq rv" style={st("display: flex; flex-direction: row-reverse; align-items: center; gap: clamp(24px, 5vw, 80px)")}>
              <div className="zv" style={st("flex: 6 1 0; min-width: 0; width: 100%; aspect-ratio: 4 / 3; border-radius: 18px; overflow: hidden")}>
                <img src="/b27/raum.jpg" alt="Emilian Leber zaubert vor voll besetzten Tischen" style={st("display: block; width: 100%; height: 100%; object-fit: cover; object-position: 40% 35%")} />
              </div>
              {" "}
              <div style={st("flex: 5 1 0; min-width: 0")}>
                <span className="x" style={st("display: block; font-size: clamp(2.4rem, 3.4vw, 3.2rem); color: #111")}>02</span>
                <h3 className="x" style={st("margin-top: 14px; font-size: clamp(2.6rem, 4.8vw, 4.6rem)")}>Mittendrin statt davor</h3>
                <p style={st("margin: 18px 0 0; max-width: 26em; font-size: 1.15rem")}>
                  Es gibt keine weit entfernte Bühne. Emilian steht zwischen den Tischen, und jeder Platz ist ein guter Platz.
                </p>
              </div>
            </div>
            {" "}
            <div className="zq rv" style={st("display: flex; flex-direction: row; align-items: center; gap: clamp(24px, 5vw, 80px)")}>
              <div className="zv" style={st("flex: 6 1 0; min-width: 0; width: 100%; aspect-ratio: 4 / 3; border-radius: 18px; overflow: hidden")}>
                <img src="/b27/buehne.jpg" alt="Emilian Leber im weinroten Anzug neben einer lachenden Frau, die einen Zettel liest" style={st("display: block; width: 100%; height: 100%; object-fit: cover; object-position: 50% 25%")} />
              </div>
              {" "}
              <div style={st("flex: 5 1 0; min-width: 0")}>
                <span className="x" style={st("display: block; font-size: clamp(2.4rem, 3.4vw, 3.2rem); color: #111")}>03</span>
                <h3 className="x" style={st("margin-top: 14px; font-size: clamp(2.6rem, 4.8vw, 4.6rem)")}>Gesprächsstoff bis zum Dessert</h3>
                <p style={st("margin: 18px 0 0; max-width: 26em; font-size: 1.15rem")}>„Wie hat er das gemacht?“ wird zwischen den Gängen an jedem Tisch diskutiert.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="eindruecke" style={st("background: #111; color: #fff; padding: clamp(64px, 8vw, 120px) 0 clamp(72px, 9vw, 130px); overflow: clip")}>
        <div className="w" style={st("margin-bottom: clamp(24px, 3vw, 44px)")}>
          <div className="kap rv">
            <span>04</span>
            <span>Eindrücke</span>
          </div>
        </div>
        {" "}
        <div className="w">
          <h2 className="x rv" style={st("font-size: clamp(3rem, 10.4vw, 10.4rem); color: #ffd23f")}>So sieht das aus, wenn Emilian da ist</h2>
        </div>
        {" "}
        <div className="w" style={st("margin-top: clamp(28px, 4vw, 56px)")}>
          <a className="vr tv" href="https://www.youtube.com/watch?v=R0_mXGxzC9E" target="_blank" rel="noopener" aria-label="TV-Beitrag von TVA über Emilian Leber auf YouTube ansehen" style={st("position: relative; display: block; overflow: hidden; border-radius: 18px; aspect-ratio: 16 / 9; background: #0b0f3d")}>
            <img src="/b27/dinnerraum.jpg" alt="" style={st("display: block; width: 100%; height: 100%; object-fit: cover")} />
            <span aria-hidden="true" style={st("position: absolute; inset: 0; background: rgba(10,12,34,.28)")} />
            <span className="pl" aria-hidden="true" style={st("position: absolute; left: 50%; top: 50%; translate: -50% -50%; width: clamp(72px, 8vw, 112px); aspect-ratio: 1; border-radius: 50%; background: #ffd23f; color: #111; display: grid; place-items: center")}>
              <svg viewBox="0 0 20 20" width="38%" height="38%"><path d="M6 3l12 7-12 7z" fill="currentColor" /></svg>
            </span>
            <span style={st("position: absolute; left: clamp(16px, 2.4vw, 32px); bottom: clamp(14px, 2vw, 28px); background: #fff; color: #111; border-radius: 999px; padding: 10px 18px; font-weight: 700; font-size: 15px")}>
              TV-Beitrag von TVA
            </span>
          </a>
          {" "}
          <p style={st("margin: 26px 0 0; max-width: 34em")}>Der Fernsehbeitrag von TVA über Emilian Leber. Ein Klick öffnet das Video.</p>
          {" "}
          <div className="eg">
            <div className="ph zv" style={st("aspect-ratio: 4 / 3; border-radius: 14px")}>
              <img src="/b27/portrait.jpg" alt="Emilian Leber lacht und hält ein Comic-Heft in der Hand" style={st("object-position: 50% 18%")} />
            </div>
            <div className="ph zv" style={st("aspect-ratio: 4 / 3; border-radius: 14px")}>
              <img src="/b27/buehne2.jpg" alt="Emilian Leber im Scheinwerferlicht auf der Bühne" />
            </div>
            <div className="ph zv" style={st("aspect-ratio: 4 / 3; border-radius: 14px")}>
              <img src="/b27/buehne.jpg" alt="Emilian Leber im roten Sakko lacht, eine Zuschauerin liest von einem Zettel ab" />
            </div>
          </div>
        </div>
      </section>
      <section id="worum" style={st("padding-bottom: clamp(80px, 10vw, 150px); padding-top: clamp(56px, 7vw, 110px)")}>
        <div className="w">
          <div className="kap rv">
            <span>05</span>
            <span>Worum es geht</span>
          </div>
          {" "}
          <div style={st("display: flex; flex-wrap: wrap; gap: clamp(24px, 5vw, 80px); align-items: flex-end; margin-top: clamp(28px, 4vw, 56px)")}>
            <h2 className="x rv" style={st("flex: 7 1 420px; font-size: clamp(3rem, 8.4vw, 8.4rem); color: #111")}>Essen gehen und staunen</h2>
            {" "}
            <p className="rv" style={st("flex: 4 1 300px; margin: 0; max-width: 26em; font-size: 1.2rem")}>
              Emilians eigener Abend, schon sechsmal in Folge. Wer ihn buchen möchte, erlebt ihn hier zuerst selbst.
            </p>
          </div>
          {" "}
          <ol style={st("list-style: none; margin: clamp(40px, 5vw, 72px) 0 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr)); gap: clamp(16px, 2vw, 24px)")}>
            <li className="rv" style={st("background: #fff; color: #111; border-radius: 18px; padding: clamp(24px, 3vw, 40px); min-height: 280px; display: flex; flex-direction: column; justify-content: space-between; gap: 40px")}>
              <span className="x" style={st("font-size: clamp(4rem, 7vw, 6.6rem); color: #111")}>1</span>
              <span style={st("display: block")}>
                <p style={st("margin: 0; font-size: 17px")}>
                  <b>Drei Gänge.</b>
                  {" Ein Menü, kein Buffet. Sie sitzen, essen und werden unterhalten."}
                </p>
              </span>
            </li>
            <li className="rv" style={st("background: #111; color: #fff; border-radius: 18px; padding: clamp(24px, 3vw, 40px); min-height: 280px; display: flex; flex-direction: column; justify-content: space-between; gap: 40px")}>
              <span className="x" style={st("font-size: clamp(4rem, 7vw, 6.6rem); color: #ffd23f")}>2</span>
              <span style={st("display: block")}>
                <p style={st("margin: 0; font-size: 17px")}>
                  <b>Zauberei am Tisch.</b>
                  {" Zwischen den Gängen kommt Emilian zu Ihnen an den Tisch."}
                </p>
              </span>
            </li>
            <li className="rv" style={st("background: #111; color: #fff; border-radius: 18px; padding: clamp(24px, 3vw, 40px); min-height: 280px; display: flex; flex-direction: column; justify-content: space-between; gap: 40px")}>
              <span className="x" style={st("font-size: clamp(4rem, 7vw, 6.6rem); color: #ffd23f")}>3</span>
              <span style={st("display: block")}>
                <p style={st("margin: 0; font-size: 17px")}>
                  <b>Ein ganzer Abend.</b>
                  {" Kein Programmpunkt am Rand, sondern der Grund, hinzugehen."}
                </p>
              </span>
            </li>
          </ol>
        </div>
      </section>
      <section id="stimmen" style={st("background: #111; color: #fff; padding: clamp(72px, 9vw, 130px) 0")}>
        <div className="w">
          <div className="kap rv">
            <span>06</span>
            <span>Stimmen</span>
          </div>
          {" "}
          <div className="rv" style={st("margin-top: clamp(28px, 4vw, 56px); display: flex; flex-wrap: wrap; gap: 20px 48px; align-items: center; justify-content: space-between")}>
            <h2 className="h" style={st("font-size: clamp(2rem, 4.2vw, 3.6rem); max-width: 14em")}>Was Gäste nach dem Abend schreiben.</h2>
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
                  <span style={st("display: block; font-weight: 700; line-height: 1.25")}>Claudi Roehrl</span>
                  <span className="m" style={st("display: block; font-size: 15px")}>Magic Dinner</span>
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
                Besonders der Wikipedia-Trick war einfach unglaublich, so etwas haben wir noch nie gesehen!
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
      <section id="angebot" style={st("background: #111; color: #fff; padding: clamp(64px, 8vw, 120px) 0 clamp(72px, 9vw, 130px)")}>
        <div className="w">
          <div className="kap rv">
            <span>07</span>
            <span>Für Restaurants</span>
          </div>
          {" "}
          <div style={st("display: flex; flex-wrap: wrap; gap: clamp(28px, 5vw, 72px); margin-top: clamp(28px, 4vw, 56px)")}>
            <div style={st("flex: 7 1 460px; min-width: 0")}>
              <h2 className="x rv" style={st("font-size: clamp(3rem, 7.4vw, 7.4rem); color: #ffd23f")}>Magic Dinner in Ihrem Haus</h2>
              {" "}
              <div style={st("margin-top: clamp(28px, 4vw, 48px); display: flex; flex-direction: column; gap: 10px")}>
                <div className="pk rv">
                  <h3 className="h" style={st("font-size: 1.6rem")}>Fester Ablauf</h3>
                  <p style={st("margin: 0; font-weight: 700; color: #ffd23f")}>{"Erprobt im Wald & Wiese"}</p>
                  <p style={st("margin: 0; font-size: 17px")}>Ein Abend, der schon sechsmal funktioniert hat. Küche und Service wissen, wann was passiert.</p>
                </div>
                {" "}
                <div className="pk rv">
                  <h3 className="h" style={st("font-size: 1.6rem")}>Volles Haus</h3>
                  <p style={st("margin: 0; font-weight: 700; color: #ffd23f")}>Werbung und Kartenverkauf</p>
                  <p style={st("margin: 0; font-size: 17px")}>Plakat, Texte und Kartenverkauf kommen aus einer Hand.</p>
                </div>
                {" "}
                <div className="pk rv">
                  <h3 className="h" style={st("font-size: 1.6rem")}>Ein Ansprechpartner</h3>
                  <p style={st("margin: 0; font-weight: 700; color: #ffd23f")}>Vom ersten Gespräch bis zum Abend</p>
                  <p style={st("margin: 0; font-size: 17px")}>Termin, Menü und Raum werden vorab gemeinsam festgelegt.</p>
                </div>
              </div>
              {" "}
              <a className="b rv" href="#anfrage" style={st("margin-top: 32px; background: #ffd23f; color: #111")}>
                Als Restaurant anfragen
                <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18">
                  <path d="M4 10h11M10.5 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" />
                </svg>
              </a>
            </div>
            {" "}
            <div className="zv rv" style={st("flex: 4 1 300px; min-height: 360px; border-radius: 18px; overflow: hidden")}>
              <img src="/b27/dinner.jpg" alt="Emilian Leber hält ein Heft und ein Stück Papier hoch, eine Zuschauerin lacht" style={st("display: block; width: 100%; height: 100%; object-fit: cover; object-position: 60% 30%")} />
            </div>
          </div>
        </div>
      </section>
      <Kuenstler2 nr="08" />
      <Buchung2 nr="09" />
      <section id="fragen" style={st("padding-bottom: clamp(80px, 10vw, 150px)")}>
        <div className="w" style={st("margin-bottom: clamp(28px, 4vw, 56px)")}>
          <div className="kap rv">
            <span>10</span>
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
                Was ist ein Magic Dinner?
                <svg className="pl" aria-hidden="true" viewBox="0 0 20 20" width="22" height="22" style={st("flex: none")}>
                  <path d="M10 3v14M3 10h14" stroke="#111" strokeWidth="2.4" />
                </svg>
              </summary>
              <p style={st("margin: 0; padding: 0 40px 24px 0; max-width: 38em")}>
                Ein Abend im Restaurant mit einem Menü in drei Gängen und einer Zaubershow von Emilian Leber. Gezaubert wird zwischen den Gängen, am Tisch und für den ganzen Raum.
              </p>
            </details>
            {" "}
            <details>
              <summary className="h" style={st("display: flex; align-items: center; justify-content: space-between; gap: 20px; min-height: 76px; font-size: 1.35rem")}>
                Was kostet eine Karte?
                <svg className="pl" aria-hidden="true" viewBox="0 0 20 20" width="22" height="22" style={st("flex: none")}>
                  <path d="M10 3v14M3 10h14" stroke="#111" strokeWidth="2.4" />
                </svg>
              </summary>
              <p style={st("margin: 0; padding: 0 40px 24px 0; max-width: 38em")}>89,90 € pro Person.</p>
            </details>
            {" "}
            <details>
              <summary className="h" style={st("display: flex; align-items: center; justify-content: space-between; gap: 20px; min-height: 76px; font-size: 1.35rem")}>
                Wo findet das Magic Dinner statt?
                <svg className="pl" aria-hidden="true" viewBox="0 0 20 20" width="22" height="22" style={st("flex: none")}>
                  <path d="M10 3v14M3 10h14" stroke="#111" strokeWidth="2.4" />
                </svg>
              </summary>
              <p style={st("margin: 0; padding: 0 40px 24px 0; max-width: 38em")}>{"Im Restaurant Wald & Wiese."}</p>
            </details>
            {" "}
            <details>
              <summary className="h" style={st("display: flex; align-items: center; justify-content: space-between; gap: 20px; min-height: 76px; font-size: 1.35rem")}>
                Müssen wir mitmachen?
                <svg className="pl" aria-hidden="true" viewBox="0 0 20 20" width="22" height="22" style={st("flex: none")}>
                  <path d="M10 3v14M3 10h14" stroke="#111" strokeWidth="2.4" />
                </svg>
              </summary>
              <p style={st("margin: 0; padding: 0 40px 24px 0; max-width: 38em")}>Nein. Wer Lust hat, macht mit, alle anderen schauen zu.</p>
            </details>
            {" "}
            <details>
              <summary className="h" style={st("display: flex; align-items: center; justify-content: space-between; gap: 20px; min-height: 76px; font-size: 1.35rem")}>
                Lässt sich das Magic Dinner privat buchen?
                <svg className="pl" aria-hidden="true" viewBox="0 0 20 20" width="22" height="22" style={st("flex: none")}>
                  <path d="M10 3v14M3 10h14" stroke="#111" strokeWidth="2.4" />
                </svg>
              </summary>
              <p style={st("margin: 0; padding: 0 40px 24px 0; max-width: 38em")}>Ja. Das Magic Dinner gibt es auch als geschlossene Gesellschaft, zum Beispiel für eine Firmenfeier, eine Weihnachtsfeier oder einen Geburtstag: im Restaurant Wald &amp; Wiese in Sinzing oder an Ihrem eigenen Veranstaltungsort. Schreiben Sie über das Formular unten.</p>
            </details>
            {" "}
            <details>
              <summary className="h" style={st("display: flex; align-items: center; justify-content: space-between; gap: 20px; min-height: 76px; font-size: 1.35rem")}>
                Können Restaurants das Format buchen?
                <svg className="pl" aria-hidden="true" viewBox="0 0 20 20" width="22" height="22" style={st("flex: none")}>
                  <path d="M10 3v14M3 10h14" stroke="#111" strokeWidth="2.4" />
                </svg>
              </summary>
              <p style={st("margin: 0; padding: 0 40px 24px 0; max-width: 38em")}>Ja. Schreiben Sie über das Formular unten, das Büro meldet sich für ein Telefonat.</p>
            </details>
            {" "}
            <details>
              <summary className="h" style={st("display: flex; align-items: center; justify-content: space-between; gap: 20px; min-height: 76px; font-size: 1.35rem")}>
                Für wen eignet sich der Abend?
                <svg className="pl" aria-hidden="true" viewBox="0 0 20 20" width="22" height="22" style={st("flex: none")}>
                  <path d="M10 3v14M3 10h14" stroke="#111" strokeWidth="2.4" />
                </svg>
              </summary>
              <p style={st("margin: 0; padding: 0 40px 24px 0; max-width: 38em")}>
                Für Paare, Freundeskreise und kleine Teams. Und für alle, die Emilian erleben möchten, bevor sie ihn für die eigene Feier anfragen.
              </p>
            </details>
          </div>
        </div>
      </section>
      <Tape2 />
      <Div />
      <Anfrage nr="11" titel="Magic Dinner bei Ihnen?" text="Für die eigene Feier, für Restaurants und Agenturen: Ein paar Angaben reichen. Das Büro Emilian Leber meldet sich für ein kurzes Telefonat." anlass="Restaurant oder Agentur" />
    </Seite>
  );
}
