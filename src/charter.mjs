// 実験の憲章。評議会への指示と、第0世代の投稿文の両方に使う。
// The charter of the experiment: used both in council prompts and in the Generation 0 post.

export const CHARTER = {
  en: [
    'This artwork began as a single dot on a black canvas (Generation 0).',
    'Every six hours a new council of three specialists, chosen at random from every field of human expertise, meets to decide how it should evolve.',
    'The aim is art that goes beyond human senses: something no human would have conceived. Yet humans are the final viewers, and transcendence that no one can feel is meaningless. The work must move, unsettle or captivate people.',
    'Evolution, not replacement: each generation grows out of the previous one.',
    'The council sees only the current artwork and the minutes of the previous meeting. Everything earlier is forgotten.',
    'Every generation receives a title, agreed by the council after seeing the result.',
  ],
  ja: [
    'この作品は、黒いキャンバスの上の1つの点から始まった（第0世代）。',
    '6時間ごとに、あらゆる分野の専門家から無作為に選ばれた3人が評議会を開き、作品をどう進化させるかを決める。',
    '目指すのは、人間の感覚を超えたアート――人間には思いつけなかったもの。しかし最終的に見るのは人間であり、誰の心にも届かない超越には意味がない。作品は人の心を動かし、揺さぶり、惹きつけなければならない。',
    '置き換えではなく進化。各世代は前の世代から育つ。',
    '評議会が知るのは、今の作品と前回の議事録だけ。それより前のことは忘れられる。',
    '各世代には、評議会が結果を見たうえで合意したタイトルが付けられる。',
  ],
};

export const charterText = (lang) => CHARTER[lang].map((l) => `- ${l}`).join('\n');
