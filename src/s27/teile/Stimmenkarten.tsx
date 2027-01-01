import { st } from "@/s27/st";
import { STIMMEN, type Stimme } from "@/s27/daten/stimmen";

/** Wand aus echten Google-Rezensionen. */
export default function Stimmenkarten({ welche }: { welche: readonly Stimme[] }) {
  return (
    <div className="stimmwand" style={st("columns: 3 300px; column-gap: clamp(16px, 2vw, 24px); margin: clamp(32px, 4vw, 56px) 0 calc(-1 * clamp(16px, 2vw, 24px)); color: #111")}>
      {welche.map((n) => {
        const s = STIMMEN[n];
        return (
          <figure key={n} className="rc rv" style={st("margin: 0 0 clamp(16px, 2vw, 24px); padding: 26px; break-inside: avoid")}>
            <div style={st("display: flex; align-items: center; gap: 12px")}>
              <span aria-hidden="true" style={st("flex: none; width: 46px; height: 46px; border-radius: 50%; background: var(--f); color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 700")}>
                {s.name[0]}
              </span>
              <figcaption style={st("flex: 1; min-width: 0")}>
                <span style={st("display: block; font-weight: 700; line-height: 1.25")}>{s.name}</span>
                <span className="m" style={st("display: block; font-size: 15px")}>{s.rolle}</span>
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
            <blockquote style={st("margin: 10px 0 0; font-size: 17px")}>{s.text}</blockquote>
          </figure>
        );
      })}
    </div>
  );
}
