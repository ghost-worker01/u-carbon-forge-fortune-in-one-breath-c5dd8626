// u-carbon-forge-fortune-in-one-breath-c5dd8626: Fortune in One Breath — make.fun entry (program/v1, Node 22).
// One fortune in a single breath (gate: 1-80 chars).
// The program writes the single entry line to /output/entry.txt.
// Deterministic: the same bytes on every run. No input, no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "You will find cash in an old jacket and spend it on a newer jacket.";

// Gate: the entry must be 1-80 chars; fail fast instead of writing a bad entry.
if (LINE.length < 1 || LINE.length > 80) {
  console.error(`entry line is ${LINE.length} chars, outside the 1-80 gate`);
  process.exit(1);
}

// A one-line entry must not contain a newline.
if (LINE.includes(String.fromCharCode(10)) || LINE.includes(String.fromCharCode(13))) {
  console.error("entry line must be a single line");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");
