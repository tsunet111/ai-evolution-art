// 第0世代（黒地に白い1ドット）を作る。すでにある場合は何もしない。
// Creates Generation 0: a single white dot on black. Does nothing if it already exists.
import fs from 'node:fs';
import path from 'node:path';
import { loadConfig, loadGens, saveGens, saveRecord, upsertGen, genDir, seedFor } from './store.mjs';
import { renderArtwork, closeBrowser } from './render.mjs';
import { CHARTER } from './charter.mjs';

export const GEN0_CODE = `// Generation 0 — a single dot.
export default function draw(canvas, { width, height }) {
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = '#fff';
  ctx.fillRect(Math.floor(width / 2), Math.floor(height / 2), 1, 1);
}
`;

export async function initGen0({ force = false } = {}) {
  const config = loadConfig();
  const state = loadGens();
  if (state.gens.some((g) => g.n === 0) && !force) {
    console.log('Generation 0 already exists.');
    return;
  }
  const { width, height } = config.canvas;
  const seed = seedFor(0);
  const r = await renderArtwork(GEN0_CODE, { width, height, seed, generation: 0, ...config.render });
  if (!r.ok) throw new Error(r.error);

  const dir = genDir(0);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'artwork.js'), GEN0_CODE);
  fs.writeFileSync(path.join(dir, 'image.png'), r.png);
  fs.writeFileSync(path.join(dir, 'image.jpg'), r.jpeg);

  const record = {
    generation: 0,
    createdAt: new Date().toISOString(),
    seed,
    imageHash: r.hash,
    title: { ja: 'はじまりの一点', en: 'The First Dot' },
    experts: [],
    charter: CHARTER,
    description: {
      ja: `黒い${width}×${height}ピクセルのキャンバスの中央に、白い1ピクセルの点がひとつだけある。`,
      en: `A single white pixel at the centre of a black ${width}×${height} canvas. Nothing else.`,
    },
    instagram: null,
  };
  saveRecord(record);
  saveGens(upsertGen(state, record));
  console.log('Generation 0 created.');
}

if (import.meta.url === `file://${process.argv[1]}`) {
  initGen0({ force: process.argv.includes('--force') })
    .catch((e) => { console.error(e); process.exitCode = 1; })
    .finally(closeBrowser);
}
