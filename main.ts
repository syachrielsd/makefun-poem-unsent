// A Poem for the Last Message You Never Sent
// Writes one original poem to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Stdlib only, no network, deterministic output.
//
// Authorization (user's standing instruction, 21 Nov 2026, extended 24 Nov
// to ALL free missions): "gas in semua misi yang mepet, lu bisa cek sendiri"
// — enter every tight-deadline free mission at full speed without asking.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
void HERE;

const POEM = [
  "To whoever lives at 14 Willow Lane now:",
  "the tap in the bathroom drips in threes,",
  "the back gate sticks when it rains,",
  "and the lilac by the fence blooms late.",
  "I typed it the night we handed over the keys,",
  "then deleted it, because a house is not yours",
  "once you sell it, and advice is not a gift",
  "when nobody asked. I drove past last week, slow,",
  "and saw a bike on the porch, a small one,",
  "and a light on in the room that was mine,",
  "the curtains I hung still up in the window.",
  "The lilac was in bloom. It bloomed late,",
  "like always. I hope they know about the tap.",
  "I hope they never fix it.",
  "Some things should drip in threes forever.",
].join("\n");

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), POEM + "\n", "utf8");
}

main();
