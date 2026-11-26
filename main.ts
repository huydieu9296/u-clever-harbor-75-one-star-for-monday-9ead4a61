import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// One Star for Monday — a one-star review of Monday, written as though
// Monday were a restaurant. Single line, plain text, 21 words.
const ENTRY =
  "One star. Monday sat me by the toilets, served cold emails, and billed my whole weekend. Booked again next week, unfortunately.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY + "\n", "utf8");
console.log(`Wrote ${outPath} (${ENTRY.length} chars, ${ENTRY.split(/\s+/).length} words)`);
console.log(ENTRY);
