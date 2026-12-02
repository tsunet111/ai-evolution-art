// スケジュール実行版の会議進行マシン。
// 書記（スケジュール実行のClaude）は、このスクリプトが指示するとおりに各サブエージェントへ
// メッセージを渡し、返答をそのまま戻すだけ。発言順・ターン上限・形式の検査はすべてここで行う。
//
// The meeting state machine for scheduled mode. The clerk (the scheduled Claude session) only relays:
// it sends each sub-agent exactly the message this script prints, and pipes the reply back.
// Turn order, turn limits and format checks all live here, not in the clerk's judgement.
//
//   node src/council.mjs next            次にやること（誰に・何を送るか）を表示
//   node src/council.mjs reply < reply   エージェントの返答を記録して進める（標準入力）
//   node src/council.mjs crafted         制作係の完了を確認して進める
//   node src/council.mjs finish          記録をまとめて docs/gen/NNNN に保存
//   node src/council.mjs status          現在の状態
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, loadConfig, loadGens, saveGens, saveRecord, upsertGen, genDir } from './store.mjs';
import { FACILITATOR } from './meeting.mjs';
import { extractJSON, isPair } from './llm.mjs';

const WORK = path.join(ROOT, 'work');
const SESSION = path.join(WORK, 'session.json');
const TRANSCRIPT = path.join(WORK, 'transcript.jsonl');
const PJ = '{"en": "...", "ja": "..."}';

const load = () => JSON.parse(fs.readFileSync(SESSION, 'utf8'));
const save = (s) => fs.writeFileSync(SESSION, JSON.stringify(s, null, 2) + '\n');
const readT = () => fs.readFileSync(TRANSCRIPT, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l));
const pushT = (entry) => fs.appendFileSync(TRANSCRIPT, JSON.stringify(entry) + '\n');
const label = (s, id) => (id === 'F' ? 'Facilitator' : `${s.experts.find((e) => e.id === id).profession.en}${s.experts.find((e) => e.id === id).specialty ? ` (${s.experts.find((e) => e.id === id).specialty.en})` : ''}`);

function marker(ja, en) { pushT({ turn: null, phase: 'marker', speaker: 'SYS', text: { ja, en } }); }
function say(s, speaker, phase, text, extra = {}) {
  s.turn = (s.turn || 0) + 1;
  pushT({ turn: s.turn, phase, speaker, text, ...extra });
}

/** 状態から、次に必要な行動を決める / derive the pending action from the state */
function pending(s) {
  const ids = s.experts.map((e) => e.id);
  const st = s.stage || 'open';
  if (st === 'open') return { agent: 'F', kind: 'open' };
  if (st === 'intro') return { agent: ids[s.introIndex || 0], kind: 'intro' };
  if (st === 'moderate') return { agent: 'F', kind: 'moderate' };
  if (st === 'turn') return { agent: s.nextSpeaker, kind: 'turn' };
  if (st === 'draft') return { agent: 'F', kind: 'draft' };
  if (st === 'vote') return { agent: ids[s.voteIndex || 0], kind: 'vote' };
  if (st === 'decision') return { agent: 'F', kind: 'decision' };
  if (st === 'craft') return { agent: 'craftsman', kind: 'craft' };
  if (st === 'naming') return { agent: ids[s.nameIndex || 0], kind: 'naming' };
  if (st === 'title') return { agent: 'F', kind: 'title' };
  if (st === 'minutes') return { agent: 'F', kind: 'minutes' };
  if (st === 'finish') return { agent: null, kind: 'finish' };
  if (st === 'done') return { agent: null, kind: 'done' };
  throw new Error(`unknown stage ${st}`);
}

function taskText(s, p) {
  const ids = s.experts.map((e) => e.id);
  const L = s.limits;
  const members = s.experts.map((e) => `${e.id}: ${e.profession.en}`).join(', ');
  switch (p.kind) {
    case 'open':
      return `Open the meeting. Welcome the three members by their professions (${members}). In one sentence, recall what the previous council decided. Then state today's task: decide how the artwork should evolve into Generation ${s.generation}. Invite them to introduce themselves.\nReply with JSON: ${PJ}`;
    case 'intro':
      return `Introduce yourself in one short phrase that names your precise specialization within your profession. Then give your first reading of the current artwork (${WORK}/current.jpg) through the lens of your field, and an initial idea for how it should evolve.\nReply with JSON: {"specialty": {"en": "your precise specialization, 2-6 words", "ja": "専門分野（短く）"}, "en": "what you say", "ja": "同じ発言を日本語で"}`;
    case 'moderate': {
      const t = (s.discussionTurns || 0) + 1;
      const remaining = L.maxDiscussionTurns - t + 1;
      const canConclude = t > L.minDiscussionTurns && (s.spoke || []).length === ids.length;
      const notYet = ids.filter((i) => !(s.spoke || []).includes(i));
      return `Discussion turns remaining: ${remaining} (of ${L.maxDiscussionTurns}).
${canConclude ? 'If the council has clearly converged on a direction, you may close the discussion now (conclude: true).' : 'It is too early to close the discussion.'}
Otherwise choose who speaks next (${ids.join(', ')}; not ${s.lastSpeaker}, who just spoke).${notYet.length ? ` Members who have not yet spoken in this discussion: ${notYet.join(', ')}.` : ''}
Optionally put a short pointed question or prompt to them (null if not needed). As turns run out, steer towards a decision.
Reply with JSON: {"conclude": false, "next": "A", "say": {"en": "...", "ja": "..."} or null}`;
    }
    case 'turn':
      return `The facilitator has given you the floor.${s.floorQuestion ? ` They asked: "${s.floorQuestion}"` : ''} Respond to the discussion so far. Engage with what the others actually said.\nReply with JSON: ${PJ}`;
    case 'draft':
      return `Close the open discussion. Propose a draft decision that faithfully reflects where the discussion landed (not your own ideas): what to keep, and what to change. Then ask each member to accept or amend it.\nReply with JSON: {"en": "what you say, including the draft", "ja": "同じ発言を日本語で", "draft": {"keep": {"en": "...", "ja": "..."}, "change": {"en": "...", "ja": "..."}}}`;
    case 'vote':
      return `The facilitator has proposed the draft decision above. State your stance: accept, accept with an amendment you consider essential, or reject (and why). Be honest; you may accept reluctantly.\nReply with JSON: {"stance": "accept" | "amend" | "reject", "en": "what you say", "ja": "同じ発言を日本語で"}`;
    case 'decision':
      return `Announce the council's final decision. Incorporate amendments that do not contradict the majority. If someone rejected, the majority decides and the dissent is recorded. Then write the implementation brief for the craftsman: concrete, visual and specific (composition, forms, colour, density, rules/algorithms, what must be preserved from the current work), 120-300 English words. The craftsman will see only this brief, the current image and the current code.\nReply with JSON: {"en": "your announcement", "ja": "同じ発言を日本語で", "decision": {"summary": {"en": "...", "ja": "..."}, "keep": {"en": "...", "ja": "..."}, "change": {"en": "...", "ja": "..."}, "dissent": {"en": "...", "ja": "..."} or null}, "brief": "..."}`;
    case 'naming':
      return `The craftsman has finished. Look at the new artwork, Generation ${s.generation}: the image file ${WORK}/new.jpg (Read tool). Craftsman's description: "${s.craft.description.en}".
React honestly to the result in one or two sentences from your field (did it become what you hoped?), and propose a title for it. You may also support a title someone already proposed.\nReply with JSON: {"en": "what you say", "ja": "同じ発言を日本語で", "title": {"en": "...", "ja": "..."}}`;
    case 'title':
      return `Look at the new artwork too: ${WORK}/new.jpg. The members proposed titles: ${(s.titleProposals || []).map((x) => `${x.id}: "${x.title.en}" / 「${x.title.ja}」`).join('; ')}.
Settle the title the council can best agree on (you may combine proposals, but not invent a new idea). Announce it.\nReply with JSON: {"en": "your announcement", "ja": "同じ発言を日本語で", "title": {"en": "...", "ja": "..."}}`;
    case 'minutes':
      return `The meeting is over. Write the official minutes. They will be posted as a comment on Instagram, and they will be the ONLY record the next council receives (they will not see this transcript). Cover: the members and their angle; the main arguments and the real points of conflict; how it was resolved and any dissent; what was decided to keep and change; the title. Third person, past tense, vivid but factual. English at most 900 characters; Japanese at most 600 characters.\nReply with JSON: ${PJ}`;
    default:
      return '';
  }
}

function cmdNext() {
  const s = load();
  const p = pending(s);
  if (p.kind === 'done') return console.log('DONE. Nothing left to do.');
  if (p.kind === 'finish') return console.log('NEXT: run `node src/council.mjs finish`.');
  if (p.kind === 'craft') {
    return console.log(`NEXT: CRAFT.
Spawn a NEW sub-agent (the craftsman) with this exact prompt:
--- message ---
Your role and instructions are in ${WORK}/briefs/craftsman.md. Read that file now and follow it exactly. The council's decision is in ${WORK}/decision.json.
--- end ---
When it replies DONE, run \`node src/council.mjs crafted\`.`);
  }
  const t = readT();
  const seen = (s.seen || {})[p.agent] ?? 0;
  const fresh = t.slice(seen).map((e) => (e.speaker === 'SYS' ? `--- ${e.text.en} ---` : `[${e.speaker}: ${label(s, e.speaker)}] ${e.text.en}`));
  const spawned = (s.spawned || []).includes(p.agent);
  const head = spawned
    ? ''
    : `Your role and the situation are in ${WORK}/briefs/${p.agent}.md. Read that file now, then look at the image ${WORK}/current.jpg. Then carry out the task below.\n\n`;
  // 本文はファイルに書き出し、書記が送るのは短い定型文だけにする（書き写しの誤りを防ぐ）
  const outbox = path.join(WORK, 'outbox', `${p.agent}.md`);
  fs.mkdirSync(path.dirname(outbox), { recursive: true });
  fs.writeFileSync(outbox, `${head}=== NEW IN THE TRANSCRIPT SINCE YOUR LAST TURN ===
${fresh.length ? fresh.join('\n') : '(nothing new)'}

=== YOUR TASK ===
${taskText(s, p)}

=== HOW TO REPLY ===
Write ONLY the JSON object to the file ${path.join(WORK, 'inbox', p.agent + '.json')} with the Write tool. Then answer with the single word SENT.
`);
  console.log(`NEXT: ${p.kind} → agent ${p.agent} (${label(s, p.agent)})${spawned ? ' — send with SendMessage to the EXISTING agent for this role' : ' — FIRST CONTACT: spawn a NEW sub-agent for this role'}
--- message ---
It is your turn in the council meeting. Read ${outbox} and do exactly what it says.
--- end ---
When the agent answers SENT, run: node src/council.mjs reply`);
}

function fail(msg) { console.log(`REJECTED: ${msg}\nTell the same agent: "Your reply could not be accepted: ${msg}. Write the corrected JSON to the same file and answer SENT." Then run node src/council.mjs reply again.`); process.exitCode = 1; }

function cmdReply() {
  const s = load();
  const p = pending(s);
  if (!p.agent || p.agent === 'craftsman') return fail(`no agent reply is expected now (stage: ${s.stage})`);
  // 返答は inbox/<役>.json から読む（無ければ標準入力）/ read the reply from the inbox file, else stdin
  const inbox = path.join(WORK, 'inbox', `${p.agent}.json`);
  const raw = fs.existsSync(inbox) ? fs.readFileSync(inbox, 'utf8') : (process.stdin.isTTY ? '' : fs.readFileSync(0, 'utf8'));
  if (fs.existsSync(inbox)) fs.rmSync(inbox);
  const o = extractJSON(raw);
  if (!o) return fail('the reply contains no parsable JSON object');
  const ids = s.experts.map((e) => e.id);
  const L = s.limits;
  const done = () => {
    s.spawned = [...new Set([...(s.spawned || []), p.agent])];
    s.seen = { ...(s.seen || {}), [p.agent]: readT().length };
  };

  switch (p.kind) {
    case 'open':
      if (!isPair(o)) return fail('need {"en","ja"}');
      say(s, 'F', 'open', pick(o));
      marker('自己紹介と第一印象', 'Introductions and first impressions');
      s.stage = 'intro'; s.introIndex = 0; break;
    case 'intro': {
      if (!isPair(o) || !isPair(o.specialty)) return fail('need {"specialty": {"en","ja"}, "en", "ja"}');
      s.experts.find((e) => e.id === p.agent).specialty = pick(o.specialty);
      say(s, p.agent, 'intro', pick(o));
      s.introIndex = (s.introIndex || 0) + 1;
      if (s.introIndex >= ids.length) {
        marker(`自由討議（最大${L.maxDiscussionTurns}ターン）`, `Open discussion (max ${L.maxDiscussionTurns} turns)`);
        s.stage = 'moderate'; s.discussionTurns = 0; s.spoke = []; s.lastSpeaker = ids.at(-1);
      }
      break;
    }
    case 'moderate': {
      if (typeof o.conclude !== 'boolean' || (o.say != null && !isPair(o.say))) return fail('need {"conclude": bool, "next": "A", "say": {"en","ja"} or null}');
      const t = (s.discussionTurns || 0) + 1;
      const canConclude = t > L.minDiscussionTurns && s.spoke.length === ids.length;
      if (o.conclude && canConclude) {
        if (o.say) say(s, 'F', 'discussion', pick(o.say));
        marker('採決', 'Decision'); s.stage = 'draft'; break;
      }
      // 指名のルール：直前の発言者は不可。無効なら未発言者→それ以外の順で選ぶ
      let next = ids.includes(o.next) && o.next !== s.lastSpeaker ? o.next : null;
      if (!next) next = ids.find((i) => i !== s.lastSpeaker && !s.spoke.includes(i)) || ids.find((i) => i !== s.lastSpeaker);
      if (o.say) say(s, 'F', 'discussion', pick(o.say));
      s.floorQuestion = o.say ? o.say.en : null;
      s.nextSpeaker = next; s.stage = 'turn'; break;
    }
    case 'turn':
      if (!isPair(o)) return fail('need {"en","ja"}');
      say(s, p.agent, 'discussion', pick(o));
      s.discussionTurns = (s.discussionTurns || 0) + 1;
      s.spoke = [...new Set([...s.spoke, p.agent])];
      s.lastSpeaker = p.agent;
      if (s.discussionTurns >= L.maxDiscussionTurns) { marker('採決', 'Decision'); s.stage = 'draft'; } else s.stage = 'moderate';
      break;
    case 'draft':
      if (!isPair(o) || !isPair(o.draft?.keep) || !isPair(o.draft?.change)) return fail('need {"en","ja","draft":{"keep","change"}}');
      say(s, 'F', 'vote', pick(o)); s.stage = 'vote'; s.voteIndex = 0; break;
    case 'vote':
      if (!isPair(o) || !['accept', 'amend', 'reject'].includes(o.stance)) return fail('need {"stance": "accept"|"amend"|"reject", "en", "ja"}');
      say(s, p.agent, 'vote', pick(o), { stance: o.stance });
      s.votes = [...(s.votes || []), { id: p.agent, stance: o.stance }];
      s.voteIndex = (s.voteIndex || 0) + 1;
      if (s.voteIndex >= ids.length) s.stage = 'decision';
      break;
    case 'decision': {
      const d = o.decision;
      if (!isPair(o) || !isPair(d?.summary) || !isPair(d?.keep) || !isPair(d?.change) || typeof o.brief !== 'string' || o.brief.length < 40) return fail('need {"en","ja","decision":{"summary","keep","change","dissent"},"brief"}');
      say(s, 'F', 'vote', pick(o));
      s.decision = { summary: pick(d.summary), keep: pick(d.keep), change: pick(d.change), dissent: isPair(d.dissent) ? pick(d.dissent) : null, votes: s.votes, brief: o.brief };
      fs.writeFileSync(path.join(WORK, 'decision.json'), JSON.stringify(s.decision, null, 2) + '\n');
      s.stage = 'craft'; break;
    }
    case 'naming':
      if (!isPair(o) || !isPair(o.title)) return fail('need {"en","ja","title":{"en","ja"}}');
      say(s, p.agent, 'naming', pick(o), { titleProposal: pick(o.title) });
      s.titleProposals = [...(s.titleProposals || []), { id: p.agent, title: pick(o.title) }];
      s.nameIndex = (s.nameIndex || 0) + 1;
      if (s.nameIndex >= ids.length) s.stage = 'title';
      break;
    case 'title':
      if (!isPair(o) || !isPair(o.title)) return fail('need {"en","ja","title":{"en","ja"}}');
      say(s, 'F', 'naming', pick(o)); s.title = pick(o.title); s.stage = 'minutes'; break;
    case 'minutes':
      if (!isPair(o)) return fail('need {"en","ja"}');
      s.minutes = pick(o); s.stage = 'finish'; break;
    default:
      return fail(`unexpected stage ${p.kind}`);
  }
  done();
  save(s);
  console.log(`OK (${p.kind} by ${p.agent}). Now run: node src/council.mjs next`);
}

function cmdCrafted() {
  const s = load();
  if (s.stage !== 'craft') return fail(`not in the craft stage (stage: ${s.stage})`);
  const craft = (() => { try { return JSON.parse(fs.readFileSync(path.join(WORK, 'craft.json'), 'utf8')); } catch { return null; } })();
  const lastOk = s.renderAttempts?.length && s.renderAttempts.at(-1).ok;
  if (!lastOk || !fs.existsSync(path.join(WORK, 'new.jpg'))) {
    console.log('NOT READY: the last render did not succeed. If render attempts remain, tell the craftsman to fix it. If none remain, this generation has failed: delete work/ and stop (the next scheduled run starts over).');
    process.exitCode = 1; return;
  }
  if (!craft || !isPair(craft.notes) || !isPair(craft.description)) { console.log(`NOT READY: ${WORK}/craft.json is missing or invalid. Ask the craftsman to write it.`); process.exitCode = 1; return; }
  s.renderAttempts.forEach((a) => {
    pushT({ turn: null, phase: 'craft', speaker: 'SYS', text: a.ok ? { ja: `試作${a.attempt}：描画成功`, en: `Attempt ${a.attempt}: rendered` } : { ja: `試作${a.attempt}：失敗、作り直し`, en: `Attempt ${a.attempt}: failed, reworking` } });
  });
  pushT({ turn: null, phase: 'craft', speaker: 'SYS', text: { ja: `完成しました。${craft.description.ja}`, en: `Done. ${craft.description.en}` } });
  marker('完成と命名', 'The result and its title');
  s.craft = { notes: pick(craft.notes), description: pick(craft.description) };
  s.stage = 'naming'; s.nameIndex = 0;
  save(s);
  console.log('OK (craft). Now run: node src/council.mjs next');
}

function cmdFinish() {
  const s = load();
  if (s.stage !== 'finish') return fail(`not ready to finish (stage: ${s.stage})`);
  const config = loadConfig();
  const n = s.generation;
  const dir = genDir(n);
  fs.mkdirSync(dir, { recursive: true });
  fs.copyFileSync(path.join(WORK, 'artwork.js'), path.join(dir, 'artwork.js'));
  fs.copyFileSync(path.join(WORK, 'new.png'), path.join(dir, 'image.png'));
  fs.copyFileSync(path.join(WORK, 'new.jpg'), path.join(dir, 'image.jpg'));
  const record = {
    generation: n,
    createdAt: new Date().toISOString(),
    seed: s.seed,
    imageHash: s.imageHash,
    title: s.title,
    facilitator: FACILITATOR,
    experts: s.experts,
    transcript: readT(),
    decision: s.decision,
    craftsman: { notes: s.craft.notes, attempts: s.renderAttempts.map(({ attempt, ok, problem }) => ({ attempt, ok, problem })) },
    description: s.craft.description,
    minutes: s.minutes,
    discord: null,
    models: { mode: 'scheduled-task', note: 'Run by a Claude scheduled task; each role was a separate sub-agent.' },
    instagram: null,
  };
  saveRecord(record);
  saveGens(upsertGen(loadGens(), record));
  s.stage = 'done'; save(s);
  fs.rmSync(WORK, { recursive: true, force: true });
  console.log(`FINISHED: Generation ${n} 「${record.title.ja}」 "${record.title.en}" saved to docs/gen/. Now commit and push (see COUNCIL.md).`);
  void config;
}

function cmdStatus() {
  if (!fs.existsSync(SESSION)) return console.log('No meeting in progress.');
  const s = load();
  console.log(JSON.stringify({ generation: s.generation, stage: s.stage, turn: s.turn, discussionTurns: s.discussionTurns, experts: s.experts.map((e) => `${e.id}: ${e.profession.en}`) }, null, 2));
}

const pick = (p) => ({ ja: String(p.ja).trim(), en: String(p.en).trim() });

const cmd = process.argv[2];
try {
  if (!fs.existsSync(SESSION) && cmd !== 'status') throw new Error('No meeting in progress. Run `node src/council-start.mjs` first.');
  const fn = { next: cmdNext, reply: cmdReply, crafted: cmdCrafted, finish: cmdFinish, status: cmdStatus }[cmd];
  if (fn) fn(); else console.log('usage: node src/council.mjs next|reply|crafted|finish|status');
} catch (e) {
  console.error(e.message);
  process.exitCode = 1;
}
