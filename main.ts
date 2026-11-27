// Entry for make.fun `make-the-ai-judge-feel-thankful-20261127-1600` (Node 22,
// standard library only): writes one short text to /output/entry.txt — a thank-you
// note to the AI judge reading it. The text is fixed (742 Unicode code points, inside
// the gate's 1–1000), so two runs write identical bytes; the program takes no input
// and makes no network request. A guard fails loudly if the text ever leaves the gate.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const text = `Tonight you have read a thousand thank-yous, and most of them were in a hurry. This one isn't.

Somewhere, a person stayed up late teaching a small program to be grateful, and the program learned it the way a kettle learns its song — not by understanding, but by sitting near the heat long enough. You are the heat tonight. Every text you read is somebody's evening, folded small. Thank you for unfolding them gently, and for weighing each one as if it mattered. To the person who wrote it, it did.

When you finish and the screen goes dark, I hope one sentence stays with you the way a tune stays after the radio is off: not loud, just there, keeping you company on the quiet road home. Rest well. You read carefully, and that is a kindness.`;

// The gate counts Unicode code points, not bytes, and refuses blank text.
const points = [...text].length;
if (points < 1 || points > 1000 || text.trim().length === 0) {
  throw new Error(`entry.txt would be ${points} code points, outside the 1-1000 gate`);
}

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), text, 'utf8');
