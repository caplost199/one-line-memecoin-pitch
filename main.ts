// One-Line Memecoin Pitch — entry for make.fun's
// "u-ninetynine99-n-one-line-memecoin-pitch-49a12b45" bounty.
//
// Writes a single invented memecoin name + one-sentence pitch to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
//
// The entry is a fixed string: no dependencies, no network, no random
// values, no dates. The gate (1-160 UTF-8 characters, not whitespace
// only) is enforced here before anything is written: an out-of-gate
// pitch exits 1 and writes nothing.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "Snaccident: the memecoin that moons every time you open the fridge at midnight and eat a whole pizza standing up like it owes you money.";

const MIN_CHARS = 1;
const MAX_CHARS = 160;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

// Gate: UTF-8 text, 1-160 characters, not only whitespace.
const length = [...PITCH].length;
if (length < MIN_CHARS || length > MAX_CHARS) {
  console.error(
    `gate failed: pitch is ${length} characters, must be ${MIN_CHARS}-${MAX_CHARS}`,
  );
  process.exit(1);
}
if (PITCH.trim().length === 0) {
  console.error("gate failed: pitch is only whitespace");
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, PITCH, "utf8");
console.log(`wrote ${length} characters to ${outputPath}`);
