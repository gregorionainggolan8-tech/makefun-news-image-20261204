// news-image-20261204 — "Sum up 4 December's world news in one image".
//
// The entry is a newspaper front page for Friday 4 December 2026, composed
// at build time from an illustration of six vignettes (globe, parliament,
// grain, quake, chess, sun over waves, dove) with crisp typeset headlines
// for six verified stories of that day: India, the Horn of Africa hunger
// appeal, the Çorum earthquake, the World Chess Championship, the record
// El Niño, and the UAE leaving the Sudan Quad.
//
// The program itself does nothing but copy the finished image to the
// output directory as entry.png: no network, no randomness, no model
// calls, so two runs write byte-identical files.
import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const src = new URL('./entry.png', import.meta.url);

mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, 'entry.png'));

// Local guardrail only: the gate refuses pictures over 1 MiB or over
// 1024x1024, so say so on stderr instead of failing silently.
const bytes = statSync(src).size;
if (bytes > 1048576) {
  console.error(`main.ts: entry.png is ${bytes} bytes, over the 1 MiB gate limit`);
}
