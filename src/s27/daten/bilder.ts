/** Auftrittsfotos für gemeinsame Abschnitte. Je Seite so wählen, dass kein Bild zweimal vorkommt. */
export const BILDER = {
  studio: { src: "/b27/studio.jpg", alt: "Emilian Leber im blauen Anzug mit verschränkten Armen", lage: "50% 20%" },
  dinnerraum: { src: "/b27/dinnerraum.jpg", alt: "Emilian Leber steht vor einer Reihe lachender Gäste", lage: "55% 30%" },
  haende: { src: "/b27/haende.jpg", alt: "Emilian Leber und ein junger Zuschauer legen auf der Bühne die Hände aneinander", lage: "50% 45%" },
  scheinwerfer: { src: "/b27/scheinwerfer.jpg", alt: "Emilian Leber auf der Bühne im Scheinwerferlicht", lage: "50% 20%" },
  stehtisch: { src: "/b27/stehtisch.jpg", alt: "Emilian Leber zaubert an einem Stehtisch mit Ballons", lage: "40% 45%" },
  raum: { src: "/b27/raum.jpg", alt: "Emilian Leber steht vor voll besetzten Tischen, die Gäste schauen gespannt zu", lage: "38% 40%" },
  ballon: { src: "/b27/ballon.jpg", alt: "Emilian Leber lässt am Tisch einen roten Ballon schweben", lage: "62% 30%" },
  firma: { src: "/b27/firma.jpg", alt: "Emilian Leber auf der Bühne neben einem Gast, der an einem Tisch sitzt", lage: "50% 22%" },
  buehne: { src: "/b27/buehne.jpg", alt: "Emilian Leber neben einer lachenden Frau, die einen Zettel liest", lage: "50% 25%" },
} as const;
export type Bild = keyof typeof BILDER;
