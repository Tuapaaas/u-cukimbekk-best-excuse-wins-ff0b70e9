import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Best Excuse Wins — one line, the funniest excuse for missing a deadline.
// Fresh angle: the deadline itself quietly rescheduled, and arguing with a
// calendar that confident felt like a losing battle.
const LINE =
  "My deadline moved itself to next Tuesday while I slept, and I didn't want to argue with a calendar that confident.";

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`Excuse must be 1-140 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r") || LINE.trim().length === 0) {
  throw new Error("Excuse must be a single non-empty line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
