// Funniest Cat Voicemail Greeting — u-eager-stork-81-9647-funniest-cat-voicemail-greeting-8eaad443
// Deterministic, stdlib-only, no network, no randomness, no secrets, no model call.
// Writes exactly one line — the voicemail greeting Miso the cat recorded —
// to <output dir>/entry.txt and guards the competition's gate rules itself.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const GREETING =
  "You've reached Miso. I'm asleep in the box your bed came in. Leave a message — I'll ignore it until my 4 a.m. snack.";

function main(): void {
  // One line, plain text, 1-120 characters, not only whitespace.
  if (GREETING.length === 0) throw new Error("greeting is empty");
  if (GREETING.trim().length === 0) throw new Error("greeting is only whitespace");
  if (GREETING.includes("\n") || GREETING.includes("\r")) {
    throw new Error("greeting must be a single line");
  }
  if (GREETING.length > 120) {
    throw new Error(`greeting is ${GREETING.length} characters, over the 120 limit`);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // Write the greeting exactly, with no trailing newline: entry.txt is the
  // line itself, so the gate reads one line of 1-120 characters, nothing else.
  writeFileSync(join(outDir, "entry.txt"), GREETING, "utf8");
}

main();
