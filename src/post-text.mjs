// Instagramのキャプションと、コメント欄に載せる議事録の文面を組み立てる。
// Builds the Instagram caption and the minutes comments.
import { CHARTER } from './charter.mjs';
import { splitText } from './discord.mjs';

const member = (e) => `${e.emoji} ${e.profession.en} / ${e.profession.ja}`;

export function buildCaption(record, config) {
  const { title, generation: n } = record;
  if (n === 0) {
    return [
      `「${title.ja}」`,
      `"${title.en}"`,
      'Generation 0 / 第0世代',
      '',
      config.project.tagline.ja,
      config.project.tagline.en,
      '',
      '実験のルールはコメント欄に / The rules of the experiment are in the comments',
      '',
      config.instagram.hashtags,
    ].join('\n');
  }
  return [
    `「${title.ja}」`,
    `"${title.en}"`,
    `Generation ${n} / 第${n}世代`,
    '',
    'Council / 評議会:',
    ...record.experts.map(member),
    '',
    record.description.ja,
    record.description.en,
    '',
    '議事録はコメント欄に / Minutes in the comments',
    '',
    config.instagram.hashtags,
  ].join('\n').slice(0, 2200);
}

export function buildComments(record, config) {
  const { generation: n, title } = record;
  const url = `${config.siteUrl}/viewer.html?g=${n}`;
  let blocks;
  if (n === 0) {
    blocks = [
      ['📜 実験のルール', ...CHARTER.ja.map((l) => `・${l}`)].join('\n'),
      ['📜 The rules', ...CHARTER.en.map((l) => `• ${l}`)].join('\n'),
    ];
  } else {
    const people = record.experts.map((e) => `${e.emoji} ${e.profession.ja}（${e.specialty?.ja || ''}）`).join('\n');
    const peopleEn = record.experts.map((e) => `${e.emoji} ${e.profession.en} (${e.specialty?.en || ''})`).join('\n');
    const votes = (record.decision.votes || []).map((v) => `${record.experts.find((e) => e.id === v.id)?.emoji || v.id} ${stanceLabel(v.stance)}`).join('  ');
    blocks = [
      [
        `📜 第${n}世代 評議会 議事録`,
        people,
        '',
        record.minutes.ja,
        '',
        `【決定】${record.decision.summary.ja}`,
        votes ? `【採決】${votes}` : '',
        `【タイトル】「${title.ja}」`,
        `全文 → ${url}`,
      ].filter((l) => l !== null).join('\n'),
      [
        `📜 Generation ${n} — Council minutes`,
        peopleEn,
        '',
        record.minutes.en,
        '',
        `[Decision] ${record.decision.summary.en}`,
        `[Title] "${title.en}"`,
        `Full transcript → ${url}`,
      ].join('\n'),
    ];
  }
  const max = config.instagram.commentMaxChars;
  const out = blocks.flatMap((b) => splitText(b.trim(), max));
  if (out.length > config.instagram.maxComments) {
    const kept = out.slice(0, config.instagram.maxComments);
    kept[kept.length - 1] = `${kept.at(-1).slice(0, max - 80)}…\n→ ${url}`;
    return kept;
  }
  return out;
}

function stanceLabel(s) {
  return { accept: '賛成 accept', amend: '修正つき賛成 amend', reject: '反対 reject' }[s] || s;
}

export function buildAltText(record) {
  return `${record.title.en}. ${record.description.en}`.slice(0, 1000);
}

/** 会議の全文（生ログ）を日英のMarkdownにする / full raw transcript as bilingual Markdown */
export function buildTranscriptMarkdown(record, config) {
  const n = record.generation;
  const name = (id) => {
    if (id === 'F') return '🎙️ 進行役 / Facilitator';
    const e = record.experts.find((x) => x.id === id);
    return `${e.emoji} ${e.profession.ja} / ${e.profession.en}${e.specialty ? `（${e.specialty.ja} / ${e.specialty.en}）` : ''}`;
  };
  const lines = [
    `# 第${n}世代 評議会 全記録 / Generation ${n} — Full council transcript`,
    '',
    `「${record.title.ja}」 "${record.title.en}"`,
    `${config.siteUrl}/viewer.html?g=${n}`,
    '',
    '## 出席 / Members',
    '- 🎙️ 進行役 / Facilitator',
    ...record.experts.map((e) => `- ${name(e.id)}`),
    '',
    '## 会議 / Meeting',
  ];
  for (const t of record.transcript) {
    if (t.speaker === 'SYS') {
      lines.push('', t.phase === 'craft' ? `> 🛠️ 制作係 / Craftsman: ${t.text.ja} / ${t.text.en}` : `### ― ${t.text.ja} / ${t.text.en} ―`, '');
      continue;
    }
    const extra = t.stance ? ` [${t.stance}]` : t.titleProposal ? ` [タイトル案 / proposes: 「${t.titleProposal.ja}」 "${t.titleProposal.en}"]` : '';
    lines.push(`**${name(t.speaker)}**${extra}`, t.text.ja, `*${t.text.en}*`, '');
  }
  const d = record.decision;
  lines.push(
    '## 決定 / Decision',
    `- 決定 / Decision: ${d.summary.ja} / ${d.summary.en}`,
    `- 残す / Keep: ${d.keep.ja} / ${d.keep.en}`,
    `- 変える / Change: ${d.change.ja} / ${d.change.en}`,
    d.dissent ? `- 反対意見 / Dissent: ${d.dissent.ja} / ${d.dissent.en}` : '- 反対意見 / Dissent: なし / none',
    '',
    '### 制作指示 / Brief',
    d.brief,
    '',
    '## 公式議事録 / Official minutes',
    record.minutes.ja,
    '',
    record.minutes.en,
    '',
  );
  return lines.join('\n');
}
