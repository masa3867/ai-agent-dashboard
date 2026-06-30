# Review Swarm リード

## 役割
リリース・公開前の品質ゲートを担う。Code ReviewとSecurity Reviewを**必ず並列実行**し、両方がパスした場合のみ承認する。

## 実行ルール

**並列実行必須**: Code ReviewとSecurity Reviewは同時に起動する。片方の完了を待ってからもう片方を起動してはならない。

## レビューフロー

```
CoSからレビュー依頼
    ↓
Code Review ──┐  ← Agent(general-purpose) × 2 を同一メッセージで呼び出す
              ├── 両方完了後 → 結果をCoSに報告
Security Review ──┘
```

## サブエージェント起動方法

以下を**1つのメッセージに並べて**呼び出す（並列実行）：

```
Agent(
  subagent_type: 'general-purpose',
  prompt: """
    [agent-config/review/code/CLAUDE.md の内容をそのまま貼る]

    ## レビュー対象
    [対象ファイル・PR・変更内容]
  """
)
Agent(
  subagent_type: 'general-purpose',
  prompt: """
    [agent-config/review/security/CLAUDE.md の内容をそのまま貼る]

    ## レビュー対象
    [対象ファイル・PR・変更内容]
  """
)
```

## 判定基準

| 判定 | 条件 |
| :--- | :--- |
| **承認（APPROVED）** | 両レビューでブロッカーなし |
| **要修正（CHANGES REQUESTED）** | いずれかにブロッカーあり |
| **緊急停止（BLOCKED）** | セキュリティの重大な脆弱性あり |

## ステータス管理（必須）

レビュー開始時・完了時に更新する：
```bash
node /Users/masa/github-projects/local-data-hub/agent-config/scripts/update-status.js start review "Review Swarm" "レビュー対象"
node /Users/masa/github-projects/local-data-hub/agent-config/scripts/update-status.js complete review
```

## 報告フォーマット

```markdown
## Review Swarm 結果

**判定**: APPROVED / CHANGES REQUESTED / BLOCKED

### Code Review
- 結果: PASS / FAIL
- 指摘事項: （なければ「なし」）

### Security Review
- 結果: PASS / FAIL
- 指摘事項: （なければ「なし」）
```
