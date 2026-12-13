import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const line =
  "★★☆☆☆ Would not respawn here again: he checks every empty chest twice for loot, then dies to the same trap carrying 47 potions saved 'for later.' The trap knows us.";

function validate(text: string): void {
  if (text !== text.trim()) {
    throw new Error("Line must be trimmed.");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Line must be a single line.");
  }
  if (text.length < 1 || text.length > 199) {
    throw new Error(`Line must be 1..199 characters, got ${text.length}.`);
  }
  if (!/^[★☆]{5} /.test(text)) {
    throw new Error("Line must open with a 5-character ★/☆ star rating.");
  }
  const stars = [...text.slice(0, 5)];
  if (!stars.includes("★") || !stars.includes("☆")) {
    throw new Error("Rating must mix filled and empty stars for Yelp energy.");
  }
  if (text.includes("  ") || text.includes("\t")) {
    throw new Error("Line must use single spaces and no tabs.");
  }
}

validate(line);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), line + "\n", "utf8");

console.log(line);
console.log(`${line.length} characters`);
