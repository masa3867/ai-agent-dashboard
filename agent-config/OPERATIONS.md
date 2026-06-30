# OPERATIONS.md — 現在の優先事項

> CEOが管理。CoSが週次で更新。全エージェントがセッション開始時に参照する。

## 現在のフォーカス

| 優先度 | プロジェクト / タスク | 担当 | 期限 | ステータス |
| :--- | :--- | :--- | :--- | :--- |
| 🔴 高 | BriefingAI — 本番環境セットアップ | オーナー | 最優先 | ⏳ MVP実装済み・環境変数未設定 |
| 🔴 高 | MinutesAI — 本番環境セットアップ | オーナー | 最優先 | ⏳ MVP実装済み・環境変数未設定 |
| 🟡 中 | Enterprise Knowledge Reclaim — 本番環境セットアップ | オーナー | 随時 | ⏳ MVP実装済み・環境変数未設定 |
| 🟡 中 | AI Web Studios — 顧客獲得・営業活動 | オーナー | 随時 | ⏳ LP公開済み・受注前 |
| 🟢 低 | Local Data Hub — toC配布に向けたDB永続化・機能完成 | Dev Swarm | 随時 | ⏳ UI実装済み・モック段階 |
| 🟢 低 | ドメイン取得・ブランディング（全プロジェクト） | オーナー | MVP後 | 未着手 |

## 進行中プロジェクト

### 1. BriefingAI（最優先）
- **目的**: AI情報収集・スコアリング・通知SaaS（キーワード監視→重要度判定→Slack通知）
- **完了条件**: 有料ユーザー獲得・MRR達成
- **担当スウォーム**: Dev Swarm
- **開始日**: 2026-05-14
- **ステータス**: MVP実装済み・モックデータで動作確認可能
- **リポジトリ**: https://github.com/masa3867/briefing-ai
- **技術スタック**: Next.js 15 + Claude API + Vercel Cron Jobs（毎時）+ Supabase + Slack通知 + Vercel Pro
- **オーナー作業**: Supabase プロジェクト作成 + Anthropic API Key + Slack Webhook URL → Vercel 環境変数設定 → デプロイ
- **画面URL**:
  - `/dashboard` — トピック一覧（スコア・フィルタ・検索）
  - `/topics/[id]` — トピック詳細（AI要約・ステータス変更）
  - `/settings` — 監視キーワード管理
  - `/settings/delivery` — Slack/n8n通知設定

### 2. MinutesAI
- **目的**: 日本語特化のAI議事録・タスク自動生成SaaS
- **完了条件**: 有料ユーザー100名・MRR 30万円達成
- **担当スウォーム**: Dev Swarm
- **開始日**: 2026-05-14
- **ステータス**: MVP実装済み・モックデータで動作確認可能
- **リポジトリ**: https://github.com/masa3867/minutes-ai
- **技術スタック**: Next.js 15 + Supabase + Claude API + Stripe + Vercel
- **オーナー作業**: Supabase / Anthropic / Stripe 各アカウント取得（GitHub Issues #1〜#5参照）
- **画面URL**:
  - `/dashboard` — 会議一覧
  - `/dashboard/new` — 新規会議登録・AI議事録生成
  - `/dashboard/meetings/[id]` — 議事録詳細・アクションアイテム
  - `/dashboard/settings` — プラン管理（Stripe）

### 3. Enterprise Knowledge Reclaim
- **目的**: 社内システムドキュメントをRAGでAI検索・回答するSaaS
- **完了条件**: 社内展開・有料ライセンス獲得
- **担当スウォーム**: Dev Swarm
- **開始日**: 2026-05-15
- **ステータス**: MVP実装済み・モックデータで動作確認可能
- **リポジトリ**: https://github.com/masa3867/enterprise-knowledge-reclaim
- **技術スタック**: Next.js 15 + Claude API + Pinecone（RAG）+ Vercel
- **オーナー作業**: Anthropic API Key / Pinecone セットアップ（GitHub Issues #1〜#3参照）
- **画面URL**:
  - `/ask` — 社内ドキュメントへの質問・AI回答
  - `/documents` — ドキュメント一覧（8件のモック）
  - `/documents/[id]` — ドキュメント詳細
  - `/history` — 質問履歴・フィードバック確認

### 4. AI Web Studios
- **目的**: AI生成プロトタイプ × プロ実装によるWeb制作サービス（中小企業・フリーランサー向け）
- **完了条件**: 受注獲得・売上発生
- **担当スウォーム**: Business Swarm（マーケティング・営業）
- **開始日**: 2026-06-05
- **ステータス**: LP公開済み・受注前
- **リポジトリ**: /Users/masa/github-projects/ai-web-studios
- **サービスURL**: https://www.ai-web-studios.com/
- **技術スタック**: Next.js + Framer Motion + Vercel + MicroCMS（オプション）
- **料金体系**:
  - AIデモ: ¥30,000
  - LP制作: ¥50,000（ソースコード買い取り）
  - コーポレートサイト: ¥150,000（Vercelアカウント移管）
  - CMS追加: +¥50,000
- **次のアクション**: 集客施策（SNS・SEO・紹介営業）の立案と実行

### 5. Local Data Hub
- **目的**: ローカルデータ（CSV/Excel/SQLite/JSON）をAIが横断分析・自動レポート生成する個人用ツール。将来的にtoC向け配布を検討。
- **完了条件（現フェーズ）**: 個人利用として安定動作。toC配布フェーズでは配布パッケージ化・ドキュメント整備。
- **担当スウォーム**: Dev Swarm
- **開始日**: 2026-06-09（推定）
- **ステータス**: UI実装済み・モック/メモリストア段階（Prisma永続化・Claude API連携が主要残タスク）
- **リポジトリ**: https://github.com/masa3867/local-data-hub
- **技術スタック**: Next.js 16 + TypeScript + SQLite + Prisma + Claude API（オプション）
- **主な残タスク**:
  - ミーティング・探索・設定のPrisma永続化
  - AIレポート生成のClaude API本実装
  - toC配布フェーズ：配布方法の検討（Electron化 or Webアプリ化）
- **画面**:
  - `/dashboard` — データ概要
  - `/sources` — データソース管理・アップロード
  - `/explore` — データ探索
  - `/reports` — AIレポート生成
  - `/meetings` / `/ideas` / `/projects` — 個人生産性管理

## 今月のKPI目標

| KPI | 目標値 | 現在値 | 達成率 |
| :--- | :--- | :--- | :--- |
| 月間収益 | ¥0（MVP前） | ¥0 | -% |
| 新規顧客数 | 0件（MVP前） | 0件 | -% |
| MVP本番デプロイ数 | 3件 | 0件（実装済み・未デプロイ） | 0% |

## 意思決定ログ

| 日付 | 決定内容 | 理由 | 決定者 |
| :--- | :--- | :--- | :--- |
| 2026-05-14 | MinutesAI（AI議事録SaaS）を開発開始 | 市場普遍性・日本語圏の空白地帯・技術実現可能性が最も高い | CEO |
| 2026-05-14 | BriefingAI（AI情報収集SaaS）を開発開始 | TechSol壁打ち資料のPlan1として選定 | CEO |
| 2026-05-15 | Enterprise Knowledge Reclaim を開発開始 | TechSol壁打ち資料のRAG活用案として選定 | CEO |
| 2026-05-15 | BriefingAI を対応最優先プロジェクトに設定 | オーナー指示 | CEO |
| 2026-05-15 | 全プロジェクトをモックモードで実装 | 環境変数なしで即動作確認できる体制を優先 | CEO |
| 2026-05-16 | BriefingAI の n8n を廃止、Vercel Cron Jobs + Supabase に全面移行 | n8n 未設定のため最初から不要・Vercel Pro 既契約でコスト増なし・毎時収集で競合差別化 | CEO |
| 2026-06-05 | AI Web Studios をプロジェクトに追加 | LP公開済み・Web制作サービスとしてポートフォリオに組み込み。Business Swarmによる集客施策立案を次フェーズとして設定 | CEO |
| 2026-06-10 | Local Data Hub をプロジェクトに追加（優先度:低） | 現在は個人用ローカルツールだが将来のtoC配布を見据えて管理対象に。SaaSプロダクト（BriefingAI・MinutesAI）の本番デプロイ完了後に開発優先度を上げる | CEO |
