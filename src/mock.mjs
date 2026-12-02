// 試運転用のダミー応答。APIキーなしで仕組み全体（会議の流れ・描画・保存・投稿文）を確認するためのもの。
// Canned responses for dry runs: exercises the whole pipeline without calling the API.

const j = (o) => '```json\n' + JSON.stringify(o, null, 2) + '\n```';
const pair = (ja, en) => ({ ja, en });

export function mockRespond(kind, ctx = {}) {
  const m = ctx.meeting;
  const e = ctx.expert;
  const who = e ? e.profession : null;
  switch (kind) {
    case 'fac_open':
      return j(pair(`第${m.generation}世代の評議会を始めます。今日は${m.experts.map((x) => x.profession.ja).join('、')}の皆さんです。まず自己紹介をお願いします。`,
        `Welcome to the council for Generation ${m.generation}: ${m.experts.map((x) => x.profession.en).join(', ')}. Please introduce yourselves.`));
    case 'expert_intro':
      return j({
        specialty: pair('試運転', 'dry run'),
        ...pair(`${who.ja}です。この作品には、まだ余白が多すぎると感じます。`, `I am a ${who.en}. To me the work still holds too much emptiness.`),
      });
    case 'fac_moderate': {
      const { t, ids, last } = ctx;
      if (t > 4) return j({ conclude: true, next: null, say: null });
      const next = ids.filter((i) => i !== last)[t % 2];
      return j({ conclude: false, next, say: t % 2 ? pair(`${next}さん、今の意見にどう答えますか？`, `${next}, how do you answer that?`) : null });
    }
    case 'expert_turn':
      return j(pair(`${who.ja}として言えば、点を増やすなら規則が必要です。`, `Speaking as a ${who.en}: if the dots multiply, they need a rule.`));
    case 'fac_draft':
      return j({
        ...pair('まとめ案です。点を規則的に増やし、中心は残します。賛否をお願いします。', 'Draft: multiply the dots by a rule and keep the centre. Your stance, please.'),
        draft: { keep: pair('中心の点', 'the central dot'), change: pair('点を規則的に増やす', 'multiply the dots by a rule') },
      });
    case 'expert_vote':
      return j({ stance: 'accept', ...pair('賛成します。', 'I accept.') });
    case 'fac_final':
      return j({
        ...pair('決定しました。', 'The decision is made.'),
        decision: {
          summary: pair('点を黄金角で増殖させる', 'Multiply the dots along the golden angle'),
          keep: pair('黒い背景と中心の点', 'the black ground and the central dot'),
          change: pair('点の数を増やす', 'increase the number of dots'),
          dissent: null,
        },
        brief: 'Keep the black background and the centre dot. Add dots placed along the golden angle (phyllotaxis); the count grows with the generation number. Colours drift slowly from white toward pale cyan.',
      });
    case 'implement':
      return mockCraft(ctx.generation);
    case 'expert_name':
      return j({ ...pair('思ったより静かな仕上がりです。', 'Quieter than I expected.'), title: pair(`増殖する沈黙 ${m.generation}`, `Multiplying Silence ${m.generation}`) });
    case 'fac_name':
      return j({ ...pair(`タイトルは「増殖する沈黙 ${m.generation}」に決まりました。`, `The title is "Multiplying Silence ${m.generation}".`), title: pair(`増殖する沈黙 ${m.generation}`, `Multiplying Silence ${m.generation}`) });
    case 'fac_minutes':
      return j(pair(
        `${m.experts.map((x) => x.profession.ja).join('、')}が出席。余白をどう扱うかで意見が分かれたが、点を規則的に増やし中心を残すことで合意した。タイトルは「増殖する沈黙 ${m.generation}」。（試運転の議事録）`,
        `Attended by ${m.experts.map((x) => x.profession.en).join(', ')}. They disagreed over the emptiness, then agreed to multiply the dots by a rule while keeping the centre. Titled "Multiplying Silence ${m.generation}". (dry-run minutes)`,
      ));
    default:
      throw new Error(`mock: unknown kind ${kind}`);
  }
}

function mockCraft(gen) {
  const meta = {
    notes: pair('黄金角で点を増やしました（試運転）', 'Added dots along the golden angle (dry run).'),
    description: pair(`黒地の中心から、${Math.min(3 ** gen, 4000)}個の点がひまわりの種のように広がる。`, `From the centre of a black field, ${Math.min(3 ** gen, 4000)} dots spread out like sunflower seeds.`),
  };
  const code = `// Mock generation ${gen}: phyllotaxis dots
export default function draw(canvas, { width, height, random }) {
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, width, height);
  const cx = width / 2, cy = height / 2;
  const n = ${Math.min(3 ** gen, 4000)};
  for (let i = 0; i < n; i++) {
    const a = i * 2.399963229728653;
    const r = Math.sqrt(i) * ${Math.max(4, 40 - gen * 6)};
    const t = i / n;
    ctx.fillStyle = \`hsl(\${185 + random() * 20}, \${t * 80}%, \${95 - t * 30}%)\`;
    const s = 1 + t * ${gen};
    ctx.fillRect(cx + Math.cos(a) * r, cy + Math.sin(a) * r, s, s);
  }
  ctx.fillStyle = '#fff';
  ctx.fillRect(Math.floor(cx), Math.floor(cy), 1, 1);
}
`;
  return j(meta) + '\n```js\n' + code + '```';
}
