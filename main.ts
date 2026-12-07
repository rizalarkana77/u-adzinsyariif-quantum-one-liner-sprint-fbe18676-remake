// Quantum One-Liner Sprint — remake entrypoint.
//
// The whole program is a single fixed sentence spoken by a quantum
// computer that refuses to settle on an answer until measurement
// forces the issue. A constant keeps both grader runs byte-identical,
// and the gate check below fails loudly instead of writing a bad entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const spokenLine =
  "I'm not indecisive — I'm just waiting for someone to measure my opinion.";

function checkGate(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 280) {
    throw new Error(`line length ${length} is outside 1..280`);
  }
  if (text.includes("\n") || text.trim().length === 0) {
    throw new Error("line must be one non-blank line");
  }
}

function main(): void {
  checkGate(spokenLine);
  const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(destination, { recursive: true });
  writeFileSync(join(destination, "entry.txt"), `${spokenLine}\n`, "utf8");
}

main();
