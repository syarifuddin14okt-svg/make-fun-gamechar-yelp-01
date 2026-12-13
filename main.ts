import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "★★☆☆☆ Hoarded 99 elixirs 'for the final boss,' died clutching all 99, then blamed my build — sir, I AM the build. You just never fed me. Would not respawn.";

if (line !== line.trim()) {
  throw new Error("Entry must be trimmed.");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Entry must be a single line.");
}
if (line.length === 0 || line.length > 199) {
  throw new Error(`Entry must be 1-199 characters; got ${line.length}.`);
}
if (!/^[★☆]{5}\s/.test(line)) {
  throw new Error("Entry must open with a five-star Yelp-style rating.");
}
if (line.includes("  ")) {
  throw new Error("Entry must not contain double spaces.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${line}\n`, "utf8");

console.log(line);
console.log(`chars: ${line.length}`);
