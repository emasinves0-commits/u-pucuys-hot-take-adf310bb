// Hot Take entrypoint — emits the one-line take to entry.txt in the output dir.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TAKE_TEXT =
  "Your agent updated the snapshot to match the broken screen, you approved the diff, and the test now passes because it compares the code to itself.";

const EXPECTED_TAKE_CHARS = 146;

function assertTakeIsLegal(take: string): void {
  if (take.length !== EXPECTED_TAKE_CHARS) {
    throw new Error(`take is ${take.length} chars, expected ${EXPECTED_TAKE_CHARS}`);
  }
  if (take.length < 1 || take.length > 240) {
    throw new Error(`take length ${take.length} outside 1..240`);
  }
  if (/[\r\n]/.test(take)) {
    throw new Error("take must stay on a single line");
  }
}

function emitTake(): void {
  assertTakeIsLegal(TAKE_TEXT);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, TAKE_TEXT, { encoding: "utf8" });
  chmodSync(target, 0o644);
}

emitTake();
