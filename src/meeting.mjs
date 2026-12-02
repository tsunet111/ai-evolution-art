// 評議会：進行役＋専門家3人が、1発言ずつ本当に議論する。
// The council: a facilitator and three specialists, each a separate AI call, taking real turns.
//
// 流れ / Flow
//   1. 開会（進行役）
//   2. 自己紹介と第一印象（3人が順に1回ずつ）
//   3. 自由討議（進行役が毎ターン次の発言者を指名。上限ターン数あり。早めに結論も可）
//   4. まとめ案（進行役）→ 3人が賛否・修正を表明 → 決定（進行役）
//   ── 制作（evolve.mjs 側）──
//   5. 完成品を見て、3人が感想とタイトル案 → 進行役が命名
//   6. 公式議事録（進行役。Instagramのコメントと次回の会議に使う）
import crypto from 'node:crypto';
import { expertSystem, facilitatorSystem, situationText, pairHint } from './prompts.mjs';
import { isPair } from './llm.mjs';

const IDS = ['A', 'B', 'C', 'D', 'E'];
const EMOJI = ['🔷', '🔶', '🟣', '🟢', '🔴'];
export const FACILITATOR = { id: 'F', name: { ja: '進行役', en: 'Facilitator' }, emoji: '🎙️' };

export function selectExperts(professions, n = 3) {
  const pool = [...professions];
  const picked = [];
  while (picked.length < n && pool.length) {
    picked.push(pool.splice(crypto.randomInt(pool.length), 1)[0]);
  }
  return picked.map((p, i) => ({ id: IDS[i], profession: p, specialty: null, emoji: EMOJI[i] }));
}

export function speakerLabel(p, lang = 'en') {
  if (p.id === 'F') return p.name[lang];
  const spec = p.specialty ? (lang === 'en' ? ` (${p.specialty.en})` : `（${p.specialty.ja}）`) : '';
  return `${p.profession[lang]}${spec}`;
}

export class Meeting {
  constructor({ llm, config, discord, generation, prev, prevImageB64, experts }) {
    Object.assign(this, { llm, config, discord, generation, prev, prevImageB64, experts });
    this.transcript = [];
    this.turn = 0;
    this.limits = config.meeting;
  }

  // ───────── 共通 ─────────
  byId(id) { return id === 'F' ? FACILITATOR : this.experts.find((e) => e.id === id); }

  membersLine() {
    return this.experts.map((e) => `${e.id}: ${speakerLabel(e)}`).join(' / ');
  }

  transcriptText() {
    if (!this.transcript.length) return '(the meeting has not started yet)';
    return this.transcript
      .map((t) => (t.speaker === 'SYS' ? `--- ${t.text.en} ---` : `[${t.speaker}: ${speakerLabel(this.byId(t.speaker))}] ${t.text.en}`))
      .join('\n');
  }

  baseContent(extraImages = []) {
    return [
      { type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: this.prevImageB64 } },
      ...extraImages,
      { type: 'text', text: situationText({ generation: this.generation, prev: this.prev, members: `${this.membersLine()} — moderated by the Facilitator (F)` }) },
    ];
  }

  async say(speakerId, text, phase, extra = {}) {
    this.turn++;
    const entry = { turn: this.turn, phase, speaker: speakerId, text, ...extra };
    this.transcript.push(entry);
    const p = this.byId(speakerId);
    console.log(`\n[${phase}] ${speakerId} ${speakerLabel(p)}:\n  ${text.ja}\n  ${text.en}`);
    await this.discord.send({
      username: `${p.emoji} ${speakerLabel(p, 'en')} / ${speakerLabel(p, 'ja')}`,
      content: `${text.ja}\n\n*${text.en}*`,
      threadName: this.threadName(),
    });
    return entry;
  }

  async marker(text) {
    this.transcript.push({ turn: null, phase: 'marker', speaker: 'SYS', text });
    await this.discord.send({ username: '📋 Council / 評議会', content: `**― ${text.ja} / ${text.en} ―**`, threadName: this.threadName() });
  }

  threadName() {
    return `Gen ${this.generation} — ${this.experts.map((e) => e.profession.en).join(' × ')}`;
  }

  async facilitator(kind, task, validate, mockCtx = {}) {
    return this.llm.askJSON({
      kind,
      model: this.config.models.council,
      maxTokens: this.config.council.maxTokens,
      system: facilitatorSystem(),
      content: [...this.baseContent(this.extraImages || []), { type: 'text', text: `\n=== TRANSCRIPT SO FAR ===\n${this.transcriptText()}\n\n=== YOUR TASK ===\n${task}` }],
      mockCtx: { meeting: this, ...mockCtx },
    }, validate);
  }

  async expert(e, kind, task, validate = isPair, mockCtx = {}) {
    const others = this.experts.filter((o) => o !== e);
    return this.llm.askJSON({
      kind,
      model: this.config.models.council,
      maxTokens: this.config.council.maxTokens,
      system: expertSystem(e, others),
      content: [...this.baseContent(this.extraImages || []), {
        type: 'text',
        text: `\nYou are member ${e.id}.\n\n=== TRANSCRIPT SO FAR ===\n${this.transcriptText()}\n\n=== YOUR TURN ===\n${task}`,
      }],
      mockCtx: { meeting: this, expert: e, ...mockCtx },
    }, validate);
  }

  // ───────── 1〜4: 進化の方向を決める ─────────
  async decide() {
    const L = this.limits;
    await this.discord.send({
      username: '📋 Council / 評議会',
      content: `# Generation ${this.generation}\n${this.experts.map((e) => `${e.emoji} ${e.profession.en} / ${e.profession.ja}`).join('\n')}\n\n*現在の作品 / Current artwork: 「${this.prev.title.ja}」 "${this.prev.title.en}"*`,
      file: { data: Buffer.from(this.prevImageB64, 'base64'), type: 'image/jpeg', name: `gen${this.generation - 1}.jpg` },
      threadName: this.threadName(),
    });

    // 1. 開会
    const open = await this.facilitator('fac_open',
      `Open the meeting. Welcome the three members by their professions (${this.membersLine()}). In one sentence, recall what the previous council decided. Then state today's task: decide how the artwork should evolve into Generation ${this.generation}. Invite them to introduce themselves. Reply ${pairHint}.`,
      isPair);
    await this.say('F', open, 'open');

    // 2. 自己紹介と第一印象
    await this.marker({ ja: '自己紹介と第一印象', en: 'Introductions and first impressions' });
    for (const e of this.experts) {
      const r = await this.expert(e, 'expert_intro',
        `Introduce yourself in one short phrase that names your precise specialization within your profession. Then give your first reading of the current artwork through the lens of your field, and an initial idea for how it should evolve.
Reply with JSON: {"specialty": {"en": "your precise specialization, 2-6 words", "ja": "専門分野（短く）"}, "en": "what you say", "ja": "同じ発言を日本語で"}`,
        (o) => isPair(o) && isPair(o.specialty));
      e.specialty = r.specialty;
      await this.say(e.id, { ja: r.ja, en: r.en }, 'intro');
    }

    // 3. 自由討議
    await this.marker({ ja: `自由討議（最大${L.maxDiscussionTurns}ターン）`, en: `Open discussion (max ${L.maxDiscussionTurns} turns)` });
    let last = this.experts.at(-1).id;
    const spoke = new Set();
    for (let t = 1; t <= L.maxDiscussionTurns; t++) {
      const remaining = L.maxDiscussionTurns - t + 1;
      const canConclude = t > L.minDiscussionTurns;
      const ids = this.experts.map((e) => e.id);
      const mod = await this.facilitator('fac_moderate',
        `Discussion turns remaining: ${remaining} (of ${L.maxDiscussionTurns}).
${canConclude ? 'If the council has clearly converged on a direction, you may close the discussion now (conclude: true).' : 'It is too early to close the discussion.'}
Otherwise choose who speaks next (${ids.join(', ')}; not ${last}, who just spoke). ${[...ids].filter((i) => !spoke.has(i)).length ? `Members who have not yet spoken in this discussion: ${ids.filter((i) => !spoke.has(i)).join(', ')}.` : ''}
Optionally, put a short pointed question or prompt to them (null if not needed). As turns run out, steer towards a decision.
Reply with JSON: {"conclude": false, "next": "A", "say": {"en": "...", "ja": "..."} or null}`,
        (o) => typeof o.conclude === 'boolean' && (o.conclude || ids.includes(o.next)) && (o.say == null || isPair(o.say)),
        { t, ids, last });

      if (mod.conclude && canConclude && spoke.size === ids.length) break;
      let next = ids.includes(mod.next) && mod.next !== last ? mod.next : ids.find((i) => i !== last && !spoke.has(i)) || ids.find((i) => i !== last);
      if (mod.say) await this.say('F', mod.say, 'discussion');
      const e = this.byId(next);
      const r = await this.expert(e, 'expert_turn',
        `The facilitator has given you the floor.${mod.say ? ` They asked: "${mod.say.en}"` : ''} Respond to the discussion so far. Engage with what the others said.
Reply with JSON: ${pairHint}`, isPair, { t });
      await this.say(e.id, r, 'discussion');
      spoke.add(next);
      last = next;
    }

    // 4. まとめ案 → 賛否 → 決定
    await this.marker({ ja: '採決', en: 'Decision' });
    const draft = await this.facilitator('fac_draft',
      `Close the open discussion. Propose a draft decision that faithfully reflects where the discussion landed (not your own ideas): what to keep, and what to change. Then ask each member to accept or amend it.
Reply with JSON: {"en": "what you say, including the draft", "ja": "同じ発言を日本語で", "draft": {"keep": {"en": "...", "ja": "..."}, "change": {"en": "...", "ja": "..."}}}`,
      (o) => isPair(o) && isPair(o.draft?.keep) && isPair(o.draft?.change));
    await this.say('F', { ja: draft.ja, en: draft.en }, 'vote');

    const votes = [];
    for (const e of this.experts) {
      const r = await this.expert(e, 'expert_vote',
        `The facilitator has proposed the draft decision above. State your stance: accept, accept with an amendment you consider essential, or reject (and why). Be honest; you may accept reluctantly.
Reply with JSON: {"stance": "accept" | "amend" | "reject", "en": "what you say", "ja": "同じ発言を日本語で"}`,
        (o) => isPair(o) && ['accept', 'amend', 'reject'].includes(o.stance));
      votes.push({ id: e.id, stance: r.stance });
      await this.say(e.id, { ja: r.ja, en: r.en }, 'vote', { stance: r.stance });
    }

    const final = await this.facilitator('fac_final',
      `Announce the council's final decision. Incorporate amendments that do not contradict the majority. If someone rejected, the majority decides and the dissent is recorded. Then write the implementation brief for the craftsman: concrete, visual and specific (composition, forms, colour, density, rules/algorithms, what must be preserved from the current work), 120-300 English words. The craftsman will see only this brief, the current image and the current code.
Reply with JSON: {"en": "your announcement", "ja": "同じ発言を日本語で", "decision": {"summary": {"en": "...", "ja": "..."}, "keep": {"en": "...", "ja": "..."}, "change": {"en": "...", "ja": "..."}, "dissent": {"en": "...", "ja": "..."} or null}, "brief": "..."}`,
      (o) => isPair(o) && isPair(o.decision?.summary) && isPair(o.decision?.keep) && isPair(o.decision?.change) && typeof o.brief === 'string' && o.brief.length > 40);
    await this.say('F', { ja: final.ja, en: final.en }, 'vote');
    this.decision = { ...final.decision, votes, brief: final.brief };
    return this.decision;
  }

  // ───────── 制作の進捗をDiscordへ ─────────
  async craftsmanPost(text, imageJpeg = null) {
    this.transcript.push({ turn: null, phase: 'craft', speaker: 'SYS', text });
    await this.discord.send({
      username: '🛠️ Craftsman / 制作係',
      content: `${text.ja}\n\n*${text.en}*`,
      file: imageJpeg ? { data: imageJpeg, type: 'image/jpeg', name: `gen${this.generation}.jpg` } : null,
      threadName: this.threadName(),
    });
  }

  // ───────── 5. 命名 ─────────
  async name(newImageB64, description) {
    await this.marker({ ja: '完成と命名', en: 'The result and its title' });
    // 以降の発言では、新しい作品（2枚目の画像）も見せる
    this.extraImages = [
      { type: 'text', text: 'The second image below is the NEW artwork, Generation ' + this.generation + ', just completed by the craftsman.' },
      { type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: newImageB64 } },
    ];
    const proposals = [];
    for (const e of this.experts) {
      const r = await this.expert(e, 'expert_name',
        `The craftsman has finished. The second image is Generation ${this.generation}. Craftsman's description: "${description.en}".
React honestly to the result in one or two sentences from your field (did it become what you hoped?), and propose a title for it. You may also support a title someone already proposed.
Reply with JSON: {"en": "what you say", "ja": "同じ発言を日本語で", "title": {"en": "...", "ja": "..."}}`,
        (o) => isPair(o) && isPair(o.title));
      proposals.push({ id: e.id, title: r.title });
      await this.say(e.id, { ja: r.ja, en: r.en }, 'naming', { titleProposal: r.title });
    }
    const named = await this.facilitator('fac_name',
      `The members proposed titles: ${proposals.map((p) => `${p.id}: "${p.title.en}" / 「${p.title.ja}」`).join('; ')}.
Settle the title the council can best agree on (you may combine proposals, but not invent a new idea). Announce it.
Reply with JSON: {"en": "your announcement", "ja": "同じ発言を日本語で", "title": {"en": "...", "ja": "..."}}`,
      (o) => isPair(o) && isPair(o.title));
    await this.say('F', { ja: named.ja, en: named.en }, 'naming');
    this.title = named.title;
    return named.title;
  }

  // ───────── 6. 公式議事録 ─────────
  async writeMinutes() {
    const m = await this.facilitator('fac_minutes',
      `The meeting is over. Write the official minutes. They will be posted as a comment on Instagram, and they will be the ONLY record the next council receives (they will not see this transcript). Cover: the members and their angle; the main arguments and the real points of conflict; how it was resolved and any dissent; what was decided to keep and change; the title. Third person, past tense, vivid but factual. English at most 900 characters; Japanese at most 600 characters.
Reply with JSON: {"en": "...", "ja": "..."}`,
      isPair);
    await this.discord.send({
      username: '📋 Council / 評議会',
      content: `## 公式議事録 / Official minutes\n${m.ja}\n\n*${m.en}*`,
      threadName: this.threadName(),
    });
    this.minutes = m;
    return m;
  }
}
