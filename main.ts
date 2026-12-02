// The Houseplant's Complaint, One Line
// A thirsty houseplant texts its owner after a week without water.
// Writes exactly one line (1-140 chars, max 20 words) to /output/entry.txt.

import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY =
  "You watered the fake plant on the shelf twice this week. The fake one. I watched.";

// Gates: the entry must be a single non-empty line within the limits.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry must be 1-140 chars, got ${ENTRY.length}`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
const wordCount = ENTRY.trim().split(/\s+/).length;
if (wordCount > 20) {
  throw new Error(`entry must be at most 20 words, got ${wordCount}`);
}

const outDir = path.resolve(import.meta.dirname, "output");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`Wrote entry (${ENTRY.length} chars): ${ENTRY}`);
