import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Worst Line an AI Could Say: one pickup line, <=140 chars, written to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR outside the grader's sandbox).
// Chosen from 5 candidates (see candidates.txt in the work dir): a fake-precision
// compatibility report used as flirting — flat, over-helpful, faintly ominous, and
// the joke lands on the last word ("will be corrected"). 92 chars, one line.
const ENTRY =
  "You are 98.7% compatible with me. The remaining 1.3% will be corrected after our first date.";

// Gate: 1-140 chars, not only whitespace, single line, valid UTF-8 text.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 140 ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n") ||
  ENTRY.includes("\r")
) {
  throw new Error(
    `ENTRY must be one line of 1-140 non-blank chars, got ${ENTRY.length}`,
  );
}

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${join(OUTPUT_DIR, "entry.txt")}`);
