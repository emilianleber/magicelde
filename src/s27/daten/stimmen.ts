/**
 * Echte Google-Rezensionen (Stand 10.12.2026: 16 Stück, alle mit 5 Sternen).
 * Wörtlich, Kürzungen mit „…“, nur Tippfehler behoben. Nichts erfinden, nichts umformulieren.
 */
export const STIMMEN = {
  schuermann: { name: "Christian Schürmann", rolle: "20er-Jahre-Party auf der Donau", text: "Mit seinen beeindruckenden Kartentricks und anderen kleinen Zaubereien hat er die Gäste an den Tischen immer wieder überrascht und begeistert. Besonders schön war, wie er alle aktiv in seine Tricks eingebunden hat – das hat für eine tolle Atmosphäre gesorgt." },
  weiss: { name: "Julia Weiß", rolle: "Weihnachtsfeier, Holz Weiß Schreinerei", text: "Wir fanden es richtig cool und auch unsere Gäste waren begeistert. Eine tolle Unterhaltung und ein echtes Highlight unserer Feier. Absolute Empfehlung!" },
  lehmann: { name: "Jan von Lehmann", rolle: "Agenturgruppe Wächter, München", text: "Die Agenturgruppe Wächter aus München bedankt sich vielmals bei Emilian, der rund 200 geladene Gäste eines Bayerischen Versicherungsunternehmens mit einer eigens entwickelten Zaubertrickshow in einem inszenierten Magic Camp begeistert hat - es war einfach Mega!" },
  rass: { name: "Katrin Raß", rolle: "Hochzeitsplanerin", text: "Ich durfte eine Hochzeit planen, bei der Emilian als Zauberer aufgetreten ist – und es war wirklich großartig! Er hat sich auf unsere Idee eingelassen, den Bräutigam zu überraschen, und mit viel Charme und Witz mitgespielt." },
  poellinger: { name: "Daniela Pöllinger", rolle: "Hochzeitsplanerin", text: "Die Zusammenarbeit im Vorfeld und am Tag selbst war sehr angenehm und entspannt. Emilian hat das Publikum mit Witz und Charme gut unterhalten und konnte dabei die Gäste für sich gewinnen. Ein wirklich schöner Programmpunkt für eine Hochzeitsfeier." },
  senftl: { name: "Martina Senftl", rolle: "Google-Rezension", text: "Sympathischer junger Mann, der sich nicht selbst, sondern seine Zauberkunst in den Mittelpunkt stellt. Abwicklung des Auftrages sehr professionell. Gerne wieder!" },
  pruitti: { name: "Pruitti", rolle: "Bühnenshow, großer Geburtstag", text: "Sein Auftreten war der Wahnsinn. Er hat mit seiner lustigen Art die Gäste direkt in der ersten Minute begeistert. Die Leute waren fasziniert von der Show und kann ich ihn nur empfehlen." },
  roehrl: { name: "Claudi Roehrl", rolle: "Magic Dinner", text: "Besonders der Wikipedia-Trick war einfach unglaublich – so etwas haben wir noch nie gesehen! … Mit seinem sympathischen Auftreten und seiner humorvollen Art hat Emilian für eine lockere und unterhaltsame Atmosphäre gesorgt." },
  petra: { name: "Petra", rolle: "Google-Rezension", text: "Es war ein wundervoller Abend und man konnte wirklich mal den Alltag vergessen. Wir können es jedem empfehlen, die Show sich anzugucken." },
  christina: { name: "Christina", rolle: "Familienfeier", text: "Emilian ist auf unsere Wünsche eingegangen und hat diese toll umgesetzt. Sein Auftreten war sehr professionell und er konnte alle Gäste sofort in seinen Bann ziehen. … Wir können Emilian auf jeden Fall auch für kleinere Familienfeiern empfehlen." },
  zeitler: { name: "Petra Zeitler", rolle: "Google-Rezension", text: "Du hast uns heute wieder mit deiner Show begeistert, kann ich nur weiter empfehlen. Es war ein zauberhaftes Erlebnis" },
  baumann: { name: "Sabine Baumann", rolle: "Google-Rezension", text: "Wunderschöne Show Bravo Emilian Ich bin ein Fan von dir" },
  duerr: { name: "Alexander Dürr", rolle: "Google-Rezension", text: "Sympathische und verblüffende Show" },
  aberle: { name: "Johanna Aberle", rolle: "Google-Rezension", text: "Sehr gute Tricks auf jeden Fall" },
} as const;
export type Stimme = keyof typeof STIMMEN;
