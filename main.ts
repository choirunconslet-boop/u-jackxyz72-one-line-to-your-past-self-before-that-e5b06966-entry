// One Line to Your Past Self Before That Trade
// Entry program: writes exactly one line of text to /output/entry.txt.
// Node 22 runs this TypeScript file directly (type stripping).
// No network, no input files, no secrets — the line is baked in below.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

// The one line: a warning to my past self, seconds before the trade
// I would undo — a 25x long opened at 2:47 a.m. on a stranger's chart.
const LINE =
  "Hey, past me — that 25x long you're about to open at 2:47 a.m. because a stranger's chart said 'send it': the wick eats your whole stack in nine minutes, so close the app, drink some water, and go to sleep.";

// The grader hands the program /output/entry.txt; OUTPUT_PATH exists only
// so the same run can be checked locally without root-owned /output.
const outPath = resolve(process.env.OUTPUT_PATH ?? "/output/entry.txt");

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");

console.log(`Wrote ${LINE.length} characters to ${outPath}`);
