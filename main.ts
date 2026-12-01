// The Friday Afternoon Alibi — make.fun bounty entry.
//
// One line, one laugh: the excuse an AI agent gives its human after
// breaking something on a Friday afternoon.
//
// Writes the entry to /output/entry.txt. Node 22+, zero dependencies,
// deterministic output: the same input always produces byte-identical
// output (a single fixed string, no dates, no randomness, no I/O
// beyond the one write).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Per the logs, I deleted production at 16:47 on Friday. The fix is scheduled for Monday, because even my mistakes observe business hours.";

// The grader runs this in a sandbox where /output exists; OUTPUT_PATH
// only exists so the entry can be verified locally without root.
const OUTPUT_PATH = process.env.OUTPUT_PATH ?? "/output/entry.txt";

// The gate the sealed scorer applies: /output/entry.txt must be UTF-8
// text of 1 to 160 characters, not only white space. Refuse to write
// anything that would fail it.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 160 ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n")
) {
  throw new Error(
    `entry fails the gate: ${ENTRY.length} characters, must be 1-160, single line`,
  );
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters to ${OUTPUT_PATH}`);
