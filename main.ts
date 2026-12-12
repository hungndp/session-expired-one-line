// Your Session Has Expired: The One-Line Version That Hurts (v3)
//
// The expired-session notice, rewritten by the session itself: it
// autosaved 719 times, watched Mara spend 40 minutes softening one
// corporate sentence for the 9 AM send, and let that draft die with it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NOTICE = "Your session has expired, Mara:";
const CONFESSION =
  "I autosaved 719 times, then watched you spend 40 minutes softening 'per my last email' for the 9 AM send";
const VERDICT = "and let it die with me.";

const GATE_MAX_CHARS = 199;
// Exact-length pin: any accidental wording edit fails loudly instead of
// silently shipping a different line than the one that was graded.
const EXPECTED_CHARS = 160;
const OUTPUT_FILE = "entry.txt";

function buildLine(): string {
  return `${NOTICE} ${CONFESSION} ${VERDICT}`;
}

function validateLine(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > GATE_MAX_CHARS) {
    throw new Error(`line is ${chars} chars, gate is 1-${GATE_MAX_CHARS}`);
  }
  if (chars !== EXPECTED_CHARS) {
    throw new Error(`line is ${chars} chars, graded line is ${EXPECTED_CHARS}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
}

function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function main(): void {
  const line = buildLine();
  validateLine(line);

  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, OUTPUT_FILE);
  writeFileSync(outPath, line, "utf8");

  const written = readFileSync(outPath, "utf8");
  if (written !== line) {
    throw new Error("read-back mismatch: entry.txt does not match the line");
  }
  console.log(`wrote ${[...line].length} characters to ${outPath}`);
}

main();
