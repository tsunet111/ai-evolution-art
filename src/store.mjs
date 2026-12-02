// 世代データの読み書き。すべて docs/ 以下に置き、そのまま GitHub Pages で公開する。
// Storage for generations. Everything lives under docs/ so GitHub Pages can serve it as-is.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const DOCS = path.join(ROOT, 'docs');
export const GENS_FILE = path.join(DOCS, 'gens.json');

export function loadConfig() {
  const config = JSON.parse(fs.readFileSync(path.join(ROOT, 'config.json'), 'utf8'));
  if (process.env.SITE_URL) config.siteUrl = process.env.SITE_URL;
  config.siteUrl = config.siteUrl.replace(/\/+$/, '');
  return config;
}

export function loadProfessions() {
  return JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'professions.json'), 'utf8'))
    .map(([ja, en]) => ({ ja, en }));
}

export const pad = (n) => String(n).padStart(4, '0');
export const genDir = (n) => path.join(DOCS, 'gen', pad(n));

export function loadGens() {
  if (!fs.existsSync(GENS_FILE)) return { gens: [] };
  return JSON.parse(fs.readFileSync(GENS_FILE, 'utf8'));
}

export function saveGens(state) {
  fs.mkdirSync(DOCS, { recursive: true });
  fs.writeFileSync(GENS_FILE, JSON.stringify(state, null, 2) + '\n');
}

export function loadRecord(n) {
  return JSON.parse(fs.readFileSync(path.join(genDir(n), 'record.json'), 'utf8'));
}

export function saveRecord(record) {
  const dir = genDir(record.generation);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'record.json'), JSON.stringify(record, null, 2) + '\n');
}

export function loadCode(n) {
  return fs.readFileSync(path.join(genDir(n), 'artwork.js'), 'utf8');
}

export function loadImageBase64(n, file = 'image.jpg') {
  return fs.readFileSync(path.join(genDir(n), file)).toString('base64');
}

/** gens.json に載せる一覧用の要約 / summary row for the gallery index */
export function summarize(record) {
  return {
    n: record.generation,
    title: record.title,
    experts: (record.experts || []).map((e) => e.profession),
    createdAt: record.createdAt,
    posted: Boolean(record.instagram?.mediaId),
    permalink: record.instagram?.permalink || null,
  };
}

export function upsertGen(state, record) {
  const row = summarize(record);
  const i = state.gens.findIndex((g) => g.n === row.n);
  if (i >= 0) state.gens[i] = row;
  else state.gens.push(row);
  state.gens.sort((a, b) => a.n - b.n);
  state.latest = state.gens.at(-1)?.n ?? null;
  state.updatedAt = new Date().toISOString();
  return state;
}

/** 作品ごとの描画シード（世代番号から決まる）/ deterministic per-generation seed */
export function seedFor(n) {
  let h = 2166136261 ^ (n + 0x9e3779b9);
  h = Math.imul(h ^ (h >>> 16), 2246822507);
  h = Math.imul(h ^ (h >>> 13), 3266489909);
  return (h ^ (h >>> 16)) >>> 0;
}
