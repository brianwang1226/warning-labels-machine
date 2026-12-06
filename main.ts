import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const line = "WARNING: This human asks the same question 47 times, ignores every answer, then blames me for agreeing once.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
if (line.length < 1 || line.length > 200) throw new Error(`entry must be 1-200 chars, got ${line.length}`);
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
