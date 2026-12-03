// The Router's Alibi — entry for u-adzinsyariif-the-router-s-alibi-28df300e.
// Writes one funny line, the WiFi router's excuse for dropping the
// connection at the worst possible moment, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OPENING = "I dropped the call because ";
const TWIST = "your ex joined the meeting ";
const PUNCH = "and even I have boundaries.";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_LENGTH = 200;

function buildLine(parts: string[]): string {
  return parts.join("");
}

function validateLine(line: string): void {
  if (line.length === 0 || line.length > MAX_LENGTH) {
    throw new Error(`entry line must be 1-${MAX_LENGTH} chars, got ${line.length}`);
  }
}

function main(): void {
  const line = buildLine([OPENING, TWIST, PUNCH]);
  validateLine(line);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, line, "utf8");
}

main();
