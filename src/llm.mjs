// Claude API の薄いラッパー。--mock のときはAPIを呼ばずにダミー応答を返す（試運転用）。
// Thin wrapper over the Claude API. In mock mode it returns canned responses for dry runs.
import Anthropic from '@anthropic-ai/sdk';
import { mockRespond } from './mock.mjs';

export function createLLM({ mock = false } = {}) {
  const client = mock ? null : new Anthropic();
  let calls = 0;
  let usage = { input: 0, output: 0 };

  /**
   * @param {object} o
   * @param {string} o.model
   * @param {string} o.system
   * @param {Array} o.content  Messages API の content ブロック配列
   * @param {number} [o.maxTokens]
   * @param {string} o.kind     モック用の呼び出し種別 / call kind (used by mock)
   * @param {object} [o.mockCtx]
   */
  async function ask({ model, system, content, maxTokens = 3000, kind, mockCtx = {} }) {
    calls++;
    if (mock) return mockRespond(kind, mockCtx);
    let lastErr;
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const stream = client.messages.stream({
          model,
          max_tokens: maxTokens,
          system,
          messages: [{ role: 'user', content }],
        });
        const msg = await stream.finalMessage();
        usage.input += msg.usage?.input_tokens || 0;
        usage.output += msg.usage?.output_tokens || 0;
        return msg.content.filter((b) => b.type === 'text').map((b) => b.text).join('\n');
      } catch (e) {
        lastErr = e;
        console.warn(`[llm] ${kind} attempt ${attempt} failed: ${e.message}`);
        await new Promise((r) => setTimeout(r, 5000 * attempt));
      }
    }
    throw lastErr;
  }

  /** JSONを返させる。壊れていたら1回だけ言い直させる。 / Ask for JSON; retry once if unparsable. */
  async function askJSON(opts, validate = () => true) {
    let text = await ask(opts);
    for (let i = 0; i < 2; i++) {
      const obj = extractJSON(text);
      if (obj && validate(obj)) return obj;
      if (i === 1) break;
      text = await ask({
        ...opts,
        content: [
          ...opts.content,
          { type: 'text', text: `\n\nYour previous reply could not be parsed or was missing fields:\n---\n${String(text).slice(0, 3000)}\n---\nReply again with ONLY the JSON object in the required format.` },
        ],
      });
    }
    throw new Error(`[llm] ${opts.kind}: could not get valid JSON`);
  }

  return { ask, askJSON, stats: () => ({ calls, usage }) };
}

export function extractJSON(text) {
  if (!text) return null;
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/);
  const candidates = [];
  if (fenced) candidates.push(fenced[1]);
  const s = text.indexOf('{');
  const e = text.lastIndexOf('}');
  if (s >= 0 && e > s) candidates.push(text.slice(s, e + 1));
  for (const c of candidates) {
    try { return JSON.parse(c); } catch { /* try next */ }
  }
  return null;
}

/** 日英のペアとして有効か / is a {ja, en} pair */
export const isPair = (p) => p && typeof p.ja === 'string' && typeof p.en === 'string' && p.ja.trim() && p.en.trim();
