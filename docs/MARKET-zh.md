# 系统综述账本（`dsh-sr-ledger`）

> 面向 DeepSeek Harness 的可验哈希链系统综述审计账本：记录 PICO 方案与修订、多格式文献导入去重、双人筛选与强制冲突裁决、RoB 2 / ROBINS-I / GRADE 评估，并自动推导 PRISMA 2020 流程与证据表。

## 适用人群与场景

- **系统综述与 Meta 分析团队**：把题录筛选、全文复核与双人分歧裁决全程落入只追加哈希链日志（`review-history.jsonl`），事后可审计复核。
- **PRISMA 2020 合规交付**：自动从事件日志推导各阶段计数，杜绝手工拼数导致的流程数字对不上。
- **质量与偏倚评估留痕**：在同一账本内记录 RoB 2、ROBINS-I 与 GRADE 评估并导出 `prisma.json`、`prisma.md`、`evidence-table.md`、`ledger.json`。

## 核心工具

- `sr_init`：初始化综述方案、PICO 准则、检索来源与手动 PRISMA 栏位。
- `sr_import`：导入 RIS、BibTeX、CSL-JSON 或 CSV（内联或 `ctx.fs` 路径）并确定性去重。
- `sr_screen`：记录 `title-abstract` / `full-text` 双人筛选、显式 `adjudicator` 冲突裁决与 RoB/GRADE 评估。
- `sr_prisma`：整链校验哈希完整性并导出 PRISMA 2020 全套产物。

## 快速安装

```bash
dsh plugin --profile <name> add dsh-research-core dsh-sr-ledger
```

## 安全与权限边界

- 纯本地执行，零网络请求、零运行时依赖，所有账本与导出产物仅存放在工作区 `.sr-ledger` 目录。
- 追加式防篡改日志：手工修改 `review-history.jsonl` 将在 `sr_prisma` 校验时立即报错。
- 单次导入受 `maxImportChars`（默认 `2,000,000` 字符）上限保护；兼容 DSH `>=0.4.0-rc.1 <0.5.0-0` 与 Node `^24.22.3 || >=26.13.1`；Apache-2.0 协议。
