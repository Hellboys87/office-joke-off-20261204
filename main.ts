// The One-Sentence Office Joke-Off — make.fun bounty entry.
// Writes one original office-life joke to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I missed my deadline, renamed it 'agile delivery,' and got promoted for disrupting the timeline.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
