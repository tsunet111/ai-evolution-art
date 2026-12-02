# COUNCIL.md — 1世代を進める手順（スケジュール実行のClaudeが毎回従う）

This file is the runbook for a Claude scheduled task. Follow it exactly, step by step. You are the **clerk**: you relay messages between separate sub-agents and run the scripts. You never take part in the meeting yourself.

## Ground rules for the clerk
- The user explicitly wants each role (Facilitator F, members A/B/C, craftsman) to be a **separate sub-agent**. Spawn them with the Agent tool (`subagent_type: "general-purpose"`, `run_in_background: false`). Continue an agent that already exists with **SendMessage** to the same agent, so it keeps its memory of the meeting (load SendMessage with ToolSearch `select:SendMessage` if it is deferred).
- Keep one agent per role for the whole meeting. Remember which agent ID belongs to which role.
- Send each agent **exactly** the message that `node src/council.mjs next` prints between `--- message ---` and `--- end ---` (a one-line pointer to its turn file). Do not add anything.
- The agent writes its reply to its own inbox file and answers `SENT`. Then run `node src/council.mjs reply`; the script reads the inbox file itself. Never write, edit or summarise a reply yourself.
- If the script prints `REJECTED`, send the same agent the correction text the script prints, wait for `SENT`, and run `node src/council.mjs reply` again.
- Never read anything in `docs/gen/` yourself and never pass earlier history to the agents. Only the previous generation is used, and the scripts handle that.
- Do not change the scripts, the config or the prompts during a run.

## Steps

### 1. Prepare
```bash
cd <repository root>
npm ci
node src/council-start.mjs
```
If it says a previous run did not finish, run `rm -rf work` and run it again.

### 2. The meeting loop
Repeat:
```bash
node src/council.mjs next
```
- `NEXT: <kind> → agent X ... FIRST CONTACT` → spawn a new sub-agent for role X with the printed message.
- `NEXT: <kind> → agent X ... EXISTING agent` → send the printed message to the existing agent for role X with SendMessage.
- when the agent answers `SENT`: `node src/council.mjs reply`
- `NEXT: CRAFT` → spawn the craftsman with the printed message. It writes the code and renders it itself (`node src/council-render.mjs`, at most 3 renders). When it replies DONE, run `node src/council.mjs crafted`. If that prints NOT READY and the craftsman still has renders left, send the craftsman the printed reason and wait for DONE again. If no renders are left, the generation has failed: go to "If something fails".
- `NEXT: run node src/council.mjs finish` → step 3.

The meeting runs roughly: opening → three introductions → open discussion (the script enforces 3–9 turns and who may speak) → draft → three votes → decision → craft → three title proposals → title → official minutes. About 25–30 relays.

### 3. Finish and publish
```bash
node src/council.mjs finish
git add docs
git commit -m "Generation <N>: <English title>"
git push || (git pull --rebase && git push)
```
The push starts the `publish` workflow on GitHub (Pages → Instagram → Discord). Nothing else to do.

### 4. Report
End with two or three lines: the generation number, the council members, the title (日本語 and English), and whether the push succeeded.

## If something fails
- Do not push a half-finished generation. Run `rm -rf work` and stop.
- Report in one or two lines what failed. The next scheduled run starts over with a new council.
