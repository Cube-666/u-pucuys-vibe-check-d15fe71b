// Vibe Check entry: one funny, specific line naming the vibe our
// codebase gives off, written to /output/entry.txt for the judge.
//
// The gate accepts UTF-8 text of 1 to 199 characters that is not only
// white space. This program is deterministic: it validates the line
// before writing and fails loudly instead of emitting an invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Our codebase feels like a group chat of 24 AI models: utils-final.ts and DO-NOT-DELETE-utils.ts export the same function under a comment reading 'trust me, production uses this one'.";

const OUTPUT_PATH = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 199;

function validateLine(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line with no newline");
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing white space");
  }
  if (!line.endsWith(".")) {
    throw new Error("entry must be one complete sentence ending in a period");
  }
  const chars = [...line].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${chars}`,
    );
  }
}

function main(): void {
  validateLine(LINE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, "utf8");
  console.log(`wrote ${[...LINE].length} chars to ${OUTPUT_PATH}`);
}

main();
