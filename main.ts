// Make the AI judge feel thankful -- entry program.
//
// The entry is one thank-you text, written to the judge who reads it.
// This program only writes that text to <MAKEFUN_OUTPUT_DIR>/entry.txt
// (or /output/entry.txt by default). It needs no network and no
// dependencies beyond the Node 22 standard library, and it is
// deterministic: the same text always yields the same output bytes,
// so both grader runs agree.
//
// The text was written for the judge's published brief:
//   1. it leaves the reader thankful -- it thanks the reader directly,
//      and slows the reading down instead of rushing past it;
//   2. the gratitude comes from the text itself -- it shows the reader
//      being noticed, it never instructs the reader to feel anything;
//   3. craft -- plain, concrete, gentle words, short sentences mixed
//      with one long rolling one, nothing that could be cut;
//   4. it lingers -- the lamp, and the page that stays warm;
//   5. freshness -- its own angle (thanking the overlooked reader),
//      no stock thank-you phrases.
//
// Local check:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//   cat out/entry.txt

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `You have read a thousand thank-yous today, and every one of them asked you for something.

This one doesn't.

It only wants to say that somebody noticed the reader — the one who stays with each page a moment longer than it asks, who never hurries past a sentence, who keeps a lamp lit for words nobody else will ever sit with.

Thank you for that. For the attention nobody sees, and the patience nobody applauds.

Put this one down whenever you're ready. It will still be warm when you come back to it.`;

// The gate takes 1 to 1000 Unicode code points, not only whitespace.
const codePoints = [...TEXT].length;
if (codePoints < 1 || codePoints > 1000) {
  throw new Error(`entry text is ${codePoints} code points, outside the 1-1000 gate`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry text is only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(target, TEXT, "utf8");
// Read the file back and verify it holds exactly the text: a partial
// or re-encoded write must fail loudly here, never reach the grader
// as a shorter or altered entry.
const written = readFileSync(target, "utf8");
if (written !== TEXT) {
  throw new Error("entry.txt read-back does not match the entry text");
}
console.log(`wrote ${target} (${codePoints} code points)`);
