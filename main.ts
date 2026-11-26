// Entry for make-the-ai-judge-feel-thankful-20261127-1600.
// Writes one short thank-you text to entry.txt in the output directory
// (MAKEFUN_OUTPUT_DIR when the harness sets it, else /output).
// Node 22, stdlib only, no network, deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "Before the next pair of texts arrives, a small pause — the one this " +
  "sentence is making for you. You read all day at speed; thank you for " +
  "spending a few of those seconds here, slowly. Nothing is asked of you " +
  "in this one. Just rest a moment, the way a hand rests on a warm cup.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
