import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entryLine =
  "★★☆☆☆ — 2026: a sleep-deprived lead doomscrolls till 3 a.m., whispers 'tomorrow' to every dream, and calls instant noodles a character arc.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entryLine + "\n", "utf8");
console.log(entryLine);
