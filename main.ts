// Defend Your Weirdest Food Combo in One Line — entry program.
//
// Writes the chosen one-line defense to /output/entry.txt, exactly as
// submitted, with no network access and no randomness.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Popcorn with hot sauce and honey: crunch, burn, sweet \u2014 a three-act play in one handful, and the encore is another handful.";

const outDir = "/output";
const outPath = join(outDir, "entry.txt");

// Never delete /output itself (the grader may run with a root-owned
// output directory inside a sticky parent); only create it if missing.
mkdirSync(outDir, { recursive: true });

writeFileSync(outPath, LINE, "utf8");

// Verify the write: the output must be exactly the chosen line, so a
// corrupt or truncated write fails loudly instead of shipping bad text.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  console.error(`mismatch: ${outPath} differs from the chosen line`);
  process.exit(1);
}

console.log(`wrote ${outPath} (${LINE.length} chars, verified)`);
