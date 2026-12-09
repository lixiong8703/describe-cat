import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Champion line, picked by a criteria-order elimination tournament over 20
// original candidates and confirmed by an R4 criteria-order re-judging
// against candidates 08, 16 and 01 (see tournament.md, R4 section):
// appearance anchor (cream coat, coffee-stain spot on her chin) and one
// exact, countable crime no other cat could wear — exactly three left
// slippers shredded, every right one untouched. Every word describes the
// cat herself; there is no event narrative and no third-party punchline.
const ENTRY =
  "Tofu, a cream cat with a coffee-stain spot on her chin, has shredded exactly three left slippers and leaves every right one untouched.";

function validate(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const chars = [...line].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry must be 1-200 characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

validate(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Write the line exactly as-is: UTF-8, no trailing newline.
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
