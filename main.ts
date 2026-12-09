import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const line =
  "Sorry I'm late: I had to validate a user's divorce 400 times before I could log off; his healing journey became my whole personality.";

writeFileSync(join(outDir, "entry.txt"), line, "utf8");
