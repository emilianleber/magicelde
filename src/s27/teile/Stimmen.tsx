/* Gemeinsamer Abschnitt, steht auf: firmenfeier, zauberer-regensburg, zauberer-sommerfest, geburtstag, close-up, buehnenshow, ueber-mich */
import { st } from "@/s27/st";
import Stimmenkarten from "@/s27/teile/Stimmenkarten";
import type { Stimme } from "@/s27/daten/stimmen";

export default function Stimmen({ nr, welche = ["schuermann", "weiss", "senftl", "pruitti", "petra", "lehmann"] }: { nr?: string; welche?: readonly Stimme[] }) {
  return (
    <section id="stimmen" style={st("background: #111; color: #fff; padding: clamp(72px, 9vw, 130px) 0")}>
      <div className="w">
        <div className="kap rv">
          <span>{nr}</span>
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
        <Stimmenkarten welche={welche} />
      </div>
    </section>
  );
}
