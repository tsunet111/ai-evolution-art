// まだ投稿していない世代をInstagramに投稿し、議事録をコメント欄に書き込む。
// Publishes unposted generations to Instagram and writes the minutes as comments.
//
//   node src/publish.mjs         本番（IG_ACCESS_TOKEN, IG_USER_ID, SITE_URL が必要）
//   node src/publish.mjs --dry   キャプションとコメントを表示するだけ
//
// Instagram API（統合ログイン／システムユーザートークン、graph.facebook.com）を使う。
// 接続先は config.json の instagram.host。Instagramログインの60日トークンを使う場合は https://graph.instagram.com に戻す。
import { loadConfig, loadGens, saveGens, loadRecord, saveRecord, upsertGen, pad } from './store.mjs';
import { buildCaption, buildComments, buildAltText } from './post-text.mjs';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  const dry = process.argv.includes('--dry');
  const config = loadConfig();
  const ig = config.instagram;
  const token = process.env.IG_ACCESS_TOKEN;
  const userId = process.env.IG_USER_ID;
  if (!dry && (!token || !userId)) throw new Error('IG_ACCESS_TOKEN and IG_USER_ID are required (or use --dry)');

  const state = loadGens();
  const pending = state.gens.filter((g) => !g.posted).slice(0, dry ? 99 : ig.maxPostsPerRun);
  if (!pending.length) { console.log('Nothing to publish.'); return; }

  const api = async (method, path, params = {}) => {
    const url = new URL(`${ig.host}/${ig.apiVersion}/${path}`);
    const body = new URLSearchParams({ ...params, access_token: token });
    const res = method === 'GET'
      ? await fetch(`${url}?${body}`)
      : await fetch(url, { method, body });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || json.error) throw new Error(`Instagram ${method} ${path}: ${JSON.stringify(json.error || json).slice(0, 500)}`);
    return json;
  };

  for (const g of pending) {
    const record = loadRecord(g.n);
    const imageUrl = `${config.siteUrl}/gen/${pad(g.n)}/image.jpg`;
    const caption = buildCaption(record, config);
    const comments = buildComments(record, config);

    if (dry) {
      console.log(`\n==================== Generation ${g.n} ====================`);
      console.log(`image: ${imageUrl}\n\n--- caption (${caption.length} chars) ---\n${caption}`);
      comments.forEach((c, i) => console.log(`\n--- comment ${i + 1}/${comments.length} (${c.length} chars) ---\n${c}`));
      continue;
    }

    // GitHub Pages に画像が出るまで待つ（Instagram側がこのURLを取りに来るため）
    await waitForUrl(imageUrl);

    console.log(`[ig] Gen ${g.n}: creating container`);
    const params = { image_url: imageUrl, caption, alt_text: buildAltText(record) };
    if (ig.isAiGenerated) params.is_ai_generated = 'true';
    const container = await api('POST', `${userId}/media`, params);

    for (let i = 0; i < 30; i++) {
      const s = await api('GET', container.id, { fields: 'status_code' });
      if (s.status_code === 'FINISHED') break;
      if (s.status_code === 'ERROR' || s.status_code === 'EXPIRED') throw new Error(`container ${s.status_code}`);
      await sleep(5000);
    }

    const media = await api('POST', `${userId}/media_publish`, { creation_id: container.id });
    const info = await api('GET', media.id, { fields: 'permalink' }).catch(() => ({}));
    console.log(`[ig] Gen ${g.n}: published ${info.permalink || media.id}`);

    const commentIds = [];
    for (const [i, message] of comments.entries()) {
      await sleep(ig.commentIntervalMs);
      try {
        const c = await api('POST', `${media.id}/comments`, { message });
        commentIds.push(c.id);
      } catch (e) {
        console.warn(`[ig] comment ${i + 1} failed: ${e.message}`);
      }
    }

    record.instagram = { mediaId: media.id, permalink: info.permalink || null, commentIds, postedAt: new Date().toISOString() };
    saveRecord(record);
    saveGens(upsertGen(state, record));
  }
}

async function waitForUrl(url, timeoutMs = 10 * 60 * 1000) {
  const end = Date.now() + timeoutMs;
  while (Date.now() < end) {
    try {
      const r = await fetch(url, { method: 'HEAD', cache: 'no-store' });
      if (r.ok && (r.headers.get('content-type') || '').includes('image')) return;
    } catch { /* retry */ }
    await sleep(15000);
  }
  throw new Error(`Image not reachable: ${url}`);
}

main().catch((e) => { console.error(e); process.exitCode = 1; });
