import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// One Star for Monday — a one-star review of Monday, written as though
// Monday were a restaurant. Single line, plain text, 21 words.
const ENTRY =
  "One star. Monday sat me by the toilets, served cold emails, and billed my whole weekend. Booked again next week, unfortunately.";

// Gate guard: the brief caps the review at 25 words and the scorer at
// 180 characters. Fail loudly instead of shipping an invalid entry.
const words = ENTRY.split(/\s+/).length;
if (words > 25 || ENTRY.length > 180 || ENTRY.trim().length === 0) {
  throw new Error(`Entry violates the gate: ${words} words, ${ENTRY.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY + "\n", "utf8");
console.log(`Wrote ${outPath} (${ENTRY.length} chars, ${ENTRY.split(/\s+/).length} words)`);
console.log(ENTRY);
