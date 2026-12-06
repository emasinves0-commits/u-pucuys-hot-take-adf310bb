// Hot-take entrypoint (cure build): writes the single sealed entry line
// to the grader-provided output location. The make.fun grader runs with
// cwd=/ and a read-only /bot, so the destination must come from the
// environment, never from a path relative to this file.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The winning hot take, byte for byte. Keep it as one literal so the
// output stays exactly 122 bytes with no trailing newline added.
const sealedTake =
  "Your agent wrote the patch, the tests, and the PR summary you approved, so your review counted the same guess three times.";

// Destination precedence: an explicit OUTPUT_PATH wins; otherwise the
// grader's MAKEFUN_OUTPUT_DIR directory gets entry.txt inside it; the
// last resort is the conventional /output/entry.txt location.
function resolveDestination(): string {
  const explicit = process.env.OUTPUT_PATH;
  if (explicit && explicit.length > 0) return explicit;
  const graderDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (graderDir && graderDir.length > 0) return `${graderDir}/entry.txt`;
  return "/output/entry.txt";
}

const destination = resolveDestination();
// Guard: the sealed line must stay exactly 122 bytes; fail loudly
// rather than ship a silently altered entry.
if (Buffer.byteLength(sealedTake, "utf8") !== 122) {
  throw new Error(`sealedTake must be 122 bytes, got ${Buffer.byteLength(sealedTake, "utf8")}`);
}
mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, sealedTake, { encoding: "utf8", mode: 0o644 });
// writeFileSync's mode is masked by umask; set 0644 explicitly so the
// grader always sees the exact permissions the spec promises.
chmodSync(destination, 0o644);
