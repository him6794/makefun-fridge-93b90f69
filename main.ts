// The 2 AM fridge excuse, for make.fun's
// u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69
// ($2, top 10 paid). Writes one funny line, under 15 words,
// to /output/entry.txt: a fridge with feelings, hangry at
// 2 AM, demolished all the snacks.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const TEXT =
  'Sorry, I demolished the snacks. At 2 AM, a fridge with feelings gets hangry.';

if (TEXT.split(/\s+/).length >= 15 || TEXT.trim().length === 0) {
  throw new Error(`line is ${TEXT.split(/\s+/).length} words, not under 15 or blank`);
}
// Verified locally: 14 words, one line, fridge voice with feelings
// getting hangry at 2 AM.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), TEXT + '\n', 'utf8');
