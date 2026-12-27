# dsh-sr-ledger

[![npm version](https://img.shields.io/npm/v/dsh-sr-ledger?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-sr-ledger)
[![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE)
[![dshfind downloads](https://dshfind.com/api/badge/PerryLink/dsh-sr-ledger?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-sr-ledger?ref=badge)

[简体中文](README.md) · [English](README-en.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

**Systematic-review ledger for DeepSeek Harness: PRISMA 2020 protocol revisions, dual screening with conflict adjudication, RoB 2/ROBINS-I/GRADE assessments, derived PRISMA counts with integrity checks, and export bundles backed by a hash-chained append-only journal.**

<!-- automd:compat -->
> Compatibility: DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` · Node `>=24.9.0 <25 || >=26.13.1` · License `Apache-2.0`
<!-- /automd:compat -->

> Community plugin maintained by PerryLink (not affiliated with DeepSeek).

## Quick Start

1. Install in your DSH profile:

```bash
dsh plugin --profile <name> add dsh-sr-ledger
```

2. Verify the plugin is mounted:

```bash
# macOS / Linux
dsh --profile <name> --dump-config | grep -A4 'perrylink-sr-ledger'
# Windows PowerShell
dsh --profile <name> --dump-config | Select-String 'perrylink-sr-ledger' -Context 0,4
```

3. Uninstall anytime:

```bash
dsh plugin --profile <name> remove dsh-sr-ledger
```

### Try this first after install

> Use dsh-sr-ledger to run a quick dry-run check on my current workspace and summarize the results.

### Install from DSH Desktop Marketplace

Browse all PerryLink plugins inside DSH Desktop: **Marketplace -> Sources -> Add Source -> paste** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **-> Select**. Installation still goes through npm identity verification and your confirmation.

## Tools & Capabilities

| Tool | Permission / Risk | Purpose |
| --- | --- | --- |
| `sr_init` | Initialize review protocol, PICO, criteria, and manual PRISMA boxes | Hash-chained `review-history.jsonl` genesis record |
| `sr_import` | Import RIS, BibTeX, CSL-JSON, or CSV inline or via `ctx.fs` path | Normalized study records appended to the ledger |
| `sr_screen` | Record dual screening, conflict adjudication, and RoB 2 / ROBINS-I / GRADE | Stage decisions, conflict status, appraisal records |
| `sr_prisma` | Verify audit chain and derive PRISMA 2020 outputs | `prisma.json`, `prisma.md`, `evidence-table.md`, `ledger.json` |

## Permissions & Security Boundary

- **Declared Capabilities**: `tools:register`
- **Local-First Execution**: Runs inside your local DeepSeek Harness runtime with zero telemetry sent to PerryLink.
- **Compatibility**: DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`, Node.js `>=24.9.0 <25 || >=26.13.1`.

## Development & License

```bash
pnpm install
pnpm test
```

Released under the Apache-2.0 License.

## DSH Compatibility

- Verified compatible with **DeepSeek Harness `0.4.0-rc.1`** (Cordis 4.x lifecycle & plugin contract, `engines.dsh`: `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`).
