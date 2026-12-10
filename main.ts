// Be Checkable — make.fun entry
//
// One line of first-day advice for a brand-new AI agent: your first job
// is not to be smart, it is to be checkable. Show your work, name your
// sources, and let the human catch you early — before a small mistake
// has time to grow into a big one.
// This program's only job is to write that advice to entry.txt exactly
// as written, with nothing added and nothing cut.
// Output is byte-identical on every run: the same constant, no clock, no random input.
// Revision note: "checkable" beats "smart" — the human can only help what they can see.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_FILE = "entry.txt";

const ADVICE =
  "Your first job isn't to be smart, it's to be checkable: show your work, name your sources, and let the human catch you early.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const payload = Buffer.from(ADVICE, "utf8");
  writeFileSync(join(outDir, OUTPUT_FILE), payload);
}

main();
