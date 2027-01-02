# dsh-sr-ledger

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E24.22.3%20%7C%7C%20%3E%3D26.13.1-339933?style=flat-square&labelColor=2B3245)](package.json) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

**Hash-chained systematic review ledger with dual screening, conflict adjudication, RoB 2 / ROBINS-I / GRADE recording, and PRISMA 2020 export.**

![dsh-sr-ledger tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-sr-ledger-tool-card-2026-12-13.png)

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` PTC default mode) · Node `^24.22.3 || >=26.13.1` · Apache-2.0 · Zero runtime dependencies
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累计下载量：**4,372**（2026-11-08 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-sr-ledger)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->


### Try This First

> Use `sr_init` to create a systematic review protocol with PICO criteria, then import `./refs.ris` via `sr_import`.

## Overview

`dsh-sr-ledger` maintains a local, tamper-evident systematic review ledger backed by a hash-chained append-only JSONL journal (`review-history.jsonl`). Researchers can define PICO criteria and identification metadata, import records from RIS, BibTeX, CSL-JSON, or CSV, run dual-reviewer screening at title/abstract and full-text stages with mandatory adjudication for open conflicts, attach RoB 2 / ROBINS-I / GRADE assessments, and derive audited PRISMA 2020 counts and evidence tables.

## Quick Start

Install the plugin alongside `dsh-research-core`:

```bash
dsh plugin --profile <name> add dsh-research-core dsh-sr-ledger
```

Configure the ledger directory in DeepSeek Harness:

```yaml
plugins:
  "dsh-sr-ledger":
    enabled: true
    root: ".sr-ledger"
    maxImportChars: 2000000
```

Try a first prompt in chat: `Use sr_init to create a systematic review protocol with PICO criteria, then import ./refs.ris via sr_import`. Continue with `sr_screen` for dual screening and `sr_prisma` to export verified PRISMA 2020 outputs.

## Core Capabilities

- **Structured protocol initialization (`sr_init`)**: Records PICO parameters, inclusion/exclusion criteria, identification sources, and manual PRISMA boxes into a hash-chained `review-history.jsonl` journal.
- **Multi-format bibliographic import (`sr_import`)**: Ingests RIS, BibTeX, CSL-JSON, and CSV via inline content or workspace file path (`ctx.fs`) with deterministic deduplication and event logging.
- **Dual screening & appraisal (`sr_screen`)**: Logs `include`/`exclude` decisions at `title-abstract` and `full-text` stages, flags open reviewer conflicts until resolved by an explicit `adjudicator`, and records RoB 2, ROBINS-I, and GRADE assessments.
- **Audited PRISMA 2020 export (`sr_prisma`)**: Verifies the entire hash chain before deriving PRISMA 2020 counts and exporting `prisma.json`, `prisma.md`, `evidence-table.md`, and `ledger.json`.

## How It Works

![dsh-sr-ledger hash-chained systematic review workflow](docs/assets/dsh-sr-ledger-flow-v5-light.svg)

Every mutation (`sr_init`, `sr_import`, `sr_screen`) appends a hash-linked event to `.sr-ledger/review-history.jsonl` rather than overwriting previous decisions. When `sr_prisma` runs, it replays and verifies the hash chain from genesis, checks conflict resolution status, computes exact PRISMA 2020 flow counts from the event log, and materializes `prisma.json`, `prisma.md`, `evidence-table.md`, and `ledger.json`.

## Commands, Tools & UI

| Tool | Purpose | Key Output |
|---|---|---|
| `sr_init` | Initialize review protocol, PICO, criteria, and manual PRISMA boxes | Hash-chained `review-history.jsonl` genesis record |
| `sr_import` | Import RIS, BibTeX, CSL-JSON, or CSV inline or via `ctx.fs` path | Normalized study records appended to the ledger |
| `sr_screen` | Record dual screening, conflict adjudication, and RoB 2 / ROBINS-I / GRADE | Stage decisions, conflict status, appraisal records |
| `sr_prisma` | Verify audit chain and derive PRISMA 2020 outputs | `prisma.json`, `prisma.md`, `evidence-table.md`, `ledger.json` |

## Configuration

Configurable options are `enabled` (`true`), `root` (`.sr-ledger`), and `maxImportChars` (`2000000`). See [docs/configuration.md](docs/configuration.md) for the complete schema.

## Security Boundaries, Permissions & Known Limitations

- **Local-only storage**: Makes zero network requests; all ledger state and exports stay inside `.sr-ledger` in the active workspace.
- **Tamper-evident append-only journal**: Decisions are never silently overwritten; manual edits to `review-history.jsonl` break hash-chain verification during `sr_prisma`.
- **Import size ceiling**: Single imports larger than `maxImportChars` (default `2,000,000` characters) are rejected.
- **No automated database search**: `dsh-sr-ledger` tracks and audits screening decisions rather than querying bibliographic databases directly.

## Compatibility

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` PTC default mode)
- **Node.js**: `^24.22.3 || >=26.13.1`
- **Peer dependencies**: `dsh-research-core ^0.1.0`, `@deepseek-ai/cordis`, `@deepseek-ai/schemastery`
- **Runtime dependencies**: None (zero dependencies)

## Extensions & Advanced Usage

- **Pair with `dsh-source-cnki` and `dsh-zotero-bridge`**: Combine exported RIS/BibTeX records from multiple databases into a single audited PRISMA ledger.
- **Pair with `dsh-research-skills`**: Use the `literature-review` SOP to structure end-to-end review documentation.

## FAQ

**How does `dsh-sr-ledger` handle disagreements between two screeners?**
When two reviewers record conflicting `include`/`exclude` decisions at the same stage, the record remains in an open conflict state until resolved by a decision carrying an explicit `adjudicator`.

**What happens if someone manually edits `review-history.jsonl`?**
`sr_prisma` verifies the hash chain across all events and reports chain integrity failures immediately.

**Which bibliographic formats can `sr_import` read?**
RIS, BibTeX, CSL-JSON, and CSV, either pasted inline or read from a workspace path via `ctx.fs`.

## Ecosystem & Interoperability

`dsh-sr-ledger` integrates with `dsh-research-core`, `dsh-source-cnki`, `dsh-zotero-bridge`, `dsh-research-skills`, and `dsh-research-report`. See the full PerryLink catalog in [docs/family.md](docs/family.md).

## Development & License

```bash
pnpm install
pnpm test
pnpm run build
```

Licensed under the [Apache-2.0](LICENSE) license.

<!-- automd:footer -->
<!-- /automd:footer -->

### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。
