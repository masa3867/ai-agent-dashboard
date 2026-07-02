Review Swarmとして、コードレビューとセキュリティレビューを**並列で**実施してください。

以下の2つのファイルを読み、それぞれの観点で同時にレビューを行ってください。

@agent-config/review/code/CLAUDE.md
@agent-config/review/security/CLAUDE.md

レビュー対象: $ARGUMENTS

## 実施手順

1. Code ReviewとSecurity Reviewを並列で実施する
2. 両方の結果を `agent-config/review/CLAUDE.md` のフォーマットで出力する
3. 最終判定（APPROVED / CHANGES REQUESTED / BLOCKED）を明示する

レビュー対象のファイルパスや内容が指定されていない場合は「レビュー対象のファイルまたはコードを教えてください。」と聞いてください。
