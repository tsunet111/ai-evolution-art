// Instagramの長期アクセストークン（60日有効）を延長し、新しいトークンを標準出力に出す。
// Refreshes the long-lived Instagram token (valid 60 days) and prints the new token.
// GitHub Actions の token-refresh.yml から週1回呼ばれ、Secret を上書きする。
import { loadConfig } from './store.mjs';

const config = loadConfig();
const token = process.env.IG_ACCESS_TOKEN;
if (!token) { console.error('IG_ACCESS_TOKEN is not set'); process.exit(1); }

const url = new URL(`${config.instagram.host}/refresh_access_token`);
url.searchParams.set('grant_type', 'ig_refresh_token');
url.searchParams.set('access_token', token);
const res = await fetch(url);
const json = await res.json();
if (!res.ok || !json.access_token) {
  console.error(`refresh failed: ${JSON.stringify(json).slice(0, 300)}`);
  process.exit(1);
}
console.error(`refreshed; expires in ${Math.round(json.expires_in / 86400)} days`);
process.stdout.write(json.access_token);
