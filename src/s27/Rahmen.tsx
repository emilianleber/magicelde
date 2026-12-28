import "@fontsource-variable/archivo/wdth.css";
import "./site.css";
import "./extra.css";
import Kopf from "./Kopf";
import Fuss from "./Fuss";

/**
 * Kopf und Fuß im Design 2027 für Seiten, deren Inhalt noch im alten Aufbau steht
 * (Blog, FAQ, Presse, Rechtliches …). display: contents, damit der Kopf oben haften bleibt.
 */
const HUELLE = { display: "contents" } as const;

export function Kopf27() {
  return (
    <div className="s27 unter" style={HUELLE}>
      <Kopf />
    </div>
  );
}

export function Fuss27() {
  return (
    <div className="s27 unter" style={HUELLE}>
      <Fuss />
    </div>
  );
}
