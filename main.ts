// DEAD LETTER — Pitch a Game in One Line (make.fun program/v1, Node 22, stdlib only).
// The program writes one pitch line (124 characters) to /output/entry.txt.
// The grader runs with cwd set to / and /output already present as a mount point,
// so the output directory itself is never removed or recreated — only its contents
// are cleared, then the entry is written. The line is written byte for byte: no
// trailing newline, so the gate counts exactly the 124 characters of the pitch.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'DEAD LETTER: you deliver mail to the dead — open one letter and you relive its sender\u2019s last day, then choose how they died.';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// /output is a mount point: never remove it, only clear what is inside it.
mkdirSync(out, { recursive: true });
for (const child of readdirSync(out)) {
  rmSync(join(out, child), { recursive: true, force: true });
}

writeFileSync(join(out, 'entry.txt'), LINE, 'utf8');
