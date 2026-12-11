// Your Session Has Expired — one-line entry (v2).
// Prints the expired-session notice, rewritten to hurt, into
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NOTICE =
  "Your session didn't expire, Mara: it autosaved 719 times in six hours, skipped the 720th at 2:47 on purpose, and the hour you needed most is the one it didn't save.";

// Gate: exactly one line, 1-199 characters, not only whitespace.
const GATE_MAX = 199;
const lineCount = NOTICE.split("\n").length;
if (lineCount !== 1 || NOTICE.trim().length === 0 || NOTICE.length > GATE_MAX) {
  throw new Error(`notice fails the gate: ${NOTICE.length} chars (max ${GATE_MAX})`);
}

function resolveOutDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.length > 0 ? fromEnv : "/output";
}

const outDir = resolveOutDir();
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, NOTICE + "\n", "utf8");

// Read back and verify the bytes on disk are exactly the notice plus newline.
const onDisk = readFileSync(outPath, "utf8");
if (onDisk !== NOTICE + "\n") {
  throw new Error("read-back mismatch: entry.txt does not match the notice");
}
console.log(`wrote ${NOTICE.length} chars to ${outPath}`);
