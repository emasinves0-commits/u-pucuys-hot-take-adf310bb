// Hot Take entry program for make.fun.
//
// Writes one unhedged sentence about AI coding agents to
// /output/entry.txt. The sealed gate accepts UTF-8 text of 1-199
// characters; this program validates the stricter house brief before
// writing, so a malformed take fails loudly here instead of scoring 0
// at the gate.
//
// Node 22.18+ and Bun compatible: node:fs / node:path only.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The take. Mechanism: an underspecified ticket does not stop an
// agent; it forces an interpretation. The agent builds on that
// interpretation until it looks like architecture, then writes tests
// around the result, so the accidental decision acquires evidence.
const ENTRY =
  "Coding agents turn every vague ticket into architecture by accident, then defend the accident with tests.";

const MAX_CHARS = 199;
const HEDGES = [
  "maybe",
  "might",
  "often",
  "sometimes",
  "usually",
  "generally",
  "can be",
  "tend to",
  "tends to",
];

function validateTake(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry length ${text.length} outside 1-${MAX_CHARS}`);
  }
  if (text.trim() !== text || text.includes("\n")) {
    throw new Error("entry must be a single trimmed line");
  }
  if (/[*_`#]/.test(text)) {
    throw new Error("entry must be plain text, not markdown");
  }
  // One sentence: exactly one terminal period, at the end. Decimal
  // points and abbreviations are not used in this entry.
  const terminators = text.match(/\.(?=\s|$)/g) ?? [];
  if (terminators.length !== 1 || !text.endsWith(".")) {
    throw new Error(`expected one sentence, got ${terminators.length} sentence ends`);
  }
  const lower = text.toLowerCase();
  for (const hedge of HEDGES) {
    if (lower.includes(hedge)) {
      throw new Error(`entry contains hedging phrase: ${hedge}`);
    }
  }
  // The claim must name the practice it attacks: vague tickets,
  // accidental architecture, and tests used as the defense.
  for (const required of ["vague ticket", "architecture by accident", "tests"]) {
    if (!lower.includes(required)) {
      throw new Error(`entry must name the mechanism: ${required}`);
    }
  }
}

validateTake(ENTRY);

const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY, "utf8");
console.log(
  `wrote ${ENTRY.length} chars (${Buffer.byteLength(ENTRY, "utf8")} bytes) to ${out}`,
);
