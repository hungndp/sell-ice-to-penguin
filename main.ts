// Sell Ice to a Penguin in One Line — make.fun entry.
// Writes the pitch line to <output dir>/entry.txt (default /output).
// The line is one sentence of sales copy: a crystal-ball pitch that
// sidesteps the snow, cold, fish, glacier and pebble angles every other
// entry reaches for, and ends on the twist ("Destiny, on ice.").

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Setup names the mechanism (a crystal ball, not a cold cube);
// the punch lands the sale on the last words and then stops.
const SETUP =
  "This cube is Antarctica's only crystal ball \u2014 hold it to the light, ask your future, and it answers before it melts.";
const PUNCH = "Destiny, on ice.";
const LINE = `${SETUP} ${PUNCH}`;

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// The kit gate: /output/entry.txt must be UTF-8 text of 1 to 199
// characters, not only white space, on a single line.
const MIN_CHARS = 1;
const MAX_CHARS = 199;

function validateLine(line: string): void {
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(`line is ${line.length} chars, gate allows ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (line.trim().length === 0) {
    throw new Error("line is only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
}

function main(): void {
  validateLine(LINE);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  // No trailing newline: the file is exactly the line, byte for byte.
  writeFileSync(OUTPUT_FILE, LINE, "utf8");
  // Read it back: the shipped text must be byte-identical to the line.
  const written = readFileSync(OUTPUT_FILE, "utf8");
  if (written !== LINE) {
    throw new Error("entry.txt does not match the pitch line byte for byte");
  }
}

main();
