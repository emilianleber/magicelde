import { st } from "./st";

/** Eine aufklappbare Frage, Aussehen wie im Entwurf. */
export default function Frage({ q, a }: { q: string; a: string }) {
  return (
    <details>
      <summary className="h" style={st("display: flex; align-items: center; justify-content: space-between; gap: 20px; min-height: 76px; font-size: 1.35rem")}>
        {q}
        <svg className="pl" aria-hidden="true" viewBox="0 0 20 20" width="22" height="22" style={st("flex: none")}>
          <path d="M10 3v14M3 10h14" strokeWidth="2.4" style={st("stroke: var(--f)")} />
        </svg>
      </summary>
      <p style={st("margin: 0; padding: 0 40px 24px 0; max-width: 38em")}>{a}</p>
    </details>
  );
}
