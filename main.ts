import { mkdirSync, writeFileSync } from "node:fs";

// One-sentence Moon restaurant review.
// A diner who just ate there: book the window seat for the Earthrise,
// skip the tasting menu — powdered rock at $38,000 a plate, served by a
// hopping waiter, with dust in the soup the chef calls his signature.
// 233 characters; the gate allows 1-240.
const ENTRY =
  "Book the window seat: Earth rising over a silent grey plain is the best view in the solar system, but the tasting menu is powdered rock at $38,000 a plate, served by a hopping waiter, and the dust in the soup is the chef\u2019s signature.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
