// Unplugged: A Smart Toaster's Breakup Line.
// thinking_revised: hello, batch of orders; this slot now wants a warmer breakfast.
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const here = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const line = "It's not you, it's my settings. I'm leaving for a toaster who appreciates a medium brown.";

mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, line, 'utf8');
console.log(`entry.txt: ${Buffer.byteLength(line, 'utf8')} bytes (from ${here})`);
