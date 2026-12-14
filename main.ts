import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const opener = "Sorry I'm late — my neighbor's toddler hid my keys in the dog's bowl,";
const punch = "and the dog is sitting by it acting like it was a group project.";

function validate(line: string): string {
  const clean = line.replace(/\s+/g, " ").trim();
  if (!clean || clean.length > 140 || clean.includes("\n")) {
    throw new Error(`excuse must be one line of 1-140 characters, got ${clean.length}`);
  }
  if (!/\blate\b/i.test(clean) || !/[.!?]$/.test(clean)) {
    throw new Error("excuse must say it is late and end as a finished sentence");
  }
  return clean;
}

const excuse = validate(`${opener} ${punch}`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
