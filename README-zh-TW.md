# dsh-sr-ledger

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**雜湊鏈結的系統綜述帳本：支援雙人篩選、衝突裁決、RoB 2 / ROBINS-I / GRADE 評估紀錄與 PRISMA 2020 匯出。**

![dsh-sr-ledger tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-sr-ledger-tool-card-2026-12-13.png)

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0`（已適配 `0.4.1-alpha.1` PTC 預設模式）· Node `^24.22.3 || >=26.13.1` · Apache-2.0 · 零執行期依賴
<!-- /automd:compat -->

### 首次體驗

> 使用 `sr_init` 建立含 PICO 準則的系統綜述方案，再透過 `sr_import` 匯入 `./refs.ris`。

## 概覽

`dsh-sr-ledger` 透過雜湊鏈結的追加式 JSONL 日誌（`review-history.jsonl`）維護本機可防篡改的系統綜述帳本。研究人員可定義 PICO 條件與識別中繼資料，自 RIS、BibTeX、CSL-JSON 或 CSV 匯入文獻，於標題/摘要與全文階段進行雙人篩選與強制衝突裁決，附加 RoB 2 / ROBINS-I / GRADE 評估，並推導可稽核的 PRISMA 2020 流程計數與證據表。

## 快速上手

與 `dsh-research-core` 一併安裝：

```bash
dsh plugin --profile <name> add dsh-research-core dsh-sr-ledger
```

於 DeepSeek Harness 設定帳本目錄：

```yaml
plugins:
  "dsh-sr-ledger":
    enabled: true
    root: ".sr-ledger"
    maxImportChars: 2000000
```

在對話中執行首條指令：`使用 sr_init 建立含 PICO 條件的系統綜述方案，並用 sr_import 匯入 ./refs.ris`，接著用 `sr_screen` 執行雙人篩選、用 `sr_prisma` 匯出可驗 PRISMA 2020 產物。

## 核心能力

- **結構化方案初始化（`sr_init`）**：將 PICO 參數、納入/排除條件、檢索來源與手動 PRISMA 欄位寫入雜湊鏈結的 `review-history.jsonl`。
- **多格式書目匯入（`sr_import`）**：支援內聯內容或工作區路徑（`ctx.fs`）匯入 RIS、BibTeX、CSL-JSON 與 CSV，執行確定性去重與事件留痕。
- **雙人篩選與偏倚評估（`sr_screen`）**：於 `title-abstract` 與 `full-text` 階段記錄 `include`/`exclude` 決策，未經明確 `adjudicator` 裁決前持續標示衝突，並記錄 RoB 2、ROBINS-I 與 GRADE。
- **可稽核 PRISMA 2020 匯出（`sr_prisma`）**：先驗證完整雜湊鏈，再推導 PRISMA 2020 計數並產出 `prisma.json`、`prisma.md`、`evidence-table.md` 與 `ledger.json`。

## 運作原理

![dsh-sr-ledger hash-chained systematic review workflow](docs/assets/dsh-sr-ledger-flow-v5-light.svg)

每次異動（`sr_init`、`sr_import`、`sr_screen`）都會向 `.sr-ledger/review-history.jsonl` 追加雜湊串接事件，絕不覆寫歷史決策。執行 `sr_prisma` 時會自創世事件重放並校驗整條雜湊鏈、核查衝突裁決狀態、由事件流計算精確 PRISMA 2020 數據，並產出四份匯出檔。

## 指令、工具與介面

| 工具 | 用途 | 核心輸出 |
|---|---|---|
| `sr_init` | 初始化綜述方案、PICO、準則與手動 PRISMA 欄位 | 雜湊鏈結 `review-history.jsonl` 創世紀錄 |
| `sr_import` | 內聯或經 `ctx.fs` 匯入 RIS、BibTeX、CSL-JSON、CSV | 追加至帳本的正規化研究紀錄 |
| `sr_screen` | 記錄雙人篩選、衝突裁決與 RoB 2 / ROBINS-I / GRADE | 階段決策、衝突狀態、品質評估紀錄 |
| `sr_prisma` | 驗證稽核鏈並推導 PRISMA 2020 產物 | `prisma.json`、`prisma.md`、`evidence-table.md`、`ledger.json` |

## 設定

可設定選項為 `enabled`（`true`）、`root`（`.sr-ledger`）與 `maxImportChars`（`2000000`）。完整結構請見 [docs/configuration.md](docs/configuration.md)。

## 安全邊界、權限與已知限制

- **純本地儲存**：零網路請求，所有帳本狀態與匯出檔皆留在當前工作區的 `.sr-ledger` 內。
- **防篡改追加日誌**：決策永不靜默覆寫；手動修改 `review-history.jsonl` 會在 `sr_prisma` 時立即觸發雜湊鏈校驗失敗。
- **匯入長度上限**：單次匯入超過 `maxImportChars`（預設 `2,000,000` 字元）將被拒絕。
- **不含自動資料庫檢索**：本外掛專注於篩選決策追蹤與稽核，不直接連線查詢文獻資料庫。

## 相容性

- **DeepSeek Harness**：`>=0.4.0-rc.1 <0.5.0-0`（已適配 `0.4.1-alpha.1` PTC 預設模式）
- **Node.js**：`^24.22.3 || >=26.13.1`
- **Peer 依賴**：`dsh-research-core ^0.1.0`、`@deepseek-ai/cordis`、`@deepseek-ai/schemastery`、`@perrylink/dsh-core`
- **執行期依賴**：無（零依賴）

## 擴充與進階用法

- **搭配 `dsh-source-cnki` 與 `dsh-zotero-bridge`**：將多來源匯出的 RIS/BibTeX 整合進單一可稽核 PRISMA 帳本。
- **搭配 `dsh-research-skills`**：使用 `literature-review` SOP 規範端到端綜述留痕。

## 常見問題

**兩名篩選者意見分歧時如何處理？**
同一階段出現 `include`/`exclude` 衝突時，該紀錄會維持未決衝突狀態，直到附帶明確 `adjudicator` 的裁決寫入才結案。

**若有人手動修改 `review-history.jsonl` 會怎樣？**
`sr_prisma` 會驗證所有事件的雜湊鏈並立即回報鏈完整性錯誤。

**`sr_import` 支援哪些書目格式？**
支援 RIS、BibTeX、CSL-JSON 與 CSV，可直接貼上或透過 `ctx.fs` 讀取工作區檔案。

## 生態與互通性

`dsh-sr-ledger` 與 `dsh-research-core`、`dsh-source-cnki`、`dsh-zotero-bridge`、`dsh-research-skills` 及 `dsh-research-report` 互通。完整目錄見 [docs/family.md](docs/family.md)。

## 開發與授權

```bash
pnpm install
pnpm test
pnpm run build
```

採用 [Apache-2.0](LICENSE) 授權條款。
