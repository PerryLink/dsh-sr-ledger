# dsh-sr-ledger

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**ハッシュ連鎖型の系統的レビュー台帳：二重スクリーニング、意見不一致の裁定、RoB 2 / ROBINS-I / GRADE 評価、PRISMA 2020 エクスポートに対応。**

![dsh-sr-ledger tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-sr-ledger-tool-card-2026-12-13.png)

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0`（`0.4.1-alpha.1` PTC デフォルトモード対応）· Node `^24.22.3 || >=26.13.1` · Apache-2.0 · ランタイム依存なし
<!-- /automd:compat -->

### まずはここから

> `sr_init` で PICO 基準を含む系統的レビュープロトコルを作成し、`sr_import` で `./refs.ris` を取り込んでください。

## 概要

`dsh-sr-ledger` は、ハッシュ連鎖型の追記専用 JSONL ジャーナル（`review-history.jsonl`）に裏付けられた改ざん検知可能なローカル系統的レビュー台帳です。PICO 基準の定義、RIS / BibTeX / CSL-JSON / CSV からの取り込み、タイトル・抄録および全文段階での二重スクリーニングと明示的裁定、RoB 2 / ROBINS-I / GRADE 評価の記録、監査済み PRISMA 2020 集計とエビデンス表の出力を行えます。

## クイックスタート

`dsh-research-core` とあわせてインストールします。

```bash
dsh plugin --profile <name> add dsh-research-core dsh-sr-ledger
```

DeepSeek Harness で台帳ディレクトリを設定します。

```yaml
plugins:
  "dsh-sr-ledger":
    enabled: true
    root: ".sr-ledger"
    maxImportChars: 2000000
```

チャットで最初のプロンプト（`sr_init で PICO 基準付きプロトコルを作成し、sr_import で ./refs.ris を取り込んでください`）を実行し、続けて `sr_screen` と `sr_prisma` を進めます。

## 主な機能

- **構造化プロトコル初期化（`sr_init`）**：PICO パラメータ、適格基準、検索元、手動 PRISMA ボックスをハッシュ連鎖付き `review-history.jsonl` に記録します。
- **多形式書誌インポート（`sr_import`）**：RIS・BibTeX・CSL-JSON・CSV をインラインまたは `ctx.fs` 経由で取り込み、決定的な重複排除を行います。
- **二重スクリーニングと質的評価（`sr_screen`）**：`title-abstract` と `full-text` の `include`/`exclude` 判断を記録し、明示的な `adjudicator` による裁定まで不一致を保持しつつ RoB 2 / ROBINS-I / GRADE を保存します。
- **監査済み PRISMA 2020 出力（`sr_prisma`）**：ハッシュ連鎖全体を検証したうえで PRISMA 2020 件数を算出し、`prisma.json`、`prisma.md`、`evidence-table.md`、`ledger.json` を出力します。

## 仕組み

![dsh-sr-ledger hash-chained systematic review workflow](docs/assets/dsh-sr-ledger-flow-v5-light.svg)

すべての更新（`sr_init`、`sr_import`、`sr_screen`）は過去の判断を上書きせず `.sr-ledger/review-history.jsonl` にハッシュ連鎖イベントとして追記されます。`sr_prisma` は最初からチェーンを再検証し、未解決の不一致をチェックしたうえで PRISMA 2020 出力を生成します。

## コマンド・ツール・UI

| ツール | 用途 | 主な出力 |
|---|---|---|
| `sr_init` | プロトコル、PICO、適格基準、手動 PRISMA ボックスを初期化 | ハッシュ連鎖 `review-history.jsonl` 初期レコード |
| `sr_import` | RIS / BibTeX / CSL-JSON / CSV を取り込む | 台帳へ追記された正規化研究レコード |
| `sr_screen` | 二重スクリーニング、不一致裁定、RoB 2 / ROBINS-I / GRADE を記録 | 段階判断、不一致状態、評価レコード |
| `sr_prisma` | 監査チェーンを検証し PRISMA 2020 成果物を生成 | `prisma.json`、`prisma.md`、`evidence-table.md`、`ledger.json` |

## 設定

設定可能なオプションは `enabled`（`true`）、`root`（`.sr-ledger`）、`maxImportChars`（`2000000`）です。完全なスキーマは [docs/configuration.md](docs/configuration.md) を参照してください。

## セキュリティ境界・権限・既知の制限

- **ローカル完結**：ネットワーク通信は一切行わず、すべての台帳状態と出力はワークスペース内 `.sr-ledger` に保存されます。
- **改ざん検知可能な追記ログ**：判断が暗黙に上書きされることはなく、`review-history.jsonl` を手動改変すると `sr_prisma` 実行時に検証エラーとなります。
- **インポート上限**：`maxImportChars`（既定 `2,000,000` 文字）を超える単一入力は拒否されます。
- **自動 DB 検索は対象外**：書誌データベース検索自体ではなく、スクリーニング判断の記録と監査に特化しています。

## 互換性

- **DeepSeek Harness**：`>=0.4.0-rc.1 <0.5.0-0`（`0.4.1-alpha.1` PTC デフォルトモード対応）
- **Node.js**：`^24.22.3 || >=26.13.1`
- **Peer 依存**：`dsh-research-core ^0.1.0`、`@deepseek-ai/cordis`、`@deepseek-ai/schemastery`、`@perrylink/dsh-core`
- **ランタイム依存**：なし（ゼロ依存）

## 拡張と高度な使い方

- **`dsh-source-cnki` / `dsh-zotero-bridge` と併用**：複数データベースからの RIS/BibTeX 出力を単一の監査済み PRISMA 台帳へ統合できます。
- **`dsh-research-skills` と併用**：`literature-review` SOP で一貫したレビュー文書化を実施できます。

## よくある質問

**2 人のスクリーナー間で判断が割れた場合はどうなりますか？**
同一段階で `include`/`exclude` が衝突した場合、明示的な `adjudicator` を伴う裁定が記録されるまで未解決の衝突状態が維持されます。

**`review-history.jsonl` を手動編集するとどうなりますか？**
`sr_prisma` が全イベントのハッシュ連鎖を検証し、整合性エラーを即座に報告します。

**`sr_import` が読み込める書誌形式は？**
RIS、BibTeX、CSL-JSON、CSV に対応しています（インライン貼り付けおよび `ctx.fs` パス読み込み）。

## エコシステムと相互運用性

`dsh-sr-ledger` は `dsh-research-core`、`dsh-source-cnki`、`dsh-zotero-bridge`、`dsh-research-skills`、`dsh-research-report` と連携します。全カタログは [docs/family.md](docs/family.md) を参照してください。

## 開発とライセンス

```bash
pnpm install
pnpm test
pnpm run build
```

[Apache-2.0](LICENSE) ライセンスの下で公開されています。
