# AI Agent Dashboard

Claude Code マルチエージェント構成のステータス監視・設定ファイル閲覧ダッシュボード。

クローンして起動するだけで、エージェントの稼働状況をリアルタイムで確認できます。

## 機能

- **エージェントステータス監視** — CEO / CoS / Dev / Business / Review / Research の各エージェントの稼働状況をリアルタイム表示（30秒自動更新）
- **設定ファイル閲覧** — `agent-config/` 配下の CLAUDE.md ファイルをダッシュボード上で確認
- **ダークモード対応**

## ディレクトリ構成

```
ai-agent-dashboard/
├── agent-config/          # エージェント設定ファイル（カスタマイズしてください）
│   ├── CLAUDE.md          # Agent Team Charter（共通ルール）
│   ├── LEARNINGS.md       # 学習・改善ログ
│   ├── OPERATIONS.md      # 現在の優先タスク
│   ├── FINANCES.md        # 収支・コスト管理
│   ├── STATUS.json        # エージェント稼働状態（自動更新）
│   ├── ceo/CLAUDE.md
│   ├── chief-of-staff/CLAUDE.md
│   ├── dev/               # Dev Swarm（Lead / Frontend / Backend / DevOps）
│   ├── business/          # Business Swarm（Marketing / Finance / Content）
│   ├── review/            # Review Swarm（Code / Security）
│   └── research/CLAUDE.md
└── src/
    ├── app/
    │   ├── page.tsx                    # ダッシュボード画面
    │   └── api/agents/
    │       ├── config/route.ts         # 設定ファイル取得API
    │       └── status/route.ts         # ステータス取得API
    └── components/ui/Button.tsx
```

## セットアップ

```bash
# 1. クローン
git clone https://github.com/masa3867/ai-agent-dashboard.git
cd ai-agent-dashboard

# 2. 依存パッケージをインストール
npm install

# 3. 開発サーバーを起動
npm run dev
```

ブラウザで http://localhost:3000 を開いてください。

## カスタマイズ

### エージェント設定ファイルの編集

`agent-config/` 配下の Markdown ファイルを自分のチーム・プロジェクトに合わせて編集してください。

### ステータスの更新

`agent-config/STATUS.json` を更新するとダッシュボードに反映されます。Claude Code のスクリプトや外部ツールから自動更新可能です。

```json
{
  "updatedAt": "2026-07-01T10:00:00.000Z",
  "current": {
    "ceo":      { "name": "AI CEO",          "status": "idle",    "task": null, "startedAt": null },
    "cos":      { "name": "Chief of Staff",  "status": "running", "task": "タスク調整中", "startedAt": "2026-07-01T09:50:00.000Z" },
    "dev":      { "name": "Dev Lead",        "status": "idle",    "task": null, "startedAt": null },
    "frontend": { "name": "Frontend",        "status": "idle",    "task": null, "startedAt": null },
    "backend":  { "name": "Backend",         "status": "idle",    "task": null, "startedAt": null },
    "devops":   { "name": "DevOps",          "status": "idle",    "task": null, "startedAt": null },
    "marketing":{ "name": "Marketing",       "status": "idle",    "task": null, "startedAt": null },
    "finance":  { "name": "Finance",         "status": "idle",    "task": null, "startedAt": null },
    "content":  { "name": "Content",         "status": "idle",    "task": null, "startedAt": null },
    "review":         { "name": "Review Lead",     "status": "idle", "task": null, "startedAt": null },
    "review-code":    { "name": "Code Review",     "status": "idle", "task": null, "startedAt": null },
    "review-security":{ "name": "Security Review", "status": "idle", "task": null, "startedAt": null },
    "research": { "name": "Research Agent",  "status": "idle",    "task": null, "startedAt": null }
  },
  "history": []
}
```

## 技術スタック

| レイヤー | 技術 |
|----------|------|
| フレームワーク | Next.js 15 (App Router) |
| 言語 | TypeScript |
| スタイリング | Tailwind CSS |
| アイコン | lucide-react |

## 著作者

**Masanori Oishi** — [GitHub](https://github.com/masa3867)

## ライセンス

[MIT License](./LICENSE) © 2026 Masanori Oishi
