/** Auftrittsfotos für gemeinsame Abschnitte. Je Seite so wählen, dass kein Bild zweimal vorkommt. */
export const BILDER = {
  lachen: { src: "/b27/lachen.jpg", alt: "Emilian Leber lacht im weinroten Anzug vor seinen Gästen", lage: "55% 25%" },
  runde: { src: "/b27/runde.jpg", alt: "Zwei Zuschauerinnen machen bei Emilian Leber mit, die Gäste schauen zu", lage: "45% 40%" },
  mitmachen: { src: "/b27/mitmachen.jpg", alt: "Emilian Leber streckt die Arme aus, die Gäste machen es ihm nach", lage: "50% 25%" },
  raten: { src: "/b27/raten.jpg", alt: "Emilian Leber hält eine Tafel, die Gäste raten lachend mit", lage: "55% 40%" },
  applaus: { src: "/b27/applaus.jpg", alt: "Eine Zuschauerin klatscht neben Emilian Leber", lage: "60% 40%" },
  tafel: { src: "/b27/tafel.jpg", alt: "Emilian Leber hält eine Tafel hoch, eine Zuschauerin lacht", lage: "45% 30%" },
  hocker: { src: "/b27/hocker.jpg", alt: "Emilian Leber sitzt im weinroten Anzug auf einem Barhocker", lage: "50% 25%" },
  stehtisch: { src: "/b27/stehtisch.jpg", alt: "Emilian Leber zaubert an einem Stehtisch mit Ballons", lage: "40% 45%" },
  raum: { src: "/b27/raum.jpg", alt: "Emilian Leber steht vor voll besetzten Tischen, die Gäste schauen gespannt zu", lage: "38% 40%" },
  ballon: { src: "/b27/ballon.jpg", alt: "Emilian Leber lässt am Tisch einen roten Ballon schweben", lage: "62% 30%" },
  firma: { src: "/b27/firma.jpg", alt: "Emilian Leber auf der Bühne neben einem Gast, der an einem Tisch sitzt", lage: "50% 22%" },
  buehne: { src: "/b27/buehne.jpg", alt: "Emilian Leber neben einer lachenden Frau, die einen Zettel liest", lage: "50% 25%" },
  zuruf: { src: "/b27/zuruf.jpg", alt: "Emilian Leber zeigt auf eine Zuschauerin, die von einem Zettel abliest", lage: "50% 25%" },
  zettel: { src: "/b27/zettel.jpg", alt: "Eine Zuschauerin schlägt ein Buch auf, Emilian Leber wartet gespannt", lage: "55% 30%" },
} as const;
export type Bild = keyof typeof BILDER;
