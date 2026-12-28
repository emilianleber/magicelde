import Seite from "@/s27/Seite";
import { st } from "@/s27/st";
import Anfrage from "@/s27/Anfrage";
import Div from "@/s27/teile/Div";
import Eindruecke from "@/s27/teile/Eindruecke";
import Kuenstler from "@/s27/teile/Kuenstler";

export default function Start() {
  return (
    <Seite pfad="/" farbe="#2438ff">
      <section id="top" style={st("padding: 10px clamp(8px, 1.4vw, 20px) 0")}>
        <div className="hp" style={st("position: relative; background: #0a0c22; color: #fff; border-radius: 28px; overflow: hidden")}>
          <img className="hbg" src="/b27/dinner.jpg" alt="Emilian Leber hält ein Heft und ein herausgerissenes Stück Papier hoch, eine Zuschauerin neben ihm lacht" />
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
              <span style={st("display: block; max-width: 6em; color: #ffd23f")}>Zauberer für Ihre Feier.</span>
            </h1>
            {" "}
            <p style={st("margin: 22px 0 0; max-width: 26em; font-size: clamp(1.05rem, 1.3vw, 1.2rem)")}>
              Am Tisch und auf der Bühne. Für Hochzeiten, Firmenfeste und private Feiern.
            </p>
            {" "}
            <div style={st("display: flex; flex-wrap: wrap; align-items: center; gap: 12px; margin-top: 28px")}>
              <a className="b" href="#anfrage" style={st("background: #ffd23f; color: #111")}>
                Termin anfragen
                <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18">
                  <path d="M4 10h11M10.5 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" />
                </svg>
              </a>
              {" "}
              <a className="b" href="#eindruecke" style={st("border: 2px solid #fff; color: #fff")}>
                <svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16"><path d="M5 3l12 7-12 7z" fill="currentColor" /></svg>
                Video ansehen
              </a>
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
      <section aria-label="Kunden" style={st("padding: clamp(20px, 3vw, 40px) 0 clamp(40px, 5vw, 72px);")}>
        <p className="w e" style={st("text-align: center")}>Für diese Unternehmen stand Emilian schon auf der Bühne oder am Tisch</p>
        {" "}
        <div className="lw" style={st("overflow: hidden; margin-top: 30px")}>
          <div className="lauf" style={st("display: flex; width: max-content; align-items: center; gap: clamp(48px, 6vw, 90px); padding-right: clamp(48px, 6vw, 90px)")}>
            <img src="/b27/l-sixt.png" alt="Sixt" style={st("height: 30px; width: auto; display: block; mix-blend-mode: multiply")} />
            <img src="/b27/l-sparkasse.png" alt="Sparkasse" style={st("height: 46px; width: auto; display: block; mix-blend-mode: multiply")} />
            <img src="/b27/l-strabag.png" alt="Strabag" style={st("height: 34px; width: auto; display: block; mix-blend-mode: multiply")} />
            <img src="/b27/l-vkb.png" alt="Versicherungskammer Bayern" style={st("height: 50px; width: auto; display: block; mix-blend-mode: multiply")} />
            <img src="/b27/l-norma.png" alt="Norma" style={st("height: 38px; width: auto; display: block; mix-blend-mode: multiply")} />
            <img src="/b27/l-schneider-weisse.png" alt="Schneider Weisse" style={st("height: 62px; width: auto; display: block; mix-blend-mode: multiply")} />
            <img src="/b27/l-xxxlutz.png" alt="XXXLutz" style={st("height: 30px; width: auto; display: block; mix-blend-mode: multiply")} />
            <img src="/b27/l-stadt-regensburg.png" alt="Stadt Regensburg" style={st("height: 50px; width: auto; display: block; mix-blend-mode: multiply")} />
            <img src="/b27/l-oktoberfest.png" alt="Oktoberfest München" style={st("height: 62px; width: auto; display: block; mix-blend-mode: multiply")} />
            <img src="/b27/l-waechter.png" alt="Agenturgruppe Wächter" style={st("height: 24px; width: auto; display: block; mix-blend-mode: multiply")} />
            <img src="/b27/l-sixt.png" alt="Sixt" style={st("height: 30px; width: auto; display: block; mix-blend-mode: multiply")} />
            <img src="/b27/l-sparkasse.png" alt="Sparkasse" style={st("height: 46px; width: auto; display: block; mix-blend-mode: multiply")} />
            <img src="/b27/l-strabag.png" alt="Strabag" style={st("height: 34px; width: auto; display: block; mix-blend-mode: multiply")} />
            <img src="/b27/l-vkb.png" alt="Versicherungskammer Bayern" style={st("height: 50px; width: auto; display: block; mix-blend-mode: multiply")} />
            <img src="/b27/l-norma.png" alt="Norma" style={st("height: 38px; width: auto; display: block; mix-blend-mode: multiply")} />
            <img src="/b27/l-schneider-weisse.png" alt="Schneider Weisse" style={st("height: 62px; width: auto; display: block; mix-blend-mode: multiply")} />
            <img src="/b27/l-xxxlutz.png" alt="XXXLutz" style={st("height: 30px; width: auto; display: block; mix-blend-mode: multiply")} />
            <img src="/b27/l-stadt-regensburg.png" alt="Stadt Regensburg" style={st("height: 50px; width: auto; display: block; mix-blend-mode: multiply")} />
            <img src="/b27/l-oktoberfest.png" alt="Oktoberfest München" style={st("height: 62px; width: auto; display: block; mix-blend-mode: multiply")} />
            <img src="/b27/l-waechter.png" alt="Agenturgruppe Wächter" style={st("height: 24px; width: auto; display: block; mix-blend-mode: multiply")} />
          </div>
        </div>
      </section>
      <section style={st("padding: clamp(64px, 9vw, 140px) 0")}>
        <div className="w">
          <p className="h" style={st("font-size: clamp(2rem, 5.4vw, 4.8rem); max-width: 17em; text-wrap: pretty")}>
            <span className="fs">Zauberei ist der Moment, in dem ein ganzer Saal gleichzeitig staunt, lacht und sich ungläubig ansieht.</span>
          </p>
        </div>
      </section>
      <section id="formate" style={st("padding-bottom: clamp(60px, 8vw, 120px)")}>
        <div className="w">
          <div className="kap rv">
            <span>01</span>
            <span>Was er macht</span>
          </div>
          {" "}
          <div className="rv" style={st("display: flex; flex-wrap: wrap; gap: 20px 64px; align-items: flex-end; justify-content: space-between; margin-top: clamp(28px, 4vw, 56px)")}>
            <h2 className="h" style={st("font-size: clamp(2.1rem, 4.6vw, 3.9rem); max-width: 12em")}>Was macht ein Zauberer auf Ihrer Feier?</h2>
            {" "}
            <p style={st("margin: 0; max-width: 30em")}>
              Er gibt Ihren Gästen etwas, das sie gemeinsam erleben. Niemand muss tanzen, singen oder auf die Bühne, wenn er nicht mag. Drei Möglichkeiten passen in fast jeden Ablauf.
            </p>
          </div>
        </div>
        {" "}
        <div style={st("margin-top: clamp(36px, 5vw, 72px); padding: 0 clamp(8px, 1.4vw, 20px)")}>
          <article className="pn" style={st("background: #fff; color: #111")}>
            <div className="w" style={st("width: 100%; display: flex; flex-wrap: wrap; gap: clamp(24px, 5vw, 80px); align-items: center; padding-top: clamp(36px, 5vw, 72px); padding-bottom: clamp(36px, 5vw, 72px)")}>
              <div style={st("flex: 6 1 380px; min-width: 0")}>
                <p className="e" style={st("color: var(--f)")}>01 · Close-up</p>
                {" "}
                <h3 className="x" style={st("margin-top: 14px; font-size: clamp(3.4rem, 9.4vw, 9rem); color: var(--f)")}>Am Tisch</h3>
                {" "}
                <p style={st("margin: 22px 0 0; max-width: 30em; font-size: 1.15rem")}>
                  Emilian geht von Gruppe zu Gruppe. Karten, Ringe und geliehene Handys verwandeln sich direkt in den Händen Ihrer Gäste.
                </p>
                {" "}
                <dl style={st("margin: 22px 0 0; display: grid; grid-template-columns: auto 1fr; gap: 8px 22px; font-size: 16px; max-width: 30em")}>
                  <dt className="m">Dauer</dt>
                  <dd style={st("margin: 0; font-weight: 700")}>nach Absprache</dd>
                  <dt className="m">Wann</dt>
                  <dd style={st("margin: 0; font-weight: 700")}>Empfang, zwischen den Gängen</dd>
                  <dt className="m">Technik</dt>
                  <dd style={st("margin: 0; font-weight: 700")}>keine nötig</dd>
                </dl>
              </div>
              {" "}
              <div className="ph zv" style={st("flex: 5 1 380px; aspect-ratio: 4 / 3")}>
                <img src="/b27/feier.jpg" alt="Drei festlich gekleidete Männer beugen sich an einem Stehtisch über einen Zaubertrick" style={st("object-position: 38% 50%")} />
              </div>
            </div>
          </article>
          {" "}
          <article className="pn" style={st("background: var(--f); color: #fff")}>
            <div className="w" style={st("width: 100%; display: flex; flex-wrap: wrap; gap: clamp(24px, 5vw, 80px); align-items: center; padding-top: clamp(36px, 5vw, 72px); padding-bottom: clamp(36px, 5vw, 72px)")}>
              <div style={st("flex: 6 1 380px; min-width: 0")}>
                <p className="e" style={st("color: #ffd23f")}>02 · Show</p>
                {" "}
                <h3 className="x" style={st("margin-top: 14px; font-size: clamp(3.4rem, 9.4vw, 9rem); color: #ffd23f")}>Auf der Bühne</h3>
                {" "}
                <p style={st("margin: 22px 0 0; max-width: 30em; font-size: 1.15rem")}>
                  Ein Programmpunkt für alle gleichzeitig. Gäste kommen mit auf die Bühne, und das Finale gehört dem ganzen Saal.
                </p>
                {" "}
                <dl style={st("margin: 22px 0 0; display: grid; grid-template-columns: auto 1fr; gap: 8px 22px; font-size: 16px; max-width: 30em")}>
                  <dt className="m">Dauer</dt>
                  <dd style={st("margin: 0; font-weight: 700")}>15, 30 oder 45 Minuten</dd>
                  <dt className="m">Wann</dt>
                  <dd style={st("margin: 0; font-weight: 700")}>nach dem Essen, als Höhepunkt</dd>
                  <dt className="m">Technik</dt>
                  <dd style={st("margin: 0; font-weight: 700")}>Mikrofon, etwas Platz</dd>
                </dl>
              </div>
              {" "}
              <div className="ph zv" style={st("flex: 5 1 380px; aspect-ratio: 4 / 3")}>
                <img src="/b27/firma.jpg" alt="Emilian Leber liest auf einer Bühne aus einer Zeitung vor, ein Gast im Anzug sitzt daneben und schmunzelt" style={st("object-position: 50% 22%")} />
              </div>
            </div>
          </article>
          {" "}
          <article className="pn" style={st("background: #111; color: #fff")}>
            <div className="w" style={st("width: 100%; display: flex; flex-wrap: wrap; gap: clamp(24px, 5vw, 80px); align-items: center; padding-top: clamp(36px, 5vw, 72px); padding-bottom: clamp(36px, 5vw, 72px)")}>
              <div style={st("flex: 6 1 380px; min-width: 0")}>
                <p className="e" style={st("color: #ffd23f")}>03 · Kombiniert</p>
                {" "}
                <h3 className="x" style={st("margin-top: 14px; font-size: clamp(3.4rem, 9.4vw, 9rem); color: #ffd23f")}>Oder beides</h3>
                {" "}
                <p style={st("margin: 22px 0 0; max-width: 30em; font-size: 1.15rem")}>
                  Beim Empfang lernen die Gäste Emilian am Tisch kennen. Später steht er auf der Bühne und der Saal ist schon auf seiner Seite.
                </p>
                {" "}
                <dl style={st("margin: 22px 0 0; display: grid; grid-template-columns: auto 1fr; gap: 8px 22px; font-size: 16px; max-width: 30em")}>
                  <dt className="m">Dauer</dt>
                  <dd style={st("margin: 0; font-weight: 700")}>über den Abend verteilt</dd>
                  <dt className="m">Wann</dt>
                  <dd style={st("margin: 0; font-weight: 700")}>Hochzeit, Jubiläum, Gala</dd>
                  <dt className="m">Technik</dt>
                  <dd style={st("margin: 0; font-weight: 700")}>wie bei der Bühnenshow</dd>
                </dl>
              </div>
              {" "}
              <div className="ph zv" style={st("flex: 5 1 380px; aspect-ratio: 4 / 3")}>
                <img src="/b27/ballon.jpg" alt="Emilian Leber lässt vor lachenden Gästen einen roten Ballon schweben" style={st("object-position: 60% 30%")} />
              </div>
            </div>
          </article>
        </div>
      </section>
      <section id="abend" style={st("padding-bottom: clamp(80px, 10vw, 150px)")}>
        <div className="w">
          <div className="kap rv">
            <span>02</span>
            <span>Der Abend</span>
          </div>
          {" "}
          <h2 className="x rv" style={st("margin-top: clamp(28px, 4vw, 56px); font-size: clamp(3.2rem, 11.4vw, 11.4rem); color: var(--f)")}>
            So passt das in Ihren Abend
          </h2>
          {" "}
          <ol style={st("list-style: none; margin: clamp(36px, 5vw, 72px) 0 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr)); gap: clamp(28px, 3vw, 40px) 0")}>
            <li className="rv" style={st("padding-right: clamp(16px, 2vw, 32px)")}>
              <span className="x" style={st("display: block; font-size: clamp(3.2rem, 5.6vw, 5.4rem)")}>17:00</span>
              <p style={st("margin: 14px 0 0; font-size: 17px")}>
                <b>Empfang.</b>
                {" Close-up zwischen den Gästen. Das Eis ist gebrochen, bevor alle sitzen."}
              </p>
            </li>
            <li className="rv" style={st("padding-right: clamp(16px, 2vw, 32px)")}>
              <span className="x" style={st("display: block; font-size: clamp(3.2rem, 5.6vw, 5.4rem)")}>19:00</span>
              <p style={st("margin: 14px 0 0; font-size: 17px")}>
                <b>Dinner.</b>
                {" Zauberei am Tisch zwischen den Gängen. Keine Wartezeit, kein Loch im Programm."}
              </p>
            </li>
            <li className="rv" style={st("padding-right: clamp(16px, 2vw, 32px)")}>
              <span className="x" style={st("display: block; font-size: clamp(3.2rem, 5.6vw, 5.4rem)")}>21:00</span>
              <p style={st("margin: 14px 0 0; font-size: 17px")}>
                <b>Show.</b>
                {" 15, 30 oder 45 Minuten auf der Bühne. Der Moment, den alle gemeinsam erleben."}
              </p>
            </li>
            <li className="rv" style={st("padding-right: clamp(16px, 2vw, 32px)")}>
              <span className="x" style={st("display: block; font-size: clamp(3.2rem, 5.6vw, 5.4rem)")}>22:00</span>
              <p style={st("margin: 14px 0 0; font-size: 17px")}>
                <b>Danach.</b>
                {" Die Tanzfläche geht auf, und an der Bar wird noch gerätselt, wie das ging."}
              </p>
            </li>
          </ol>
          {" "}
          <p className="m" style={st("margin: 28px 0 0; font-size: 17px")}>Beispielablauf. Im Erstgespräch wird er an Ihre Feier angepasst.</p>
        </div>
      </section>
      <Eindruecke nr="03" />
      <section id="anlaesse" className="s">
        <div className="w" style={st("display: flex; flex-direction: column; gap: clamp(56px, 8vw, 120px)")}>
          <div className="kap rv">
            <span>05</span>
            <span>Anlässe</span>
          </div>
          {" "}
          <div id="firma">
            <h2 className="x rv" style={st("font-size: clamp(3.6rem, 15.5vw, 15.5rem); color: var(--f)")}>Firmenfeier</h2>
            {" "}
            <div className="ueb" style={st("display: flex; flex-wrap: wrap; flex-direction: row; gap: clamp(28px, 5vw, 80px); align-items: flex-start; margin-top: clamp(-70px, -4.5vw, -20px)")}>
              <div className="rv" style={st("flex: 6 1 400px; position: relative")}>
                <div className="ph zv" style={st("aspect-ratio: 5 / 4")}>
                  <img src="/b27/firma.jpg" alt="Emilian Leber auf einer Bühne mit Traverse, ein Gast im Anzug sitzt am Tisch und schmunzelt" style={st("object-position: 50% 22%")} />
                </div>
                {" "}
                <figure className="rc" style={st("margin: -40px 18px 0; position: relative; padding: 18px 22px; max-width: 30em")}>
                  <div style={st("display: flex; align-items: center; gap: 10px")}>
                    <svg role="img" aria-label="Google" viewBox="0 0 48 48" width="22" height="22" style={st("flex: none")}>
                      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                    </svg>
                    <svg role="img" aria-label="5 von 5 Sternen" viewBox="0 0 120 24" width="95" height="19" style={st("flex: none")}>
                      <path fill="#FBBC05" transform="translate(0 0)" d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
                      <path fill="#FBBC05" transform="translate(24 0)" d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
                      <path fill="#FBBC05" transform="translate(48 0)" d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
                      <path fill="#FBBC05" transform="translate(72 0)" d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
                      <path fill="#FBBC05" transform="translate(96 0)" d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
                    </svg>
                  </div>
                  <blockquote style={st("margin: 8px 0 0; font-size: 16px; line-height: 1.45")}>
                    „… rund 200 geladene Gäste eines Bayerischen Versicherungsunternehmens mit einer eigens entwickelten Zaubertrickshow begeistert hat. Es war einfach mega!“
                  </blockquote>
                  <figcaption className="m" style={st("margin-top: 6px; font-size: 14px")}>Jan von Lehmann, Agenturgruppe Wächter, München</figcaption>
                </figure>
              </div>
              {" "}
              <div className="rv" style={st("flex: 5 1 360px; padding-top: clamp(40px, 6vw, 100px)")}>
                <p className="h" style={st("font-size: clamp(1.7rem, 3vw, 2.6rem)")}>Ein Programmpunkt, bei dem das ganze Team mitmacht.</p>
                {" "}
                <p style={st("margin: 18px 0 0; max-width: 32em")}>
                  Neue Kolleginnen, alte Hasen, die Chefin: Nach zehn Minuten lachen alle über dasselbe. Emilian passt Länge und Inhalt an Ihren Ablauf an.
                </p>
                {" "}
                <ul style={st("list-style: none; margin: 22px 0 0; padding: 0; display: flex; flex-direction: column; gap: 12px; max-width: 32em")}>
                  <li style={st("display: flex; gap: 12px; align-items: flex-start")}>
                    <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" style={st("flex: none; margin-top: 3px")}>
                      <circle cx="12" cy="12" r="12" fill="#ffc463" />
                      <path d="M7 12.5l3.4 3.2L17 9" fill="none" stroke="#1b0a12" strokeWidth="2.2" />
                    </svg>
                    <span>Passt vor oder nach dem Essen in den Abend</span>
                  </li>
                  <li style={st("display: flex; gap: 12px; align-items: flex-start")}>
                    <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" style={st("flex: none; margin-top: 3px")}>
                      <circle cx="12" cy="12" r="12" fill="#ffc463" />
                      <path d="M7 12.5l3.4 3.2L17 9" fill="none" stroke="#1b0a12" strokeWidth="2.2" />
                    </svg>
                    <span>Ablauf und Raum klärt Emilian vorab am Telefon</span>
                  </li>
                  <li style={st("display: flex; gap: 12px; align-items: flex-start")}>
                    <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" style={st("flex: none; margin-top: 3px")}>
                      <circle cx="12" cy="12" r="12" fill="#ffc463" />
                      <path d="M7 12.5l3.4 3.2L17 9" fill="none" stroke="#1b0a12" strokeWidth="2.2" />
                    </svg>
                    <span>Für die Weihnachtsfeier früh anfragen, Dezember ist schnell voll</span>
                  </li>
                </ul>
                {" "}
                <a className="b p" href="#anfrage" style={st("margin-top: 30px")}>
                  Für die Firmenfeier anfragen
                  <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18">
                    <path d="M4 10h11M10.5 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
          {" "}
          <div id="hochzeit">
            <h2 className="x rv" style={st("font-size: clamp(3.6rem, 15.5vw, 15.5rem); color: var(--f)")}>Hochzeit</h2>
            {" "}
            <div className="ueb" style={st("display: flex; flex-wrap: wrap; flex-direction: row-reverse; gap: clamp(28px, 5vw, 80px); align-items: flex-start; margin-top: clamp(-70px, -4.5vw, -20px)")}>
              <div className="rv" style={st("flex: 6 1 400px; position: relative")}>
                <div className="ph zv" style={st("aspect-ratio: 5 / 4")}>
                  <img src="/b27/hochzeit.jpg" alt="Ein Brautpaar lacht ausgelassen, während weiße Flocken durch die Luft wirbeln" style={st("object-position: 50% 30%")} />
                </div>
                {" "}
                <figure className="rc" style={st("margin: -40px 18px 0; position: relative; padding: 18px 22px; max-width: 30em")}>
                  <div style={st("display: flex; align-items: center; gap: 10px")}>
                    <svg role="img" aria-label="Google" viewBox="0 0 48 48" width="22" height="22" style={st("flex: none")}>
                      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                    </svg>
                    <svg role="img" aria-label="5 von 5 Sternen" viewBox="0 0 120 24" width="95" height="19" style={st("flex: none")}>
                      <path fill="#FBBC05" transform="translate(0 0)" d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
                      <path fill="#FBBC05" transform="translate(24 0)" d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
                      <path fill="#FBBC05" transform="translate(48 0)" d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
                      <path fill="#FBBC05" transform="translate(72 0)" d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
                      <path fill="#FBBC05" transform="translate(96 0)" d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
                    </svg>
                  </div>
                  <blockquote style={st("margin: 8px 0 0; font-size: 16px; line-height: 1.45")}>
                    „Er hat sich auf unsere Idee eingelassen, den Bräutigam zu überraschen, und mit viel Charme und Witz mitgespielt.“
                  </blockquote>
                  <figcaption className="m" style={st("margin-top: 6px; font-size: 14px")}>Katrin Raß, Hochzeitsplanerin</figcaption>
                </figure>
              </div>
              {" "}
              <div className="rv" style={st("flex: 5 1 360px; padding-top: clamp(40px, 6vw, 100px)")}>
                <p className="h" style={st("font-size: clamp(1.7rem, 3vw, 2.6rem)")}>Eure Gäste kennen sich nicht. Nach zehn Minuten schon.</p>
                {" "}
                <p style={st("margin: 18px 0 0; max-width: 32em")}>
                  Während ihr beim Fotografen seid, zaubert Emilian beim Sektempfang zwischen den Gästen. Oma lacht Tränen, der Trauzeuge schaut zum dritten Mal unter den Tisch.
                </p>
                {" "}
                <ul style={st("list-style: none; margin: 22px 0 0; padding: 0; display: flex; flex-direction: column; gap: 12px; max-width: 32em")}>
                  <li style={st("display: flex; gap: 12px; align-items: flex-start")}>
                    <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" style={st("flex: none; margin-top: 3px")}>
                      <circle cx="12" cy="12" r="12" fill="#ffc463" />
                      <path d="M7 12.5l3.4 3.2L17 9" fill="none" stroke="#1b0a12" strokeWidth="2.2" />
                    </svg>
                    <span>Füllt die Zeit zwischen Trauung und Essen</span>
                  </li>
                  <li style={st("display: flex; gap: 12px; align-items: flex-start")}>
                    <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" style={st("flex: none; margin-top: 3px")}>
                      <circle cx="12" cy="12" r="12" fill="#ffc463" />
                      <path d="M7 12.5l3.4 3.2L17 9" fill="none" stroke="#1b0a12" strokeWidth="2.2" />
                    </svg>
                    <span>Ein Effekt am Abend, der nur für euch beide gemacht ist</span>
                  </li>
                  <li style={st("display: flex; gap: 12px; align-items: flex-start")}>
                    <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" style={st("flex: none; margin-top: 3px")}>
                      <circle cx="12" cy="12" r="12" fill="#ffc463" />
                      <path d="M7 12.5l3.4 3.2L17 9" fill="none" stroke="#1b0a12" strokeWidth="2.2" />
                    </svg>
                    <span>Alles Weitere besprecht ihr mit Emilian am Telefon</span>
                  </li>
                </ul>
                {" "}
                <a className="b p" href="#anfrage" style={st("margin-top: 30px")}>
                  Für eure Hochzeit anfragen
                  <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18">
                    <path d="M4 10h11M10.5 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="stimmen" style={st("background: #111; color: #fff; padding: clamp(72px, 9vw, 130px) 0; overflow: clip")}>
        <div aria-hidden="true" style={st("overflow: hidden")}>
          <div className="tk" style={st("display: flex; width: max-content; gap: 40px; padding-right: 40px; align-items: center")}>
            <span className="x" style={st("font-size: clamp(2.6rem, 6vw, 5.6rem); color: #ffd23f")}>Der Wahnsinn</span>
            <span className="x" style={st("font-size: clamp(2.6rem, 6vw, 5.6rem); color: #fff")}>★</span>
            <span className="x" style={st("font-size: clamp(2.6rem, 6vw, 5.6rem); color: #fff")}>Einfach mega</span>
            <span className="x" style={st("font-size: clamp(2.6rem, 6vw, 5.6rem); color: #ffd23f")}>★</span>
            <span className="x" style={st("font-size: clamp(2.6rem, 6vw, 5.6rem); color: #ffd23f")}>Unglaublich</span>
            <span className="x" style={st("font-size: clamp(2.6rem, 6vw, 5.6rem); color: #fff")}>★</span>
            <span className="x" style={st("font-size: clamp(2.6rem, 6vw, 5.6rem); color: #fff")}>Gerne wieder</span>
            <span className="x" style={st("font-size: clamp(2.6rem, 6vw, 5.6rem); color: #ffd23f")}>★</span>
            <span className="x" style={st("font-size: clamp(2.6rem, 6vw, 5.6rem); color: #ffd23f")}>Der Wahnsinn</span>
            <span className="x" style={st("font-size: clamp(2.6rem, 6vw, 5.6rem); color: #fff")}>★</span>
            <span className="x" style={st("font-size: clamp(2.6rem, 6vw, 5.6rem); color: #fff")}>Einfach mega</span>
            <span className="x" style={st("font-size: clamp(2.6rem, 6vw, 5.6rem); color: #ffd23f")}>★</span>
            <span className="x" style={st("font-size: clamp(2.6rem, 6vw, 5.6rem); color: #ffd23f")}>Unglaublich</span>
            <span className="x" style={st("font-size: clamp(2.6rem, 6vw, 5.6rem); color: #fff")}>★</span>
            <span className="x" style={st("font-size: clamp(2.6rem, 6vw, 5.6rem); color: #fff")}>Gerne wieder</span>
            <span className="x" style={st("font-size: clamp(2.6rem, 6vw, 5.6rem); color: #ffd23f")}>★</span>
          </div>
        </div>
        {" "}
        <div className="w" style={st("margin-top: clamp(40px, 5vw, 72px)")}>
          <div className="kap rv">
            <span>06</span>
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
                <p className="m" style={st("margin: 4px 0 0; font-size: 15px")}>16 Rezensionen bei Google</p>
              </div>
            </div>
          </div>
          {" "}
          <div style={st("columns: 3 300px; column-gap: clamp(16px, 2vw, 24px); margin-top: clamp(32px, 4vw, 56px); color: #111")}>
            <figure className="rc rv" style={st("margin: 0 0 clamp(16px, 2vw, 24px); padding: 26px; break-inside: avoid")}>
              <div style={st("display: flex; align-items: center; gap: 12px")}>
                <span aria-hidden="true" style={st("flex: none; width: 46px; height: 46px; border-radius: 50%; background: var(--f); color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 700")}>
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
            <figure className="rc rv" style={st("margin: 0 0 clamp(16px, 2vw, 24px); padding: 26px; break-inside: avoid")}>
              <div style={st("display: flex; align-items: center; gap: 12px")}>
                <span aria-hidden="true" style={st("flex: none; width: 46px; height: 46px; border-radius: 50%; background: var(--f); color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 700")}>
                  D
                </span>
                <figcaption style={st("flex: 1; min-width: 0")}>
                  <span style={st("display: block; font-weight: 700; line-height: 1.25")}>Daniela Pöllinger</span>
                  <span className="m" style={st("display: block; font-size: 15px")}>Hochzeitsplanerin</span>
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
                Die Zusammenarbeit im Vorfeld und am Tag selbst war sehr angenehm und entspannt. Emilian hat das Publikum mit Witz und Charme gut unterhalten. Ein wirklich schöner Programmpunkt für eine Hochzeitsfeier.
              </blockquote>
            </figure>
            {" "}
            <figure className="rc rv" style={st("margin: 0 0 clamp(16px, 2vw, 24px); padding: 26px; break-inside: avoid")}>
              <div style={st("display: flex; align-items: center; gap: 12px")}>
                <span aria-hidden="true" style={st("flex: none; width: 46px; height: 46px; border-radius: 50%; background: var(--f); color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 700")}>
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
            <figure className="rc rv" style={st("margin: 0 0 clamp(16px, 2vw, 24px); padding: 26px; break-inside: avoid")}>
              <div style={st("display: flex; align-items: center; gap: 12px")}>
                <span aria-hidden="true" style={st("flex: none; width: 46px; height: 46px; border-radius: 50%; background: var(--f); color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 700")}>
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
            {" "}
            <figure className="rc rv" style={st("margin: 0 0 clamp(16px, 2vw, 24px); padding: 26px; break-inside: avoid")}>
              <div style={st("display: flex; align-items: center; gap: 12px")}>
                <span aria-hidden="true" style={st("flex: none; width: 46px; height: 46px; border-radius: 50%; background: var(--f); color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 700")}>
                  C
                </span>
                <figcaption style={st("flex: 1; min-width: 0")}>
                  <span style={st("display: block; font-weight: 700; line-height: 1.25")}>Christina</span>
                  <span className="m" style={st("display: block; font-size: 15px")}>Familienfeier</span>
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
                Emilian ist auf unsere Wünsche eingegangen und hat diese toll umgesetzt. Wir können Emilian auf jeden Fall auch für kleinere Familienfeiern empfehlen.
              </blockquote>
            </figure>
            {" "}
            <figure className="rc rv" style={st("margin: 0 0 clamp(16px, 2vw, 24px); padding: 26px; break-inside: avoid")}>
              <div style={st("display: flex; align-items: center; gap: 12px")}>
                <span aria-hidden="true" style={st("flex: none; width: 46px; height: 46px; border-radius: 50%; background: var(--f); color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 700")}>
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
          </div>
        </div>
      </section>
      <Kuenstler nr="07" />
      <section id="ablauf" style={st("padding-bottom: clamp(80px, 10vw, 150px)")}>
        <div className="w">
          <div className="kap rv">
            <span>08</span>
            <span>Ablauf</span>
          </div>
          {" "}
          <h2 className="h rv" style={st("margin-top: clamp(28px, 4vw, 56px); font-size: clamp(2.1rem, 4.6vw, 3.9rem)")}>Von der Anfrage bis zum Applaus.</h2>
          {" "}
          <ol style={st("list-style: none; margin: clamp(32px, 4vw, 56px) 0 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr)); gap: clamp(20px, 3vw, 40px)")}>
            <li className="rv">
              <span className="x" style={st("display: block; font-size: clamp(5rem, 9vw, 8.5rem); color: var(--f)")}>1</span>
              <p style={st("margin: 14px 0 0; font-size: 17px")}>
                <b>Anfrage.</b>
                {" Datum, Ort und Anlass genügen. Das Büro meldet sich mit einem Termin fürs Telefonat."}
              </p>
            </li>
            <li className="rv">
              <span className="x" style={st("display: block; font-size: clamp(5rem, 9vw, 8.5rem); color: var(--f)")}>2</span>
              <p style={st("margin: 14px 0 0; font-size: 17px")}>
                <b>Erstgespräch.</b>
                {" Zwanzig Minuten am Telefon mit Emilian. Ihr erzählt, er macht Vorschläge."}
              </p>
            </li>
            <li className="rv">
              <span className="x" style={st("display: block; font-size: clamp(5rem, 9vw, 8.5rem); color: var(--f)")}>3</span>
              <p style={st("margin: 14px 0 0; font-size: 17px")}>
                <b>Angebot.</b>
                {" Ein fester Preis, schriftlich, mit allem aus dem Gespräch."}
              </p>
            </li>
            <li className="rv">
              <span className="x" style={st("display: block; font-size: clamp(5rem, 9vw, 8.5rem); color: var(--f)")}>4</span>
              <p style={st("margin: 14px 0 0; font-size: 17px")}>
                <b>Der Abend.</b>
                {" Emilian ist früh da, stimmt sich mit Location und DJ ab und spielt."}
              </p>
            </li>
          </ol>
        </div>
      </section>
      <section id="fragen" style={st("padding-bottom: clamp(80px, 10vw, 150px)")}>
        <div className="w" style={st("margin-bottom: clamp(28px, 4vw, 56px)")}>
          <div className="kap rv">
            <span>09</span>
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
                Müssen Gäste mitmachen?
                <svg className="pl" aria-hidden="true" viewBox="0 0 20 20" width="22" height="22" style={st("flex: none")}>
                  <path d="M10 3v14M3 10h14" strokeWidth="2.4" style={st("stroke: var(--f)")} />
                </svg>
              </summary>
              <p style={st("margin: 0; padding: 0 40px 24px 0; max-width: 38em")}>
                Nein. Wer Lust hat, macht mit, alle anderen schauen zu. Emilian führt niemanden vor.
              </p>
            </details>
            {" "}
            <details>
              <summary className="h" style={st("display: flex; align-items: center; justify-content: space-between; gap: 20px; min-height: 76px; font-size: 1.35rem")}>
                Braucht Emilian eine Bühne?
                <svg className="pl" aria-hidden="true" viewBox="0 0 20 20" width="22" height="22" style={st("flex: none")}>
                  <path d="M10 3v14M3 10h14" strokeWidth="2.4" style={st("stroke: var(--f)")} />
                </svg>
              </summary>
              <p style={st("margin: 0; padding: 0 40px 24px 0; max-width: 38em")}>
                Für Close-up braucht er nichts, er zaubert direkt an den Tischen. Für die Bühnenshow reichen ein Mikrofon und ein paar Meter Platz, den jeder gut sieht.
              </p>
            </details>
            {" "}
            <details>
              <summary className="h" style={st("display: flex; align-items: center; justify-content: space-between; gap: 20px; min-height: 76px; font-size: 1.35rem")}>
                Wie lange dauert ein Auftritt?
                <svg className="pl" aria-hidden="true" viewBox="0 0 20 20" width="22" height="22" style={st("flex: none")}>
                  <path d="M10 3v14M3 10h14" strokeWidth="2.4" style={st("stroke: var(--f)")} />
                </svg>
              </summary>
              <p style={st("margin: 0; padding: 0 40px 24px 0; max-width: 38em")}>
                Die Bühnenshow gibt es mit 15, 30 oder 45 Minuten. Wie lange Close-up sinnvoll ist, hängt von der Gästezahl ab und wird im Erstgespräch festgelegt.
              </p>
            </details>
            {" "}
            <details>
              <summary className="h" style={st("display: flex; align-items: center; justify-content: space-between; gap: 20px; min-height: 76px; font-size: 1.35rem")}>
                Wie früh sollten wir anfragen?
                <svg className="pl" aria-hidden="true" viewBox="0 0 20 20" width="22" height="22" style={st("flex: none")}>
                  <path d="M10 3v14M3 10h14" strokeWidth="2.4" style={st("stroke: var(--f)")} />
                </svg>
              </summary>
              <p style={st("margin: 0; padding: 0 40px 24px 0; max-width: 38em")}>
                Für Hochzeiten und Samstage im Sommer am besten einige Monate vorher. Für Weihnachtsfeiern sind die Dezembertermine meist zuerst vergeben.
              </p>
            </details>
            {" "}
            <details>
              <summary className="h" style={st("display: flex; align-items: center; justify-content: space-between; gap: 20px; min-height: 76px; font-size: 1.35rem")}>
                Was kostet ein Zauberer?
                <svg className="pl" aria-hidden="true" viewBox="0 0 20 20" width="22" height="22" style={st("flex: none")}>
                  <path d="M10 3v14M3 10h14" strokeWidth="2.4" style={st("stroke: var(--f)")} />
                </svg>
              </summary>
              <p style={st("margin: 0; padding: 0 40px 24px 0; max-width: 38em")}>
                Das hängt von Format, Dauer und Anfahrt ab. Nach dem Erstgespräch gibt es ein schriftliches Angebot mit festem Preis.
              </p>
            </details>
          </div>
        </div>
      </section>
      <section id="gespraech" className="w" style={st("padding-bottom: clamp(80px, 10vw, 150px)")}>
        <div className="rv" style={st("display: flex; flex-wrap: wrap; align-items: stretch; border-radius: 18px; overflow: hidden; background: #ffd23f")}>
          <div className="zv" style={st("flex: 5 1 340px; min-height: 300px; overflow: hidden")}>
            <img src="/b27/portrait.jpg" alt="Emilian Leber im Porträt" style={st("display: block; width: 100%; height: 100%; object-fit: cover; object-position: 50% 18%")} />
          </div>
          {" "}
          <div style={st("flex: 5 1 340px; padding: clamp(28px, 5vw, 64px)")}>
            <p className="e">Das Erstgespräch</p>
            {" "}
            <h2 className="x" style={st("margin-top: 16px; font-size: clamp(3rem, 6.4vw, 6rem)")}>Erst reden. Dann buchen.</h2>
            {" "}
            <p style={st("margin: 18px 0 0; max-width: 28em")}>
              Zwanzig Minuten am Telefon mit Emilian, kostenlos und unverbindlich. Sie erzählen von Ihrer Feier, er schlägt vor, was passt. Danach kommt ein Angebot mit festem Preis.
            </p>
            {" "}
            <a className="b" href="#anfrage" style={st("margin-top: 26px; background: #111; color: #fff")}>
              Erstgespräch anfragen
              <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18">
                <path d="M4 10h11M10.5 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" />
              </svg>
            </a>
          </div>
        </div>
      </section>
      <section id="tape" aria-hidden="true" style={st("position: relative; z-index: 1; background: #f4efe4; height: clamp(190px, 26vw, 360px); overflow: hidden")}>
        <div className="tb t1" style={st("background: var(--f); color: #fff")}>
          <div className="tbi">
            <span>Staunen</span>
            <span>★</span>
            <span>Staunen</span>
            <span>★</span>
            <span>Staunen</span>
            <span>★</span>
            <span>Staunen</span>
            <span>★</span>
            <span>Staunen</span>
            <span>★</span>
            <span>Staunen</span>
            <span>★</span>
            <span>Staunen</span>
            <span>★</span>
            <span>Staunen</span>
            <span>★</span>
          </div>
        </div>
        <div className="tb t2" style={st("background: #ffd23f; color: #111")}>
          <div className="tbi">
            <span>Lachen · Raunen · Applaus</span>
            <span>★</span>
            <span>Lachen · Raunen · Applaus</span>
            <span>★</span>
            <span>Lachen · Raunen · Applaus</span>
            <span>★</span>
            <span>Lachen · Raunen · Applaus</span>
            <span>★</span>
            <span>Lachen · Raunen · Applaus</span>
            <span>★</span>
            <span>Lachen · Raunen · Applaus</span>
            <span>★</span>
            <span>Lachen · Raunen · Applaus</span>
            <span>★</span>
            <span>Lachen · Raunen · Applaus</span>
            <span>★</span>
          </div>
        </div>
      </section>
      <Div />
      <Anfrage nr="10" titel="Wann wird gefeiert?" text="Ein paar Angaben reichen. Das Büro Emilian Leber prüft den Termin und meldet sich für ein kurzes Telefonat. Unverbindlich und kostenlos." anlass="Firmenfeier" />
    </Seite>
  );
}
