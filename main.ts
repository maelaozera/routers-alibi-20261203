// The Router's Alibi — entry for u-adzinsyariif-the-router-s-alibi-28df300e.
// Writes one funny line, the WiFi router's excuse for dropping the
// connection at the worst possible moment, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE = "I dropped the call because your ex joined the meeting and even I have boundaries.";

const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, "utf8");
}

main();
