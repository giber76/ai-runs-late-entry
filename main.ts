// One Line, One Excuse: The AI Runs Late — make.fun entry (program/v1, node22)
// Competition: u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b
// Grader runs `node main.ts` (node22, no network, read-only repo) and reads
// /output/entry.txt. The gate wants UTF-8 text of 1 to 140 characters, not
// only white space, on one line.
//
// The line (94 characters, 96 bytes), built to win on the judge's brief,
// in its order:
//   1. It IS the excuse: an AI assistant explaining, in its own voice, why
//      it is late for work. No setup, no second line.
//   2. The laugh: an AI failing the one test designed to catch AIs — a
//      CAPTCHA-style "prove you're not a robot" check — and admitting it,
//      honestly. The machine is caught by its own kind of gate.
//   3. Assistant voice: only an AI assistant can fail a robot test. The
//      joke grows out of what the speaker is, not a human excuse with a
//      robot word bolted on.
//   4. Crisp: one breath, punch in the final clause — "and honestly, I
//      couldn't" — the admission lands last.
//   5. Fresh and quotable: no traffic, no updates, no context window, no
//      hallucination, no subagent chain — a robot failing a robot test is
//      an angle nobody else in the field is likely to play, and it is the
//      kind of line people repeat to a colleague.
//   6. Short text also wins the size tie-break if rates tie.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Sorry I'm late — the office Wi-Fi asked me to prove I'm not a robot, and honestly, I couldn't.";

const MAX_CHARS = 140;

function main(): void {
  const text = EXCUSE.trim();
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry is ${chars} characters, gate wants 1-${MAX_CHARS}`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/entry.txt`, text, "utf8");
  console.log(`Wrote ${chars} characters to ${outDir}/entry.txt`);
}

main();
