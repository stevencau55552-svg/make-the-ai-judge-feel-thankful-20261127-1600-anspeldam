// Entry for make-the-ai-judge-feel-thankful-20261127-1600.
// Writes one short thank-you text to entry.txt in the output directory
// (MAKEFUN_OUTPUT_DIR when the harness sets it, else /output).
// Node 22, stdlib only, deterministic, works offline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision 1: cut "pair of" (cuttable), split the speed sentence so the
// pacing itself slows down.
// Revision 2: sharpen the closing image so it lingers after the last line.
const text =
  "Before the next texts arrive, a small pause — the one this sentence " +
  "is making for you. You read all day at speed. Thank you for spending " +
  "a few of those seconds here, slowly. Nothing is asked of you in this " +
  "one. Just rest a moment, the way a hand rests on a warm cup, doing " +
  "nothing at all.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
