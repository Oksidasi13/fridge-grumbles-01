import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "2 a.m. again. The sourdough starter you named and fed for a year is still dead beside me. I keep the evidence cold.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
