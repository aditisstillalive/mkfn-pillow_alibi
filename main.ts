// The Pillow's Alibi — entry program.
// Writes one line, spoken by the pillow, to /output/entry.txt after checking the gate
// (1–160 characters, a single line).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You drooled on my cool side and kept me in a headlock till 8:41 on interview day—I'm the hostage, not the accomplice.";

const chars = [...LINE].length;
if (chars > 160 || LINE.includes("\n")) throw new Error(`bad line: ${chars} chars`);

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`${chars} chars, ${Buffer.byteLength(LINE)} bytes\n${LINE}`);
