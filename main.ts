import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Hi, it's your pillow — you've flipped me six times tonight, so please pick a side and commit.";

if (entry.length > 140) {
  throw new Error(`Entry must be within 140 characters, got ${entry.length}`);
}
if (!entry.endsWith(".")) {
  throw new Error("Entry must end with a period");
}
if (entry.includes("\n")) {
  throw new Error("Entry must be a single line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, entry + "\n", "utf8");
const readBack = readFileSync(outputPath, "utf8");
if (readBack !== entry + "\n") {
  throw new Error("Read-back validation failed: entry.txt does not match entry");
}

console.log(entry);
console.log(`Characters: ${entry.length}`);
