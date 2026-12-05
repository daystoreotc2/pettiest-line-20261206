// u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c:
// "The Pettiest Line a Program Ever Delivered".
//
// The entry is one short line describing the pettiest thing a piece
// of software has ever done to a person: a smart fridge waking its
// owner at 3 a.m. over milk that expires in six days — concrete,
// absurdly small, and funny on the first read. Inside 140 characters
// (verified: 108).
//
// The program writes that line to the grader's output directory.
// The kit's competition.yaml names the output file /output/entry.txt,
// so the program writes entry.txt and also prints the line to stdout.
// No network, no randomness, Node 22 stdlib only.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = "My smart fridge woke me at 3 a.m. with a push notification: the milk I bought yesterday expires in six days.";

// Guard: the gate rejects entries over 140 characters, so fail loudly
// here rather than shipping an invalid entry.
if (TEXT.length > 140) {
  throw new Error(`entry is ${TEXT.length} chars, over the 140 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT + "\n");
console.log("wrote entry.txt");
console.log(TEXT);
