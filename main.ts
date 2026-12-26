import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Copies the bundled picture — a headbanded octopus chef running a
// whole ramen kitchen at once, arms lifting noodles, ladling broth,
// placing eggs and fanning steam over a counter of finished bowls —
// to the output directory. Wordless, warm lantern light, motion in
// every arm. Deterministic.
const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const source = join(here, "entry.png");
const target = join(outDir, "entry.png");
mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
