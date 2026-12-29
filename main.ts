// Entry for make.fun's "Your Keys Locked Themselves Inside - One-Sentence Excuse" bounty.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "We slammed the door for dramatic effect, and now we're trapped in the fruit bowl while your takeaway goes cold in your hands.";

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR || "/output";
}

function writeExcuse(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), EXCUSE, "utf8");
}

function main(): void {
  writeExcuse(outputDir());
}

main();
