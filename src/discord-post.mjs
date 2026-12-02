// まだDiscordに出していない世代について、画像・公式議事録・会議の全文（添付ファイル）を1投稿で流す。
// 会議をライブ中継した世代（API版）は対象外。
// Posts, for each generation not yet on Discord: the image, the official minutes and the full transcript
// (as an attached file) in one go. Generations that were streamed live (API mode) are skipped.
//
//   node src/discord-post.mjs         本番（DISCORD_WEBHOOK_URL が必要）
//   node src/discord-post.mjs --dry   投稿内容を表示するだけ
import fs from 'node:fs';
import path from 'node:path';
import { loadConfig, loadGens, loadRecord, saveRecord, genDir } from './store.mjs';
import { createDiscord } from './discord.mjs';
import { buildTranscriptMarkdown } from './post-text.mjs';
import { CHARTER } from './charter.mjs';

const dry = process.argv.includes('--dry');
const config = loadConfig();
if (!dry && !process.env.DISCORD_WEBHOOK_URL) { console.log('DISCORD_WEBHOOK_URL is not set; skipping Discord.'); process.exit(0); }

for (const g of loadGens().gens) {
  const record = loadRecord(g.n);
  if (record.discordPost || record.discord?.threadId) continue;
  const n = record.generation;
  const header = `# 第${n}世代「${record.title.ja}」\n## Generation ${n} — "${record.title.en}"`;
  let content;
  let files = [{ data: fs.readFileSync(path.join(genDir(n), 'image.jpg')), type: 'image/jpeg', name: `gen${n}.jpg` }];
  if (n === 0) {
    content = `${header}\n\n${CHARTER.ja.map((l) => `・${l}`).join('\n')}\n\n${CHARTER.en.map((l) => `*• ${l}*`).join('\n')}`;
  } else {
    content = [
      header,
      record.experts.map((e) => `${e.emoji} ${e.profession.ja} / ${e.profession.en}`).join('\n'),
      '',
      '**公式議事録**',
      record.minutes.ja,
      '',
      '**Official minutes**',
      `*${record.minutes.en}*`,
      '',
      record.instagram?.permalink ? `Instagram: ${record.instagram.permalink}` : '',
      `${config.siteUrl}/viewer.html?g=${n}`,
      '📎 会議の全文は添付ファイル / Full transcript attached',
    ].join('\n');
    files.push({ data: Buffer.from(buildTranscriptMarkdown(record, config)), type: 'text/markdown', name: `gen${String(n).padStart(4, '0')}-transcript.md` });
  }

  if (dry) {
    console.log(`\n===== Discord: Generation ${n} =====\n${content}\n[files] ${files.map((f) => `${f.name} (${f.data.length} bytes)`).join(', ')}`);
    continue;
  }
  const discord = createDiscord({ forum: config.discord.forum });
  const msg = await discord.send({
    username: '📋 ONE DOT EVOLUTION',
    content,
    files,
    threadName: `Gen ${n} — ${record.title.en}`,
  });
  if (!msg) { console.warn(`[discord] Generation ${n} could not be posted; will retry next time.`); continue; }
  record.discordPost = { postedAt: new Date().toISOString(), threadId: discord.threadId || null };
  saveRecord(record);
  console.log(`[discord] Generation ${n} posted.`);
}
