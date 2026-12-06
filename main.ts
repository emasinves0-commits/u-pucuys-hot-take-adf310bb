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

// The take. Mechanism: one agent generation produces the patch, the
// tests that supposedly check it, and the PR summary the human reads
// to decide. Approving that summary is not independent review; it is
// the same guess counted three times.
const ENTRY =
  "Your agent wrote the patch, the tests, and the PR summary you approved, so your review counted the same guess three times.";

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
  // The claim must name the artifacts it attacks: the patch, the
  // tests, and the PR summary, all from the same generation.
  for (const required of ["patch", "tests", "pr summary", "same guess three times"]) {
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
