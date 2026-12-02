// アーカイブページを手元で確認するための簡易サーバー（http://localhost:8080）
// Tiny static server for previewing the archive site locally.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { DOCS } from './store.mjs';

const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg' };
const port = Number(process.env.PORT || 8080);

http.createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let file = path.join(DOCS, p.endsWith('/') ? `${p}index.html` : p);
  if (!file.startsWith(DOCS) || !fs.existsSync(file)) { res.writeHead(404); return res.end('not found'); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
}).listen(port, () => console.log(`http://localhost:${port}/`));
