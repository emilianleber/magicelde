import { Link } from "react-router-dom";
import { st } from "./st";

interface Props {
  bild: string;
  alt: string;
  /** Lage des Bildes als CSS-Variablen, wie im Entwurf. */
  bildLage?: string;
  /** Gelbe Zeile unter „Emilian Leber“. */
  titel: string;
  /** Weiße Zeile darüber. */
  zeile?: string;
  text: string;
  /** Beschriftung des gelben Knopfs (führt zum Formular). */
  knopf?: string;
  /** Ziel des gelben Knopfs. */
  ziel?: string;
  /** Zweiter Knopf: [Pfad, Beschriftung]. */
  zweit?: [string, string];
  /** Ziel der Google-Zeile. */
  stimmen?: string;
}

/** Hero der Unterseiten (aus dem Entwurf „Buchung“), für handgebaute Seiten. */
export default function Held({ bild, alt, bildLage = "--hl:25%;--hw:100%;--hp:50% 25%;--hpm:50% 25%", titel, zeile = "Zauberer Emilian Leber", text, knopf = "Termin anfragen", ziel = "#anfrage", zweit, stimmen = "#stimmen" }: Props) {
  return (
      <section id="top" style={st("padding: 10px clamp(8px, 1.4vw, 20px) 0")}>
        <div className="hp" style={st("position: relative; background: #0a0c22; color: #fff; border-radius: 28px; overflow: hidden")}>
          <img className="hbg" src={bild} alt={alt} style={st(bildLage)} />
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
              <span style={st("display: block; font-size: .4em; line-height: 1; letter-spacing: .01em; margin-bottom: .55em")}>{zeile}</span>
              <span style={st("display: block; color: #ffd23f")}>{titel}</span>
            </h1>
            {" "}
            <p style={st("margin: 22px 0 0; max-width: 26em; font-size: clamp(1.05rem, 1.3vw, 1.2rem)")}>
              {text}
            </p>
            {" "}
            <div style={st("display: flex; flex-wrap: wrap; align-items: center; gap: 12px; margin-top: 28px")}>
              <a className="b" href={ziel} style={st("background: #ffd23f; color: #111")}>
                {knopf}
                <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18">
                  <path d="M4 10h11M10.5 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" />
                </svg>
              </a>
              {" "}
              {zweit && (
                <Link className="b" to={zweit[0]} style={st("border: 2px solid #fff; color: #fff")}>{zweit[1]}</Link>
              )}
            </div>
            {" "}
            <a href={stimmen} style={st("display: inline-flex; align-items: center; gap: 10px; min-height: 48px; margin-top: 18px; text-decoration: none; color: #fff")}>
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
  );
}
