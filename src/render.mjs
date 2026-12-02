// 作品コード（artwork.js）をヘッドレスChromiumで描画し、PNGとJPEGを返す。
// Renders artwork.js in headless Chromium and returns PNG + JPEG buffers.
//
// 作品コードの約束 / Artwork contract:
//   export default function draw(canvas, { width, height, random, generation, seed }) { ... }
//   - async でもよい / may be async
//   - Canvas 2D でも WebGL でもよい（WebGL は preserveDrawingBuffer: true）
//   - 外部通信は遮断される / all network access is blocked
//   - Math.random と random() はシード固定 / Math.random and random() are seeded
import { chromium } from 'playwright';
import crypto from 'node:crypto';
import fs from 'node:fs';

const ORIGIN = 'https://render.local';

function pageHtml({ width, height, seed, generation }) {
  return `<!doctype html>
<html><head><meta charset="utf-8">
<style>html,body{margin:0;padding:0;background:#000;overflow:hidden}canvas{display:block;width:${width}px;height:${height}px}</style>
</head><body>
<canvas id="c" width="${width}" height="${height}"></canvas>
<script>
(function () {
  var s = ${seed} >>> 0;
  function mulberry32() {
    s = (s + 0x6D2B79F5) | 0;
    var t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  window.__random = mulberry32;
  Math.random = mulberry32;
})();
</script>
<script type="module">
try {
  const mod = await import('./artwork.js');
  if (typeof mod.default !== 'function') throw new Error('artwork.js must export a default function draw(canvas, ctx)');
  const canvas = document.getElementById('c');
  await mod.default(canvas, { width: ${width}, height: ${height}, random: window.__random, generation: ${generation}, seed: ${seed} });
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  window.__done = { ok: true };
} catch (e) {
  window.__done = { ok: false, error: String((e && e.stack) || e) };
}
</script>
</body></html>`;
}

// Playwright 同梱の Chromium が無い環境（Claude のスケジュール実行など）では、入っている Chrome を使う
function executablePath() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  try { if (fs.existsSync(chromium.executablePath())) return undefined; } catch { /* not installed */ }
  return ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find((p) => fs.existsSync(p));
}

let browserPromise = null;
async function getBrowser() {
  if (!browserPromise) {
    browserPromise = chromium.launch({
      executablePath: executablePath(),
      args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
    });
  }
  return browserPromise;
}

export async function closeBrowser() {
  if (browserPromise) {
    const b = await browserPromise;
    browserPromise = null;
    await b.close();
  }
}

/**
 * @returns {Promise<{ok:true,png:Buffer,jpeg:Buffer,hash:string,logs:string[]}|{ok:false,error:string,logs:string[]}>}
 */
export async function renderArtwork(code, { width, height, seed, generation, timeoutMs = 60000, jpegQuality = 95 }) {
  const browser = await getBrowser();
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  const logs = [];
  page.on('console', (m) => { if (logs.length < 50) logs.push(`[${m.type()}] ${m.text()}`.slice(0, 500)); });
  page.on('pageerror', (e) => logs.push(`[pageerror] ${String(e).slice(0, 1000)}`));

  // render.local だけを配信し、それ以外の通信はすべて遮断する
  await page.route('**/*', (route) => {
    const url = route.request().url();
    if (url === `${ORIGIN}/`) return route.fulfill({ contentType: 'text/html', body: pageHtml({ width, height, seed, generation }) });
    if (url === `${ORIGIN}/artwork.js`) return route.fulfill({ contentType: 'text/javascript', body: code });
    return route.abort();
  });

  try {
    await page.goto(`${ORIGIN}/`, { waitUntil: 'load', timeout: timeoutMs });
    await page.waitForFunction(() => window.__done, null, { timeout: timeoutMs });
    const done = await page.evaluate(() => window.__done);
    if (!done.ok) return { ok: false, error: done.error, logs };
    const canvas = page.locator('#c');
    const png = await canvas.screenshot({ type: 'png', timeout: timeoutMs });
    const jpeg = await canvas.screenshot({ type: 'jpeg', quality: jpegQuality, timeout: timeoutMs });
    const hash = crypto.createHash('sha256').update(png).digest('hex');
    return { ok: true, png, jpeg, hash, logs };
  } catch (e) {
    return { ok: false, error: `Render failed or timed out: ${e.message}`, logs };
  } finally {
    await context.close();
  }
}
