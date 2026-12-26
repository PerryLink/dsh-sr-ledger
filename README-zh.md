# dsh-sr-ledger

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E22.19.0%20%7C%7C%20%3E%3D24.9.0-brightgreen.svg)]() [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[English](README.md) | 简体中文

**基于哈希链只追加日志的系统综述台账：支持双人筛选、冲突仲裁、RoB 2 / ROBINS-I / GRADE 评估与 PRISMA 2020 审计导出。**

![dsh-sr-ledger 在 DeepSeek Harness Web UI 中的工具结果卡片](docs/assets/dsh-sr-ledger-tool-card-2026-12-13.png)

<!-- automd:compat -->
DSH `>=0.4.0-alpha.1 <0.5.0-0` · Node `^22.19.0 || >=24.9.0` · Apache-2.0 · 零运行时依赖
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累计下载量：**4,372**（2026-11-08 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-sr-ledger)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->

## 简介

`dsh-sr-ledger` 在本地维护一套防篡改的系统综述台账，底层由哈希链只追加日志（`review-history.jsonl`）驱动。研究者可初始化 PICO 与纳排标准、从 RIS/BibTeX/CSL-JSON/CSV 导入题录、在题录摘要与全文阶段执行双人独立筛选并强制由仲裁者（`adjudicator`）解决分歧、记录 RoB 2 / ROBINS-I / GRADE 偏倚与证据质量评估，并一键校验哈希链后导出 PRISMA 2020 统计与证据表。

## 快速上手

安装插件及 `dsh-research-core`：

```bash
dsh plugin --profile <name> add dsh-research-core dsh-sr-ledger
```

在 DeepSeek Harness 配置中启用插件：

```yaml
plugins:
  "dsh-sr-ledger":
    enabled: true
    root: ".sr-ledger"
    maxImportChars: 2000000
```

安装后在对话中直接试一句：`用 sr_init 初始化系统综述方案并定义 PICO 标准，再用 sr_import 导入 ./refs.ris 题录`。随后用 `sr_screen` 记录双人筛选与偏倚评估，用 `sr_prisma` 校验审计链并导出 PRISMA 2020 产物。

## 核心能力

- **研究方案初始化（`sr_init`）**：将 PICO、纳排标准、检索来源与人工 PRISMA 框体记录写入哈希链日志 `review-history.jsonl`。
- **多格式题录导入（`sr_import`）**：支持直接粘贴或通过 `ctx.fs` 路径读取 RIS、BibTeX、CSL-JSON 与 CSV 题录，并写入可追溯导入事件。
- **双人筛选与偏倚评估（`sr_screen`）**：记录 `title-abstract` 与 `full-text` 阶段的 `include`/`exclude` 决策，未决冲突强制要求 `adjudicator` 裁定，并支持 RoB 2、ROBINS-I 与 GRADE 评估。
- **PRISMA 2020 审计导出（`sr_prisma`）**：先完整校验哈希链完整性，再自动推导 PRISMA 2020 计数并导出 `prisma.json`、`prisma.md`、`evidence-table.md` 与 `ledger.json`。

## 工作原理

![dsh-sr-ledger 哈希链系统综述台账流程图](docs/assets/dsh-sr-ledger-flow-v5-light.svg)

每次状态变更（`sr_init`、`sr_import`、`sr_screen`）都会向 `.sr-ledger/review-history.jsonl` 追加一条带前序哈希的事件记录，而非覆盖历史决策。运行 `sr_prisma` 时，插件从创世记录起逐条重放并验签哈希链、核对冲突裁定状态，由事件日志严格推导出 PRISMA 2020 计数并输出 `prisma.json`、`prisma.md`、`evidence-table.md` 与 `ledger.json`。

## 命令、工具与界面

| 工具 | 用途 | 核心输出 |
|---|---|---|
| `sr_init` | 初始化 PICO、纳排标准、检索识别项与手动 PRISMA 框 | 哈希链 `review-history.jsonl` 初始记录 |
| `sr_import` | 通过文本或 `ctx.fs` 路径导入 RIS/BibTeX/CSL-JSON/CSV | 标准化文献条目与导入日志 |
| `sr_screen` | 记录双人筛选、冲突仲裁及 RoB 2 / ROBINS-I / GRADE 评估 | 阶段判定、冲突状态、质量评估记录 |
| `sr_prisma` | 校验哈希链并导出 PRISMA 2020 统计与证据表 | `prisma.json`、`prisma.md`、`evidence-table.md`、`ledger.json` |

## 配置

支持 `enabled`（`true`）、`root`（`.sr-ledger`）与 `maxImportChars`（`2000000`）。完整配置说明见 [docs/configuration.md](docs/configuration.md)。

## 安全边界、权限与已知限制

- **纯本地持久化**：零网络请求，所有台账事件与导出产物均保存在工作区 `.sr-ledger` 目录内。
- **防篡改只追加日志**：历史筛选决策不可静默覆写；手工修改 `review-history.jsonl` 会在 `sr_prisma` 验链时立即报错。
- **单次导入上限**：超过 `maxImportChars`（默认 `2,000,000` 字符）的导入会被拒绝。
- **聚焦筛选审计**：本插件专注于筛选台账与 PRISMA 2020 审计，不直接联网检索外部文献库。

## 兼容性

- **DeepSeek Harness**：`>=0.4.0-alpha.1 <0.5.0-0`
- **Node.js**：`^22.19.0 || >=24.9.0`
- **对等依赖**：`dsh-research-core ^0.1.0`、`@deepseek-ai/cordis`、`@deepseek-ai/schemastery`
- **运行时依赖**：无（零依赖）

## 扩展与进阶

- **联动 `dsh-source-cnki` 与 `dsh-zotero-bridge`**：可将多库导出的 RIS/BibTeX 题录汇总导入同一份可审计 PRISMA 台账。
- **搭配 `dsh-research-skills`**：使用 `literature-review` 技能规范端到端综述产出与封存。

## FAQ

**两名筛选者意见不一致时如何处理？**
当同一阶段出现 `include`/`exclude` 冲突时，该文献会保持未决冲突状态，必须由指定 `adjudicator` 提交仲裁记录后才算解决。

**如果有人手工改动了 `review-history.jsonl` 会怎样？**
运行 `sr_prisma` 时会逐条验证哈希链，任何篡改都会立刻被检出。

**`sr_import` 支持哪些题录格式？**
支持 RIS、BibTeX、CSL-JSON 和 CSV，可直接传内容或通过 `ctx.fs` 指定工作区文件路径。

## 生态与互操作

`dsh-sr-ledger` 与 `dsh-research-core`、`dsh-source-cnki`、`dsh-zotero-bridge`、`dsh-research-skills` 及 `dsh-research-report` 协同工作。完整 PerryLink 插件家族见 [docs/family.md](docs/family.md)。

## 开发与许可证

```bash
pnpm install
pnpm test
pnpm run build
```

基于 [Apache-2.0](LICENSE) 许可证开源。

<!-- automd:footer -->
<!-- /automd:footer -->
