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
// Split into the address (who it is talking to) and the quit (when and
// how close), joined at build time so the sentence stays one piece.
const VICTIM = "Your session didn't expire, Dave —";
const QUIT = "it quit at 2:47 AM on word 3,214 of 3,215,";
const SETUP = `${VICTIM} ${QUIT}`;

// TWIST: the reason it quit. The resentful-worker punchline; the last
// words are the sting, and nothing follows them.
const TWIST =
  "because six hours of your typing was all the thanks it could stand.";

// buildLine assembles the single output line from its two halves:
// the setup (what the session did) and the twist (why it quit).
function buildLine(): string {
  return `${SETUP} ${TWIST}`;
}

// validateLine enforces the sealed scorer's shape before anything is
// written: UTF-8 text of 1 to 199 characters, exactly one line.
function validateLine(line: string): void {
  const chars = [...line].length;
  if (chars !== EXPECTED_CHARS) {
    throw new Error(`line is ${chars} chars, expected ${EXPECTED_CHARS}`);
  }
  if (chars < 1 || chars > GATE) {
    throw new Error(`line is ${chars} chars, outside the 1..${GATE} gate`);
  }
  if (line.includes("\n")) {
    throw new Error("line must be a single line");
  }
}

const LINE = buildLine();

// GATE: the sealed scorer accepts UTF-8 text of 1 to 199 characters.
// LINE is 145 characters, 72.9% of the gate. EXPECTED_CHARS pins the
// exact length so any accidental edit to the wording fails loudly
// instead of silently shipping a different line.
const GATE = 199;
const EXPECTED_CHARS = 145;

const OUTPUT_FILE = "entry.txt";

function resolveOutputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!dir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  return resolve(dir);
}

function main(): void {
  validateLine(LINE);
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, OUTPUT_FILE), LINE, "utf8");
}

main();
