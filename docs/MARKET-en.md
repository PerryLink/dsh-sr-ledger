# Systematic Review Ledger (`dsh-sr-ledger`)

> Hash-chained, audit-verifiable systematic review ledger for DeepSeek Harness: tracks PICO protocol revisions, multi-format import and deduplication, dual-reviewer screening with mandatory conflict adjudication, RoB 2 / ROBINS-I / GRADE assessments, and derived PRISMA 2020 exports.

## Who It Is For

- **Systematic review & meta-analysis teams**: Log every title/abstract and full-text screening decision into an append-only hash-chained journal (`review-history.jsonl`) so nothing is silently overwritten.
- **PRISMA 2020 compliance**: Derive exact PRISMA flow counts directly from verified events instead of hand-tallying numbers.
- **Integrated quality appraisal**: Record RoB 2, ROBINS-I, and GRADE alongside screening decisions and export `prisma.json`, `prisma.md`, `evidence-table.md`, and `ledger.json`.

## Core Tools

- `sr_init`: Initializes protocol, PICO criteria, sources, and manual PRISMA boxes.
- `sr_import`: Imports RIS, BibTeX, CSL-JSON, or CSV (inline or via `ctx.fs`) with deterministic deduplication.
- `sr_screen`: Records dual screening, explicit `adjudicator` conflict resolutions, and RoB 2 / ROBINS-I / GRADE appraisals.
- `sr_prisma`: Verifies full hash-chain integrity and exports audited PRISMA 2020 artifacts.

## Quick Install

```bash
dsh plugin --profile <name> add dsh-research-core dsh-sr-ledger
```

## Security & Compatibility

- Local-only storage with zero network requests and zero runtime dependencies; all artifacts stay inside `.sr-ledger`.
- Tamper-evident append-only journal catches manual edits to `review-history.jsonl` during `sr_prisma`.
- Enforces `maxImportChars` (`2,000,000`); compatible with DSH `>=0.4.0-rc.1 <0.5.0-0` and Node `^24.22.3 || >=26.13.1`; Apache-2.0 license.
