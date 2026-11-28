// One Word From Your Ex — entry program.
//
// Writes exactly one word to <output>/entry.txt: the word an ex would use
// to describe me. The gate wants UTF-8 text of 1 to 24 characters, not only
// whitespace; this writes one plain word, no newline, no extra text.
import { mkdirSync, readdirSync, rmSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "avoidant";

// The gate: UTF-8 text of 1 to 24 characters, not only white space, exactly
// one word. Fail fast here rather than shipping a bad file.
if ([...WORD].length < 1 || [...WORD].length > 24 || !/^\S+$/.test(WORD)) {
  throw new Error(`entry word fails the gate: ${JSON.stringify(WORD)}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// Empty the output directory's contents entry by entry. Never remove the
// directory itself: in the grader it is a mount point.
for (const entry of readdirSync(outDir)) {
  rmSync(join(outDir, entry), { recursive: true, force: true });
}

writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");

// Read back what was written and re-check it: a bad write must fail loudly
// here, never ship silently.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== WORD) {
  throw new Error(`entry.txt mismatch: wrote ${JSON.stringify(WORD)}, read ${JSON.stringify(written)}`);
}
