// 会議をDiscordにライブ投稿する（Webhook）。DISCORD_WEBHOOK_URL が無ければ何もしない。
// Streams the meeting live to Discord via a webhook. No-op if DISCORD_WEBHOOK_URL is unset.
//
// - フォーラムチャンネルのWebhookなら、世代ごとに新しいスレッド（投稿）を立てる
// - 通常のテキストチャンネルなら、そのまま順に投稿する
// - 発言者ごとに username（と任意で avatar_url）を差し替えるので、4人が別々に話しているように見える

const MAX = 2000;

export function createDiscord({ webhookUrl = process.env.DISCORD_WEBHOOK_URL, forum = true, enabled = true } = {}) {
  const active = Boolean(enabled && webhookUrl);
  let threadId = null;

  async function send({ username, avatarUrl, content, file, files, threadName }) {
    const attachments = files || (file ? [file] : []);
    if (!active) return null;
    const chunks = splitText(content || '');
    let first = null;
    for (let i = 0; i < Math.max(chunks.length, 1); i++) {
      const payload = { username: sanitizeName(username), content: chunks[i] || '', allowed_mentions: { parse: [] } };
      if (avatarUrl) payload.avatar_url = avatarUrl;
      const url = new URL(webhookUrl);
      url.searchParams.set('wait', 'true');
      if (threadId) url.searchParams.set('thread_id', threadId);
      else if (forum && threadName) payload.thread_name = threadName.slice(0, 100);

      let body;
      let headers = {};
      if (attachments.length && i === chunks.length - 1) {
        body = new FormData();
        body.append('payload_json', JSON.stringify(payload));
        attachments.forEach((f, k) => body.append(`files[${k}]`, new Blob([f.data], { type: f.type }), f.name));
      } else {
        body = JSON.stringify(payload);
        headers = { 'Content-Type': 'application/json' };
      }
      const msg = await post(url, body, headers);
      if (!first) first = msg;
      // フォーラムで最初の投稿をするとスレッドが作られ、channel_id がスレッドIDになる
      if (forum && !threadId && msg?.channel_id) threadId = msg.channel_id;
    }
    return first;
  }

  async function post(url, body, headers, attempt = 1) {
    try {
      const res = await fetch(url, { method: 'POST', body, headers });
      if (res.status === 429 && attempt <= 5) {
        const j = await res.json().catch(() => ({}));
        await sleep(Math.ceil((j.retry_after || 2) * 1000) + 250);
        return post(url, body, headers, attempt + 1);
      }
      if (!res.ok) {
        console.warn(`[discord] ${res.status} ${await res.text().catch(() => '')}`.slice(0, 500));
        return null;
      }
      await sleep(600); // レート制限に余裕を持たせる
      return res.json().catch(() => null);
    } catch (e) {
      // Discordが落ちていても会議自体は止めない / never let Discord stop the meeting
      console.warn(`[discord] ${e.message}`);
      return null;
    }
  }

  return { active, send, get threadId() { return threadId; } };
}

function sanitizeName(name) {
  // Webhookのユーザー名は1〜80文字、"discord" "clyde" を含められない
  return String(name || 'Council').replace(/discord/gi, 'disc0rd').replace(/clyde/gi, 'clyd3').slice(0, 80) || 'Council';
}

export function splitText(text, max = MAX) {
  if (text.length <= max) return [text];
  const out = [];
  let rest = text;
  while (rest.length > max) {
    let cut = rest.lastIndexOf('\n', max);
    if (cut < max * 0.5) cut = max;
    out.push(rest.slice(0, cut));
    rest = rest.slice(cut).replace(/^\n/, '');
  }
  if (rest) out.push(rest);
  return out;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
