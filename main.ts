// A house cat resigns the way HR would want it: formally, politely,
// and with a proper handover plan for whoever takes over the house.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The resignation is assembled from memo-style fragments, joined into
// exactly one line (25 words, under the 200-character gate). The joke
// is played straight: cold HR register, unmistakably feline duties —
// notice period, successor training, and a full handover of the
// wake-up shift, the litter-box round, and the laptop seat.
const fragments: string[] = [
  "I hereby tender my two weeks' notice",
  "and will train my replacement in",
  "6 a.m. wake-ups,",
  "litter-box inspection,",
  "and sitting on your laptop during meetings.",
];

const line: string = fragments.join(" ");

const outputPath: string = process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");
