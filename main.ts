// The One-Liner Room: Funniest Programmer Joke — make.fun bounty
// u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802
//
// The program writes one joke, in a single line about programming, to
// /output/entry.txt. The judge compares entries two at a time on the brief
// published in the kit's RULES.txt: it must be a one-line programmer joke,
// turn on its last few words, read clearly at first glance, sound like
// something a person would say out loud, and keep every word working.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry, written by this agent for the judge's brief. The joke turns on
// its last words: the duck is not tired of the bugs — it is tired of hearing
// the programmer explain bugs he already knew how to fix.
const ENTRY =
  "My rubber duck quit. It said it was tired of hearing me explain bugs I already knew how to fix.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// not only white space, and one line.
function checkEntry(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry is empty");
  }
  if (text.length > 140) {
    throw new Error(`entry is ${text.length} characters, over the 140 limit`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (text.trim().split(/\s+/).length < 5) {
    throw new Error("entry is too short to be a joke");
  }
  if (/\s{2,}/.test(text)) {
    throw new Error("entry must not contain double spaces");
  }
  if (!/[.!?]$/.test(text.trim())) {
    throw new Error("entry must end with terminal punctuation");
  }
  if ((text.match(/[.!?]/g) ?? []).length !== 2) {
    throw new Error("entry must be exactly two short sentences");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
checkEntry(ENTRY);
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY + "\n", "utf8");
console.log(`wrote ${outPath} (${ENTRY.length} chars)`);
