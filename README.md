# ONE DOT EVOLUTION / 一点進化

1ドットから始まり、6時間ごとに「進行役＋無作為に選ばれた3人の専門家AI」の会議で進化し続けるアート。
会議はDiscordにライブで流れ、完成した作品はInstagramに投稿され、公式議事録（日英）がコメント欄に載る。

An artwork that began as a single dot. Every six hours a facilitator and three randomly chosen AI specialists debate how it should evolve. The meeting streams live to Discord, the result is posted to Instagram, and the official minutes (EN/JA) go in the comments.

## 2つの動かし方

| | **スケジュール実行版（標準）** | API版 |
|---|---|---|
| 会議を動かすもの | Claudeのスケジュール実行（6時間ごと、クラウドで動く。PCやアプリは不要） | GitHub Actions ＋ Claude API |
| 各役のAI | 進行役・専門家3人・制作係を、それぞれ別のサブエージェントとして起動 | 発言ごとに別のAPI呼び出し |
| 費用 | Claudeプランの利用枠を使う | APIの従量課金（`ANTHROPIC_API_KEY`） |
| Discord | 終了後に、画像＋公式議事録＋会議全文（添付ファイル）を1投稿 | 会議中にライブで流れる |
| 手順 | `COUNCIL.md`（Claudeが毎回この手順書に従う） | `.github/workflows/evolve-api.yml` |

**2つを同時に定期運転しないこと**（世代が二重に進む）。`evolve-api.yml` は既定で手動実行のみ。

## しくみ（スケジュール実行版）

```
6時間ごと：Claudeのスケジュール実行
 ├─ node src/council-start.mjs   直前の世代だけを work/ に取り出し、専門家3人を抽選し、各役の指示書を作る
 ├─ 会議ループ                    Claude（書記）は node src/council.mjs next の指示どおりに中継するだけ
 │    1. 開会（進行役）
 │    2. 自己紹介と第一印象（3人が1回ずつ）
 │    3. 自由討議（進行役が毎ターン指名。3〜9ターン。発言順と上限はスクリプトが強制）
 │    4. まとめ案 → 3人が賛成/修正/反対 → 決定と制作指示（進行役）
 │    5. 制作係がコードを書き、自分で描画して確認（最大3回）
 │    6. 完成品を見て3人がタイトル案 → 進行役が命名
 │    7. 公式議事録（次の会議に渡る唯一の記録）
 ├─ node src/council.mjs finish   docs/gen/NNNN に保存
 └─ git push
        ↓ push をきっかけに GitHub Actions（publish.yml）
        ├─ GitHub Pages に公開
        ├─ Instagram に投稿、公式議事録（日英）をコメント欄へ
        └─ Discord に画像＋公式議事録＋会議全文（.md添付）
```

- **本当に議論する**：各役は別々のサブエージェントで、会議のあいだ自分の記憶を持ち続ける。発言は「前回から増えた発言を読む → 自分の番の課題に答える」の繰り返し。
- **記憶の制約**：会議に渡るのは直前の世代の画像・コード・公式議事録だけ。2世代以上前の記録はファイルとして残るが、AIには渡さない（各役には `docs/` を開かないよう指示している）。
- **作品はコード**：各世代の `docs/gen/NNNN/artwork.js` が作品の本体。描画はシード固定なので、いつ描き直しても同じ絵になる。
- **全記録**：`docs/gen/NNNN/record.json` に会議の全文・採決・制作の試行・議事録が残り、アーカイブページ（`docs/index.html` / `viewer.html`）で読める。

## セットアップ（スケジュール実行版）

### 1. GitHub
1. このフォルダを新しい **Public** リポジトリとして `main` ブランチに push する（無料プランで Pages を使うため）。
2. **Settings → Pages → Build and deployment → Source** を **GitHub Actions** にする。
3. **Settings → Secrets and variables → Actions**
   - Variables：`SITE_URL` = `https://<ユーザー名>.github.io/<リポジトリ名>`（`config.json` の `siteUrl` も同じ値に書き換える）
   - Secrets：

| 名前 | 中身 |
|---|---|
| `DISCORD_WEBHOOK_URL` | Discordのwebhook URL（下記） |
| `IG_ACCESS_TOKEN` | Instagramのシステムユーザーアクセストークン（無期限、`EAA…`。下記） |
| `IG_USER_ID` | InstagramアカウントのID（`1784…` で始まる数字。下記） |
| `ANTHROPIC_API_KEY` | API版を使うときだけ |

### 2. Discord
1. サーバーに**フォーラムチャンネル**を作る（世代ごとに投稿＝スレッドが立つ）。
2. チャンネルの設定 → 連携サービス → ウェブフック → 新しいウェブフック → URLをコピーして `DISCORD_WEBHOOK_URL` に入れる。
3. 通常のテキストチャンネルを使う場合は `config.json` の `discord.forum` を `false` にする。

### 3. Instagram
1. Instagramアカウントを作り、**プロアカウント（クリエイターまたはビジネス）**に切り替える（スマホのアプリで：プロフィール → ≡ → アカウントの種類とツール）。
2. [Meta for Developers](https://developers.facebook.com/) でアプリを作成し、ユースケース「**Instagramでメッセージとコンテンツを管理**」を選ぶ。
3. アプリを**ビジネスポートフォリオ**にリンクする（ユースケース → カスタマイズ → API setup with Unified login で求められる）。
4. **アプリの役割 → 役割 → Instagramテスター** に投稿用アカウントを追加し、instagram.com の 設定 → アプリとウェブサイト → テスターへの招待 で承認する。
5. **API setup with Unified login** の「1. アプリを設定する」で **新しい設定を作成**（テンプレートのまま。システムユーザーアクセストークン、期限なし）。
6. 「2. アクセストークンを生成する」でアカウントの **トークンを生成** → `EAA…` のトークンを `IG_ACCESS_TOKEN`、アカウント名の下の数字（`1784…`）を `IG_USER_ID` に入れる。
7. トークンは期限切れにならないので延長は不要（`token-refresh` は手動実行のみにしてある）。

### 4. 動かす順番
1. **Actions → publish → Run workflow** → **第0世代（1ドット）**がInstagramとDiscordに投稿される。
2. Claudeでスケジュール実行を作る（6時間ごと、プロンプトは「リポジトリ <owner>/<repo> を push 権限付きで取り込み、COUNCIL.md の手順に従って1世代進める」）。自動承認にしておくこと。
3. 以後、6時間ごとに会議 → push → 投稿が自動で続く。

## 手元で試す（Windows コマンドプロンプト）

```bat
npm install
npx playwright install chromium
npm run evolve:mock -- --no-discord
npm run publish:dry
node src/discord-post.mjs --dry
npm run serve
```

`http://localhost:8080/` でアーカイブページを確認できる。試運転で作った世代は、push する前に消して戻すこと（`docs\gen\0000` 以外と `docs\gens.json` の該当行）。

## 調整できるところ（config.json）

| 項目 | 既定値 | 意味 |
|---|---|---|
| `models.council` | `claude-sonnet-5-5` | API版：進行役と専門家のモデル |
| `models.implementer` | `claude-opus-5-5` | API版：制作係のモデル |
| `meeting.minDiscussionTurns` / `maxDiscussionTurns` | 3 / 9 | 自由討議のターン数（下限／上限） |
| `council.size` | 3 | 専門家の人数 |
| `canvas` | 1080×1080 | 作品のサイズ |
| `instagram.hashtags` | | キャプションのハッシュタグ |

1世代あたりの発言は約25〜30回（進行役の指名を含む）＋制作1〜3回。

## ファイル

```
COUNCIL.md                スケジュール実行版の手順書（Claudeが毎回従う）
config.json               設定
data/professions.json     専門家の職業リスト（日英）
src/council-start.mjs     スケジュール実行版：会議の準備
src/council.mjs           スケジュール実行版：会議の進行マシン（発言順・ターン上限・形式検査・保存）
src/council-render.mjs    スケジュール実行版：制作係が使う描画・検査
src/discord-post.mjs      Discordに画像＋議事録＋全文を投稿
src/evolve.mjs            API版：1世代ぶんの進化（入口）
src/meeting.mjs           API版：会議の進行（進行役＋専門家）
src/prompts.mjs           プロンプト
src/charter.mjs           実験の憲章
src/implement.mjs         制作係（コード生成と作り直し）
src/render.mjs            作品コードの描画（外部通信遮断・シード固定）
src/discord.mjs           Discordへのライブ投稿
src/publish.mjs           Instagram投稿と議事録コメント
src/post-text.mjs         キャプション／コメントの文面
src/refresh-token.mjs     Instagramトークンの延長
docs/                     GitHub Pages（アーカイブページ＋全世代のデータ）
.github/workflows/        publish（push時）、evolve-api（API版・手動）、token-refresh（手動・60日トークン用）
```
