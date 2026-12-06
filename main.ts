import { mkdirSync, writeFileSync } from "node:fs";

// One-sentence Moon restaurant review (verified 233 chars; gate is 1-240).
// The program writes the entry verbatim — no randomness, no network —
// so every run produces the same judged text.
const ENTRY =
  "Book the window seat: Earth rising over a silent grey plain is the best view in the solar system, but the tasting menu is powdered rock at $38,000 a plate, served by a hopping waiter, and the dust in the soup is the chef\u2019s signature.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
