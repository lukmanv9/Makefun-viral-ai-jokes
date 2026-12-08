// Viral AI one-line joke: writes the entry line to /output/entry.txt.
// Gate check (2026-12-08, hyper-specificity revision): UTF-8, 147 chars / 147 bytes, single line, within the 1-280 cap.
// Revised joke: the AI writes the author's dating profile — height, emotional unavailability, and 47 chatbot greetings.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = "I asked the AI to write my dating profile and it called me '6'1\", emotionally unavailable, and fluent in 47 ways to say good morning to a chatbot.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
