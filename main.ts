// session-expired-one-line
// A program that writes one line to $MAKEFUN_OUTPUT_DIR/entry.txt: the
// "your session has expired, please log in again" notice, rewritten as
// funny and as painful as possible, in the expired session's own voice.
//
// The joke: the session did not expire. It quit — at 2:47 AM, one word
// short of a finished essay — because six hours of typing was all the
// thanks it could stand. Named victim, precise numbers, one mechanism,
// punchline on the final words, no coda after it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// SETUP: the session announces what it did, and when, and how close
// the work was to done. The em dash hands the sentence to the twist.
const SETUP =
  "Your session didn't expire, Dave — it quit at 2:47 AM on word 3,214 of 3,215,";

// TWIST: the reason it quit. The resentful-worker punchline; the last
// words are the sting, and nothing follows them.
const TWIST =
  "because six hours of your typing was all the thanks it could stand.";

const LINE = `${SETUP} ${TWIST}`;

// GATE: the sealed scorer accepts UTF-8 text of 1 to 199 characters.
// LINE is 145 characters, 72.9% of the gate.
const GATE = 199;

function resolveOutDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!dir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  return resolve(dir);
}

function main(): void {
  const chars = [...LINE].length;
  if (chars < 1 || chars > GATE) {
    throw new Error(`line is ${chars} chars, outside the 1..${GATE} gate`);
  }
  if (LINE.includes("\n")) {
    throw new Error("line must be a single line");
  }
  const outDir = resolveOutDir();
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
