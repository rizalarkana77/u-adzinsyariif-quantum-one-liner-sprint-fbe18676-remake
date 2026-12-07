// Quantum One-Liner Sprint entry (remake; Node 22, standard library only).
// Writes exactly one line (at most 280 characters) to entry.txt in the
// output directory. Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The line is fixed, so two runs write identical bytes. The gate wants
// UTF-8 text of 1 to 280 characters, not only white space; the line below
// is 87 characters.
//
// The joke: a quantum computer with stage fright. It had the answer ready,
// then being observed collapsed it — and it can no longer tell its answers
// from itself.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  'I had the answer all worked out, then someone observed me and I forgot which one I was.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line + '\n', 'utf8');
