// meeting-sleep-excuse
// One line, blurted at the exact moment of waking up in the meeting:
// deny the nap, point at the evidence, and let the evidence convict
// the slide deck instead of the sleeper.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const CHARACTER_CAP = 160;

// The excuse is assembled from its three beats so the structure stays
// visible: the apology to the chair, the forehead-minutes claim with
// its timestamp, and the verdict on slide 12 that lands last.
const beats: readonly string[] = [
  "Sorry, Priya, I wasn't asleep",
  "since 2:40 I've been taking minutes with my forehead: 4 pages of 'jjjjjj' in the shared doc",
  "still clearer than slide 12.",
];

function assembleExcuse(parts: readonly string[]): string {
  const [apology, claim, verdict] = parts;
  return `${apology} — ${claim}, ${verdict}`;
}

function main(): void {
  const line = assembleExcuse(beats);

  // The gate allows 1..160 characters of UTF-8 text. Count code points,
  // not bytes, so the em dash costs one character like any other.
  const length = [...line].length;
  if (length < 1 || length > CHARACTER_CAP) {
    throw new Error(`excuse is ${length} characters, cap is ${CHARACTER_CAP}`);
  }

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, line, "utf8");
}

main();
