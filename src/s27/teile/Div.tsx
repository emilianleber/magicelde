/* Gemeinsamer Abschnitt, steht auf: v6, hochzeit, firmenfeier, weihnachtsfeier, magic-dinner, zauberer-regensburg, zauberer-sommerfest, show-planer, geburtstag, close-up, buehnenshow, event-agenturen, ueber-mich */
import { st } from "@/s27/st";

export default function Div({ nr }: { nr?: string }) {
  return (
    <div aria-hidden="true" style={st("position: relative; z-index: 1; height: clamp(40px, 6vw, 90px); background: #f4efe4")} />
  );
}
