// Quantum One-Liner Sprint — one-line entry.
//
// Joke mechanism: the quantum computer speaks in first person and brags about
// exploring every timeline at once, then undercuts itself — with all that
// power it still landed in the one timeline where it has to explain quantum
// computing in a single sentence — the bounty format itself is the punchline.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I explored every possible timeline simultaneously and still ended up in the one where you ask me to explain quantum computing in a single sentence.";
const MAX_CODE_POINTS = 280;

const length = [...LINE].length;
if (length < 1 || length > MAX_CODE_POINTS || LINE.trim().length === 0) {
  throw new Error(`Entry line must be 1-${MAX_CODE_POINTS} non-whitespace code points; got ${length}.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, LINE, "utf8");
chmodSync(outputPath, 0o644);
console.log(`Wrote ${length} code points to ${outputPath}: ${LINE}`);
