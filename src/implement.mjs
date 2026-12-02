// 制作係：評議会の決定を作品コードとして実装し、描画できるまで作り直す。
// The craftsman: turns the council's decision into code, retrying until it renders.
import { craftsmanSystem } from './prompts.mjs';
import { extractJSON, isPair } from './llm.mjs';
import { renderArtwork } from './render.mjs';

export function parseCraft(text) {
  const meta = extractJSON(text.split(/```(?:js|javascript|mjs)[ \t]*\r?\n/)[0]);
  const m = text.match(/```(?:js|javascript|mjs)\s*\n([\s\S]*?)```/);
  return { meta, code: m ? m[1].trim() + '\n' : null };
}

/**
 * @returns {Promise<{code:string, notes:object, description:object, render:object, attempts:Array}>}
 */
export async function implement({ llm, config, meeting, generation, seed, prevCode, prevImageB64, prevHash, decision }) {
  const { width, height } = config.canvas;
  const attempts = [];
  let feedback = null;

  for (let a = 1; a <= config.implementer.attempts; a++) {
    const content = [
      { type: 'text', text: 'CURRENT ARTWORK (image):' },
      { type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: prevImageB64 } },
      { type: 'text', text: `CURRENT artwork.js (Generation ${generation - 1}):\n\`\`\`js\n${prevCode}\n\`\`\`` },
      {
        type: 'text',
        text: `THE COUNCIL'S DECISION for Generation ${generation}
Summary: ${decision.summary.en}
Keep: ${decision.keep.en}
Change: ${decision.change.en}

IMPLEMENTATION BRIEF
${decision.brief}`,
      },
    ];
    if (feedback) content.push({ type: 'text', text: `\nYOUR PREVIOUS ATTEMPT FAILED. Fix it.\nProblem: ${feedback.problem}\n${feedback.code ? `Previous attempt:\n\`\`\`js\n${feedback.code.slice(0, 30000)}\n\`\`\`` : ''}` });

    const text = await llm.ask({
      kind: 'implement',
      model: config.models.implementer,
      maxTokens: config.implementer.maxTokens,
      system: craftsmanSystem({ width, height, maxCodeBytes: config.implementer.maxCodeBytes }),
      content,
      mockCtx: { generation, attempt: a },
    });
    const { meta, code } = parseCraft(text);

    let problem = null;
    if (!code) problem = 'No ```js code block was found in your reply.';
    else if (!/export\s+default/.test(code)) problem = 'The code must `export default` the draw function.';
    else if (Buffer.byteLength(code) > config.implementer.maxCodeBytes) problem = `The code is ${Buffer.byteLength(code)} bytes; the limit is ${config.implementer.maxCodeBytes}.`;
    else if (!meta || !isPair(meta.description) || !isPair(meta.notes)) problem = 'The ```json block with "notes" and "description" (each {"en","ja"}) was missing or invalid.';

    let render = null;
    if (!problem) {
      render = await renderArtwork(code, { width, height, seed, generation, ...config.render });
      if (!render.ok) problem = `Rendering failed: ${render.error}\nConsole: ${render.logs.join('\n').slice(0, 2000)}`;
      else if (render.hash === prevHash) problem = 'The new artwork is pixel-identical to the current one. The council decided on a change; it must be visible.';
    }

    attempts.push({ attempt: a, ok: !problem, problem });
    if (!problem) {
      console.log(`[craft] attempt ${a} succeeded`);
      return { code, notes: meta.notes, description: meta.description, render, attempts };
    }
    console.warn(`[craft] attempt ${a} failed: ${problem.slice(0, 300)}`);
    await meeting.craftsmanPost({
      ja: `試作${a}は失敗しました。作り直します。`,
      en: `Attempt ${a} failed. Reworking it.`,
    });
    feedback = { problem, code };
  }
  throw new Error(`Craftsman failed after ${config.implementer.attempts} attempts`);
}
