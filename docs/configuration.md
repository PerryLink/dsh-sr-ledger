# Configuration & Tool Reference (`dsh-sr-ledger`)

## Plugin Configuration

| Key | Type | Default | Description |
|---|---|---|---|
| `enabled` | `boolean` | `true` | Set to `false` to disable mounting all tools. |
| `root` | `string` | `.sr-ledger` | Ledger root (`review.json`, `review-history.jsonl`, journals, `exports/`). |
| `maxImportChars` | `number` | `2000000` | Maximum characters accepted per `sr_import` call (inline content or file path). |

## Tools

| Tool | Inputs | Outputs |
|---|---|---|
| `sr_init` | `{ title?, pico?, criteria?, identification?, manual?, records? }` | `{ ok, review, imported: { added, skipped }, recordCount }` — creates/revises protocol, appends to `review-history.jsonl`, deduplicates by DOI/PMID/arXiv/title. |
| `sr_import` | `{ content \| path, format?, title?, identification?, manual? }` | `{ ok, format, parsed, skipped, imported, recordCount, warnings, review }` — imports `ris`, `bibtex`, `csl-json`, or `csv` (`path` requires `ctx.fs`). |
| `sr_screen` | `{ recordId, reviewer, stage, decision, reason?, role?, assessment? }` | `{ ok, state, openConflicts, assessment? }` — records `include`/`exclude` at `title-abstract` or `full-text`, holds conflicts open for an `adjudicator`, attaches RoB 2 / ROBINS-I / GRADE assessments. |
| `sr_prisma` | `{}` | `{ ok, counts, issues, robSummary, integrity, exports }` — derives PRISMA 2020 counts, verifies hash-chained audit log, and writes `prisma.json`, `prisma.md`, `evidence-table.md`, `ledger.json` under `<root>/exports`. |

## Integrity & Error Codes

Integrity checks: `unknown_record`, `exclude_without_reason`, `adjudication_without_conflict`, `duplicate_decision`, `full_text_without_ta_include`, `open_conflicts`, `identification_counts_missing`, `no_records`, `included_without_assessment`, `assessment_of_excluded`, plus audit-chain verification.

Error codes: `INVALID_INPUT`, `NOT_INITIALIZED`, `RECORD_UNKNOWN`, `NO_CONFLICT`, `EMPTY_IMPORT`, `IO`.
