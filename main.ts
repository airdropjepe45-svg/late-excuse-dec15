// late-excuse-dec15: one-line excuse for being late, for make.fun.
// Writes the entry line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry, 10 minutes late — I gave a tourist wrong directions and my conscience made me chase him three blocks to take them back.";

// The gate is 1-140 UTF-8 characters, not only white space; fail loudly
// rather than ship a line that would never be judged.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim() === "") {
  throw new Error(`entry line is ${LINE.length} characters, outside 1-140`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// One line, no trailing newline: the gate counts every character.
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
