// スケジュール実行版：会議の準備。直前の世代だけを work/ に取り出し、専門家を抽選し、各役の指示書を作る。
// Scheduled mode: prepares a meeting. Copies ONLY the previous generation into work/, draws the
// specialists at random, and writes a brief for each role. See COUNCIL.md.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, loadConfig, loadProfessions, loadGens, loadRecord, genDir, seedFor } from './store.mjs';
import { selectExperts } from './meeting.mjs';
import { expertSystem, facilitatorSystem, craftsmanSystem, previousMinutesText } from './prompts.mjs';
import { initGen0 } from './init.mjs';
import { closeBrowser } from './render.mjs';

export const WORK = path.join(ROOT, 'work');

async function main() {
  const config = loadConfig();
  if (fs.existsSync(path.join(WORK, 'session.json')) && !process.argv.includes('--force')) {
    throw new Error('work/session.json already exists. A previous run did not finish. Delete work/ (or pass --force) and start again.');
  }
  fs.rmSync(WORK, { recursive: true, force: true });
  fs.mkdirSync(path.join(WORK, 'briefs'), { recursive: true });
  fs.mkdirSync(path.join(WORK, 'inbox'), { recursive: true });

  let state = loadGens();
  if (!state.gens.length) { await initGen0(); state = loadGens(); }
  const prevN = state.latest;
  const generation = prevN + 1;

  // ★ 記憶の制約：直前の世代だけを取り出す / only the previous generation
  const prev = loadRecord(prevN);
  fs.copyFileSync(path.join(genDir(prevN), 'image.jpg'), path.join(WORK, 'current.jpg'));
  fs.copyFileSync(path.join(genDir(prevN), 'image.png'), path.join(WORK, 'current.png'));
  fs.copyFileSync(path.join(genDir(prevN), 'artwork.js'), path.join(WORK, 'current.js'));
  const prevMinutes = previousMinutesText(prev);
  fs.writeFileSync(path.join(WORK, 'previous-minutes.md'), prevMinutes + '\n');

  const experts = selectExperts(loadProfessions(), config.council.size);
  const L = config.meeting;
  const members = experts.map((e) => `${e.id}: ${e.profession.en} (${e.profession.ja})`).join(' / ');

  const situation = `## The situation
You are deciding Generation ${generation}.
The current artwork (Generation ${prevN}, titled "${prev.title.en}" / 「${prev.title.ja}」) is the image file \`${WORK}/current.jpg\`. Look at it now with the Read tool.

### The only record you have: minutes of the previous meeting
${prevMinutes}

(Everything before that has been forgotten.)

### Today's council
${members} — moderated by the Facilitator (F).
Open discussion: at least ${L.minDiscussionTurns} and at most ${L.maxDiscussionTurns} turns.`;

  const rules = `## Rules of this session
- This is a live meeting relayed by a clerk. Every message from the clerk contains the new lines of the transcript since your last turn, followed by your task. Read them, then reply.
- Deliver your turn exactly as the clerk's message says: write ONLY the JSON object the task asks for to your inbox file, then answer SENT.
- Do not open any file except the image files the clerk names (\`${WORK}/current.jpg\`, later \`${WORK}/new.jpg\`). In particular never look inside \`docs/\`: the earlier history of the artwork must stay forgotten.
- Do not run commands, and do not write any file except your own inbox file.`;

  const brief = (title, system) => `# ${title}\n\n${system}\n\n${situation}\n\n${rules}\n`;
  fs.writeFileSync(path.join(WORK, 'briefs', 'F.md'), brief('You are the Facilitator (F)', facilitatorSystem()));
  for (const e of experts) {
    const others = experts.filter((o) => o !== e);
    fs.writeFileSync(path.join(WORK, 'briefs', `${e.id}.md`), brief(`You are member ${e.id}`, expertSystem(e, others)));
  }
  const { width, height } = config.canvas;
  fs.writeFileSync(path.join(WORK, 'briefs', 'craftsman.md'), `# You are the craftsman

${craftsmanSystem({ width, height, maxCodeBytes: config.implementer.maxCodeBytes }).replace(/OUTPUT FORMAT[\s\S]*$/, '')}
## How you work in this session
1. Look at the current artwork \`${WORK}/current.jpg\` (Read tool) and read its code \`${WORK}/current.js\`.
2. Read the council's decision in \`${WORK}/decision.json\` (summary, keep, change, brief).
3. Write the complete new artwork code to \`${WORK}/artwork.js\`.
4. Run \`cd ${ROOT} && node src/council-render.mjs\`. It renders \`${WORK}/artwork.js\` to \`${WORK}/new.png\` / \`${WORK}/new.jpg\` and prints OK or the error.
5. If it failed, fix and run again. If it succeeded, look at \`${WORK}/new.png\`. If the result clearly does not realise the decision, you may revise and render again. You have at most ${config.implementer.attempts} renders in total; the script refuses more.
6. Finally write \`${WORK}/craft.json\`:
   {"notes": {"en": "what you changed and how, 1-3 sentences", "ja": "同じ内容を日本語で"}, "description": {"en": "a plain description of what the new artwork now is, for someone who cannot see it, 2-4 sentences", "ja": "同じ内容を日本語で"}}
7. Reply with one line: DONE, or FAILED and why.

Do not open any other files, and never look inside \`docs/\`.
`);

  const session = {
    generation, seed: seedFor(generation), startedAt: new Date().toISOString(),
    prev: { n: prevN, imageHash: prev.imageHash, title: prev.title },
    experts, limits: L, renderAttempts: [],
  };
  fs.writeFileSync(path.join(WORK, 'session.json'), JSON.stringify(session, null, 2) + '\n');
  fs.writeFileSync(path.join(WORK, 'transcript.jsonl'), '');

  console.log(`Generation ${generation} prepared.`);
  console.log(`Council: ${members}`);
  console.log(`Briefs: ${WORK}/briefs/F.md, ${experts.map((e) => `${WORK}/briefs/${e.id}.md`).join(', ')}, ${WORK}/briefs/craftsman.md`);
  console.log(`Discussion turns: min ${L.minDiscussionTurns}, max ${L.maxDiscussionTurns}`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((e) => { console.error(e.message); process.exitCode = 1; }).finally(closeBrowser);
}
