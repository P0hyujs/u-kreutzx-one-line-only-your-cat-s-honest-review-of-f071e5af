// One Line Only: Your Cat's Honest Review of You
// The cat's verdict on its human: three concrete grievances (warm laptop
// claimed as a bed, shut doors, late food) folding into one twist —
// somehow the CAT is the one with the attitude problem.
// Writes the single review line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (gate: UTF-8 text, 1-120 characters, not only whitespace).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "The laptop is warm, the door is shut, the food is late — and somehow I am the one with the attitude problem.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
// Read-back gate verification: exactly the line above, 1-120 chars, 1 line.
const back = readFileSync(`${outDir}/entry.txt`, "utf8");
if (back !== ENTRY) throw new Error("read-back mismatch");
if (ENTRY.length < 1 || ENTRY.length > 120) throw new Error("gate: length out of 1-120");
if (ENTRY.trim().length === 0) throw new Error("gate: only whitespace");
if (ENTRY.split("\n").length !== 1) throw new Error("gate: not one line");
console.log(`cat-honest-review: verified entry.txt (${ENTRY.length} chars, 1 line, in gate)`);
