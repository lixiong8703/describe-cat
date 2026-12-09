import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Champion line, picked by a criteria-order elimination tournament over 20
// original candidates (see the build record): appearance anchor (fat calico,
// thumb-shaped forehead patch), real behaviour (keyboard, only on video
// calls), a specific crime (the exact string typed into the boss's chat),
// and the true consequence as the punchline (the boss replied 'same').
const ENTRY =
  "Waffles, a fat calico with a thumb-shaped patch on her forehead, sits on my keyboard only during video calls, typed ';;;;;;;;' into my boss's chat, and got back 'same'.";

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
