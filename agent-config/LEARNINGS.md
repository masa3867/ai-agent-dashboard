# LEARNINGS.md — Kaizen Loop

> セッション終了時に学びを記録し、次回セッション開始時に必ず読むこと。

## 使い方

```markdown
### YYYY-MM-DD
- **学び**: [何がうまくいった／うまくいかなかったか]
- **ルール**: [次回から適用するルール]
- **適用エージェント**: [CEO / CoS / Dev / Business / Review / 全体]
```

---

## 記録

### 2026-05-14

- **学び**: GitHub MCP の `issue_write` ツールは、複数並列呼び出し時にパラメータが欠落するエラーが発生した。1件ずつ順番に呼び出すと正常動作した。
- **ルール**: `mcp__github__issue_write` は並列呼び出しを避け、最初の1件で動作確認してから残りを並列実行する。
- **適用エージェント**: CEO / CoS / 全体

- **学び**: GitHub MCP トークンに `repo` スコープがなく、リポジトリ作成が403エラーになった。`gh` CLIも未インストールだったため、オーナーに手動作成を依頼した。
- **ルール**: GitHub MCP でリポジトリ作成が必要な場合、事前にトークンのスコープを確認する。スコープ不足の場合はオーナーに `repo` スコープの追加を依頼するか、手動作成を依頼する。
- **適用エージェント**: CEO / DevOps

### 2026-05-16

- **学び**: `/dev` `/frontend` `/backend` などのスキルは Agent ツールの `subagent_type` として指定できない。スキルは同一セッション内の役割切り替えであり、Agent ツールの独立プロセス起動とは別物。
- **ルール**: スウォーム（Dev / Business / Review / Research）への委任は必ず `Agent(subagent_type: 'general-purpose')` で行う。スキル呼び出し（`/dev` 等）は対話・意思決定専用。並列実行は1メッセージに複数の Agent 呼び出しを並べる。
- **適用エージェント**: CEO / CoS / 全体

- **学び**: BriefingAI の n8n は未設定だったため、最初から Vercel Cron Jobs + Supabase 構成で実装した。n8n 廃止により Vercel Pro のみで完結し、インフラ管理コストがゼロになった。
- **ルール**: 外部ツール（n8n 等）が未設定の段階では、プラットフォームネイティブな代替（Vercel Cron Jobs 等）への移行コストは低い。早期に廃止を決断する。
- **適用エージェント**: CEO / Dev Swarm

### 2026-05-20

- **学び**: `git push` は SSH エージェントが起動していないと `Permission denied (publickey)` エラーになる。毎セッション ssh-agent を起動し直す必要がある。
- **ルール**: `git push` の前に必ず `eval "$(ssh-agent -s)" && ssh-add ~/.ssh/id_rq14jy` を実行してからpushする。1コマンドにまとめると確実: `eval "$(ssh-agent -s)" && ssh-add ~/.ssh/id_rq14jy && git push <remote> <branch>`
- **適用エージェント**: Dev Swarm 全体（Dev Lead / Frontend / Backend / DevOps）

### 2026-06-19

- **学び**: Research 委任で `general-purpose` と `Explore` の記載が矛盾していた。LEARNINGS（2026-05-16）は全スウォームに `general-purpose` を推奨、CoS は Research に `Explore` を推奨していた。
- **ルール**: Research Agent 委任のみ `subagent_type: 'Explore'` を使用する。Dev / Business / Review は `general-purpose` のまま。Research 委任時は深度・意思決定の問い・出力上限を必ず prompt に含める。
- **適用エージェント**: CoS / 全体
