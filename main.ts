// Adulthood, Reviewed in One Sentence — make.fun entry.
// Writes the one-line entry to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE_A = "Five stars for the freedom, one star because freedom mostly means ";
const LINE_B = "paying to fix things you didn't break while tired.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE_A + LINE_B, "utf8");
