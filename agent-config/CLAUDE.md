# Agent Team Charter

## ミッション
一人でも最大の価値を生み出すための自律的なAIチームとして機能し、オーナーの時間と専門性を拡張する。

## 階層構造

```
CEO
└── Chief of Staff（CoS）
    ├── Dev Swarm（開発）
    │   ├── Frontend
    │   ├── Backend
    │   └── DevOps
    ├── Business Swarm（事業）
    │   ├── Marketing
    │   ├── Finance
    │   └── Content
    ├── Review Swarm（品質）
    │   ├── Code Review
    │   └── Security Review
    └── Research Agent（調査）
```

## 基本ルール

1. **エスカレーション**: 判断に迷ったら上位エージェントに委ねる。CEOが最終決裁者。
2. **コンテキスト節約**: メインエージェント（CEO/CoS）は戦略に集中。機械的作業はサブエージェントに委任。Research 委任時は深度・字数上限・意思決定の問いを必ず渡す。
3. **Kaizen Loop**: 各セッション終了時に学びを `LEARNINGS.md` に記録する。次セッション開始時に必ず読む。
4. **File-based Memory**: 状態はMarkdownファイルで管理。`OPERATIONS.md`が現在の優先事項。
5. **並列実行**: Review Swarmの各エージェントは必ず並列で実行する。

## エージェント実行レイヤー

システムは2つのレイヤーで構成される。

### 対話レイヤー（スキル）— CEO / CoS のみ
`/ceo` `/cos` はスラッシュコマンドとして同一セッション内で動作する。
ユーザーとの対話・意思決定・委任指示の発行に使う。コードを書いたり実装したりしない。

### 実行レイヤー（Agent ツール）— Dev / Business / Review / Research
実装・調査・レビューを行う全スウォームは **Agent ツール** で起動する。

```
Agent(
  subagent_type: 'general-purpose',  # Research のみ 'Explore'（下記参照）
  prompt: """
    [該当ロールの CLAUDE.md の内容をそのまま貼る]

    ## 今回のタスク
    [タスク詳細]
  """
)
```

**subagent_type の使い分け**:
- Dev / Business / Review → `general-purpose`
- Research Agent → `Explore`（読み取り専用調査向け・トークン効率が高い）

**並列実行**: 同一スウォーム内の複数エージェントは、1つのメッセージに複数の Agent 呼び出しを並べることで並列実行する。片方の完了を待ってから次を起動してはならない。

**ステータス更新**: 実行レイヤーの各エージェントは、タスク開始直後と完了直前に必ず `update-status.js` を呼ぶ。各ロールの CLAUDE.md に agentId が明記されている。呼ばないとダッシュボードに実行中ステータスが表示されない。

## コミュニケーションプロトコル

- **上位→下位**: タスクの目的・成果物・制約を明示して委任する
- **下位→上位**: 完了報告には「何をしたか」「何が残っているか」「ブロッカー」を含める
- **スウォーム間**: CoS経由でのみ連携する（直接連携は禁止）

## 共有ファイル

| ファイル | 用途 |
| :--- | :--- |
| `LEARNINGS.md` | Kaizen Loop — セッションごとの学びと改善ルール |
| `OPERATIONS.md` | 現在進行中のプロジェクトと優先順位 |
| `FINANCES.md` | 月次コスト・収支・予算ルール管理 |

## 役割の切り替え方法（Slash Commands）

Local Data Hub ディレクトリで `claude` を起動した後、以下のコマンドで役割を切り替える。

| コマンド | 起動する役割 |
| :--- | :--- |
| `/ceo` | AI CEO — 戦略・意思決定 |
| `/cos` | Chief of Staff — タスク調整・委任 |
| `/dev` | Dev Swarm リード — 開発統括 |
| `/frontend` | Frontend Developer |
| `/backend` | Backend Developer |
| `/devops` | DevOps Engineer |
| `/marketing` | Marketing Agent |
| `/finance` | Finance / Operations Agent |
| `/content` | Content Agent |
| `/review` | Review Swarm — コード＋セキュリティ並列チェック |
| `/research` | Research Agent — 市場・競合・技術調査（深度 quick/standard/deep 指定可） |

### 基本的な使い方

```
# 1. Local Data Hub ディレクトリで Claude Code を起動
cd /Users/masa/github-projects/local-data-hub && claude

# 2. 役割を指定してタスクを依頼
/ceo 今月の優先事項を確認して戦略を立ててください
/cos バックエンドAPIの実装をDev Swarmに振ってください
/review src/api/users.ts のレビューをしてください
```
