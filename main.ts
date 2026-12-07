// Viral AI one-line joke: writes the entry line to /output/entry.txt.
// Gate check (2026-12-08): UTF-8, 138 chars / 138 bytes, single line, within the 1-280 cap.
// Original joke: the AI writes the author's dating profile and roasts him back.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = "I asked the AI to write my dating profile, and it described me as 'a large language model of red flags with excellent prompt engineering.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
