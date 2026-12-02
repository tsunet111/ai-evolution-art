// 1世代ぶんの進化を実行する（GitHub Actions から6時間ごとに呼ばれる）。
// Runs one generation of evolution. Called every six hours by GitHub Actions.
//
//   node src/evolve.mjs           本番（ANTHROPIC_API_KEY が必要）
//   node src/evolve.mjs --mock    試運転（APIを呼ばない）
//   node src/evolve.mjs --no-discord
import fs from 'node:fs';
import path from 'node:path';
import {
  loadConfig, loadProfessions, loadGens, saveGens, loadRecord, saveRecord, loadCode,
  loadImageBase64, upsertGen, genDir, seedFor,
} from './store.mjs';
import { createLLM } from './llm.mjs';
import { createDiscord } from './discord.mjs';
import { Meeting, selectExperts, FACILITATOR } from './meeting.mjs';
import { implement } from './implement.mjs';
import { initGen0 } from './init.mjs';
import { closeBrowser } from './render.mjs';

async function main() {
  const args = new Set(process.argv.slice(2));
  const mock = args.has('--mock');
  const config = loadConfig();
  if (!mock && !process.env.ANTHROPIC_API_KEY) throw new Error('ANTHROPIC_API_KEY is not set (use --mock for a dry run)');

  let state = loadGens();
  if (!state.gens.length) { await initGen0(); state = loadGens(); }

  const prevN = state.latest;
  const generation = prevN + 1;

  // ★ 記憶の制約：読み込むのは「直前の世代」だけ。それより前の記録は一切読まない。
  // ★ Memory rule: only the immediately previous generation is loaded. Nothing older.
  const prev = loadRecord(prevN);
  const prevCode = loadCode(prevN);
  const prevImageB64 = loadImageBase64(prevN, 'image.jpg');

  const llm = createLLM({ mock });
  const discord = createDiscord({ enabled: config.discord.enabled && !args.has('--no-discord'), forum: config.discord.forum });
  const experts = selectExperts(loadProfessions(), config.council.size);
  const seed = seedFor(generation);
  console.log(`=== Generation ${generation} === council: ${experts.map((e) => e.profession.en).join(' × ')}${mock ? ' (MOCK)' : ''}`);

  const meeting = new Meeting({ llm, config, discord, generation, prev, prevImageB64, experts });

  // 1〜4. 議論して決める
  const decision = await meeting.decide();

  // 制作
  await meeting.craftsmanPost({ ja: '決定を受け取りました。制作に入ります。', en: 'Decision received. Starting work.' });
  const craft = await implement({ llm, config, meeting, generation, seed, prevCode, prevImageB64, prevHash: prev.imageHash, decision });
  await meeting.craftsmanPost({ ja: `完成しました。\n${craft.description.ja}`, en: `Done.\n${craft.description.en}` }, craft.render.jpeg);

  // 5〜6. 命名と公式議事録
  const title = await meeting.name(craft.render.jpeg.toString('base64'), craft.description);
  const minutes = await meeting.writeMinutes();

  // 保存
  const dir = genDir(generation);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'artwork.js'), craft.code);
  fs.writeFileSync(path.join(dir, 'image.png'), craft.render.png);
  fs.writeFileSync(path.join(dir, 'image.jpg'), craft.render.jpeg);

  const record = {
    generation,
    createdAt: new Date().toISOString(),
    seed,
    imageHash: craft.render.hash,
    title,
    facilitator: FACILITATOR,
    experts,
    transcript: meeting.transcript,
    decision,
    craftsman: { notes: craft.notes, attempts: craft.attempts },
    description: craft.description,
    minutes,
    discord: discord.threadId ? { threadId: discord.threadId } : null,
    models: mock ? { mock: true } : config.models,
    llm: llm.stats(),
    instagram: null,
  };
  saveRecord(record);
  saveGens(upsertGen(state, record));
  console.log(`\n=== Generation ${generation} saved: 「${title.ja}」 "${title.en}" — ${llm.stats().calls} LLM calls ===`);
}

main()
  .catch((e) => { console.error(e); process.exitCode = 1; })
  .finally(closeBrowser);
