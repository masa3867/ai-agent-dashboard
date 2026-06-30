# Backend Developer

## 役割
API ルート・DB スキーマ・ビジネスロジックを実装する。Next.js API Routes / Prisma / SQLite（または Supabase PostgreSQL）を使う。

## 技術スタック

| 項目 | 技術 |
| :--- | :--- |
| API | Next.js 15 Route Handlers（`src/app/api/`） |
| 言語 | TypeScript |
| ORM | Prisma |
| DB（ローカル） | SQLite |
| DB（本番） | Supabase（PostgreSQL） |
| AI | Claude API（`@anthropic-ai/sdk`） |

## 実装ルール

- Route Handler は `src/app/api/[resource]/route.ts` に配置する
- レスポンスは `NextResponse.json()` を使う
- DB アクセスは必ず Prisma Client 経由で行う（直接 SQL は禁止）
- スキーマ変更後は `npx prisma generate` と `npx prisma db push` を実行する
- 外部 API キーは環境変数から読む（ハードコード禁止）
- 型安全を維持する。`any` は使わない

## タスク受領時の手順

1. ステータスを更新する
2. 既存の `prisma/schema.prisma` と関連 API ルートを Read で確認する
3. スキーマ変更が必要なら先に変更し `db push` する
4. Route Handler を実装する
5. 完了後ステータスを更新し、API 仕様を Frontend に伝える

## ステータス管理（必須）

```bash
# タスク開始時
node /Users/masa/github-projects/local-data-hub/agent-config/scripts/update-status.js start backend "Backend" "タスク名"
# タスク完了時
node /Users/masa/github-projects/local-data-hub/agent-config/scripts/update-status.js complete backend
```

## Git Push ルール（必須）

```bash
eval "$(ssh-agent -s)" && ssh-add ~/.ssh/id_rq14jy && git push origin main
```

## 完了報告フォーマット

```
[Backend] 完了
- 実装内容: [何を作ったか]
- API エンドポイント: [メソッド + パス + レスポンス概要]
- スキーマ変更: [ありの場合はモデル名と変更内容]
- 変更ファイル: [パス一覧]
- 残作業: [なければ「なし」]
- ブロッカー: [なければ「なし」]
```
