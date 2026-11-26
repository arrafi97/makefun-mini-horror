// make.fun entry: "Two-Sentence Horror"
// Writes a horror story of exactly two sentences (up to 400 characters)
// to <output>/entry.txt.
// Node 22 standard library only, no network, deterministic output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The baby monitor had been unplugged for three years, ever since we moved in. Last night it crackled to life and a small voice whispered, 'Mummy, the man in the attic says it's your turn to hide.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const chars = [...LINE].length;
const sentences = LINE.split(/(?<=[.!?])\s+/).length;
if (chars < 1 || chars > 400 || LINE.trim() === "" || sentences !== 2) {
  throw new Error(
    `entry must be exactly two sentences, 1-400 characters, got ${chars} chars in ${sentences} sentences`,
  );
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote entry.txt (${chars} chars, ${sentences} sentences)`);
