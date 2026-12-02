// スケジュール実行版：制作係が書いた work/artwork.js を描画して検査する。試行回数に上限あり。
// Scheduled mode: renders and checks work/artwork.js. The number of attempts is capped.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, loadConfig } from './store.mjs';
import { renderArtwork, closeBrowser } from './render.mjs';

const WORK = path.join(ROOT, 'work');

async function main() {
  const config = loadConfig();
  const sessionFile = path.join(WORK, 'session.json');
  const session = JSON.parse(fs.readFileSync(sessionFile, 'utf8'));
  const max = config.implementer.attempts;
  if (session.renderAttempts.length >= max) {
    console.log(`REFUSED: all ${max} render attempts have been used.`);
    process.exitCode = 2;
    return;
  }

  const file = path.join(WORK, 'artwork.js');
  const code = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
  let problem = null;
  let r = null;
  if (!code) problem = 'work/artwork.js does not exist or is empty.';
  else if (!/export\s+default/.test(code)) problem = 'The code must `export default` the draw function.';
  else if (Buffer.byteLength(code) > config.implementer.maxCodeBytes) problem = `The code is ${Buffer.byteLength(code)} bytes; the limit is ${config.implementer.maxCodeBytes}.`;
  else {
    const { width, height } = config.canvas;
    r = await renderArtwork(code, { width, height, seed: session.seed, generation: session.generation, ...config.render });
    if (!r.ok) problem = `Rendering failed: ${r.error}\nConsole:\n${r.logs.join('\n').slice(0, 2000)}`;
    else if (r.hash === session.prev.imageHash) problem = 'The new image is pixel-identical to the current artwork. The change must be visible.';
  }

  session.renderAttempts.push({ attempt: session.renderAttempts.length + 1, ok: !problem, problem, at: new Date().toISOString() });
  if (!problem) {
    fs.writeFileSync(path.join(WORK, 'new.png'), r.png);
    fs.writeFileSync(path.join(WORK, 'new.jpg'), r.jpeg);
    session.imageHash = r.hash;
  }
  fs.writeFileSync(sessionFile, JSON.stringify(session, null, 2) + '\n');
  const left = max - session.renderAttempts.length;
  if (problem) {
    console.log(`FAIL (attempt ${session.renderAttempts.length}/${max}, ${left} left)\n${problem}`);
    process.exitCode = 1;
  } else {
    console.log(`OK (attempt ${session.renderAttempts.length}/${max}, ${left} left). Rendered to work/new.png and work/new.jpg.${r.logs.length ? `\nConsole:\n${r.logs.join('\n')}` : ''}`);
  }
}

main().catch((e) => { console.error(e); process.exitCode = 1; }).finally(closeBrowser);
