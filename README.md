<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-sr-ledger/main/docs/assets/dsh-sr-ledger-tool-card-2026-12-13.png" width="100%" alt="dsh-sr-ledger real tool-result card: the sr_import call expanded in the DeepSeek Harness Web UI, showing its input arguments and the tool's genuine parse/dedup summary (parsed 4, added 3, duplicate 1, skipped 1 plus the skip warning); the same turn also records 5 real sr_screen decisions and the PRISMA 2020 counts derived by sr_prisma from the append-only ledger (1 included, 1 excluded at title/abstract, 1 excluded at full text, ledger chain intact / 7 events)">

<sub>Real screenshot (2026-12-13, DSH <code>dsh-v0.3.0-rc.1</code>): the Web UI rendering of the <code>sr_import</code> tool result — the input is a BibTeX export constructed from the tool schema (3 usable records + 1 duplicate DOI + 1 title-less entry, which trigger the real dedup/skip counting) and the output is the tool's genuine parse/dedup summary (parsed 4, added 3, duplicate 1, skipped 1 plus the skip warning); the same turn also records 5 real sr_screen decisions and the PRISMA 2020 counts derived by sr_prisma from the append-only ledger (1 included, 1 excluded at title/abstract, 1 excluded at full text, ledger chain intact / 7 events). The session is a fixture built from the real tool output and loaded by the host, not a mockup.</sub>

# dsh-sr-ledger

Current version `0.2.12`.

**A systematic-review ledger that survives review: append-only, dual-screened, PRISMA 2020, audit-verifiable.**

*Records the protocol, every screening decision with reviewer and stage, conflict adjudications and RoB/GRADE assessments — then derives the PRISMA flow and exports the evidence table. Nothing is silently resolved.*

Last verified on DeepSeek Harness `dsh-v0.3.0-rc.1` (2026-12-12).

[简体中文](README-zh.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E22.19.0%20%7C%7C%20%3E%3D24.9.0-brightgreen.svg)]()

</div>

---

## What it does

- **`sr_init`** — create/revise the protocol (PICO, include/exclude criteria, per-source identification counts, manual PRISMA boxes) and import records (deduplicated by DOI/PMID/arXiv/title). Every call is a new revision plus an audit event; the full revision is also appended to `review-history.jsonl`, so the criteria a decision was made under remain reconstructable.
- **`sr_import`** — import RIS / BibTeX / CSL-JSON / CSV exports (inline content or a `ctx.fs` path). Parsed records go through the same `sr_init` path, so dedupe, revision bump and audit behave identically. Entries without a title are skipped and counted; it never searches or fetches.
- **`sr_screen`** — record `include`/`exclude` at `title-abstract` or `full-text`. Two reviewers disagreeing = **conflict**; only an `adjudicator` can settle it, and only when a conflict exists. Exclusions require a reason. RoB 2 / ROBINS-I / GRADE assessments attach to the same ledger.
- **`sr_prisma`** — derive the PRISMA 2020 counts, verify the hash-chained audit log, list integrity issues, and write `prisma.json`, `prisma.md`, `evidence-table.md`, `ledger.json` under `<root>/exports`.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-sr-ledger/main/docs/assets/dsh-sr-ledger-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-sr-ledger/main/docs/assets/dsh-sr-ledger-flow-v5-light.svg" width="100%" alt="dsh-sr-ledger structure: sr_init writes the protocol revisions, sr_screen records dual screening with conflicts held open for an adjudicator, and sr_prisma derives the PRISMA 2020 counts and writes prisma.json, prisma.md, evidence-table.md and ledger.json">
</picture>

*Structure: protocol → screening → derivation; `counts` and `integrity` are the two outputs, a conflict stays open until an adjudicator acts, and every protocol revision is hash-chained. The token labels inside the diagram are the real tool names, field names and export files, so the same picture serves all five languages.*

The README hero is now a **real tool-result-card screenshot**, `docs/assets/dsh-sr-ledger-tool-card-2026-12-13.png`: `sr_import` was run for real on a BibTeX export constructed from the tool schema (3 usable records + 1 duplicate DOI + 1 title-less entry, which trigger the real dedup/skip counting) (locally executing `tool.execute()` + `tool.output.render()`; the input is the smallest legal input constructed from the tool schema (flagged `input_constructed: true`) and its construction is recorded in the neighbouring `capture.json`); its output was turned by `make-session.mjs` into a host-validated v4 session fixture, rendered by the DSH dsh-v0.3.0-rc.1 Web UI in an isolated `DSH_HOME`, and captured with Playwright (2026-12-13; capture pipeline: [`00-live/fleet-2026-12-13/assets/toolview-capture/README.md`](https://github.com/PerryLink/deepseek-community-hub/blob/main/00-live/fleet-2026-12-13/assets/toolview-capture/README.md)). The generated older hero, flow and demo images stay in `docs/assets/` for external links and remain illustrative mockups.

## What it does not do

- **No searching or retrieval.** Import records from paper-search / Zotero / PubMed exports.
- **No full-text reading.** Screening decisions are human judgements; the ledger records them.
- **No meta-analysis.** Effect sizes and pooling belong to `dsh-meta-analysis`.
- **No automatic conflict resolution.** A conflict stays open until an adjudicator acts.
- **No risk-of-bias automation.** It stores and summarises assessments; it does not infer them from a paper.

## PRISMA boxes

| Box | Source |
|---|---|
| Records identified | `identification` per source (manual; fallback = imported records, labelled in the report) |
| Duplicates removed | `manual.duplicatesRemoved` |
| Records screened | identified − duplicates |
| Excluded at title/abstract | derived from final decisions |
| Reports sought for retrieval | final TA includes |
| Reports not retrieved | `manual.recordsNotRetrieved` |
| Assessed for eligibility | sought − not retrieved |
| Excluded at full text (+ reasons) | derived; reasons required |
| Studies included | final full-text includes |
| Reports of included studies | `manual.reportsOfIncludedStudies` (default = included) |
| Studies included in previous version of review | `manual.previousStudiesIncluded` (optional; shown when > 0 with the previous + current total) |

## Integrity issues (never hidden)

`unknown_record`, `exclude_without_reason`, `adjudication_without_conflict`, `duplicate_decision`, `full_text_without_ta_include`, `open_conflicts`, `identification_counts_missing`, `no_records`, `included_without_assessment`, `assessment_of_excluded` — plus audit-chain failures from `sr_prisma.integrity`. Errors make the export honest; warnings are surfaced in the Markdown.

## Tools

### `sr_init`

`{ title?, pico?, criteria?, identification?, manual?, records? }` → `{ ok, review, imported: {added, skipped}, recordCount }`.

### `sr_import`

`{ content | path, format?, title?, identification?, manual? }`. `format` defaults to detection (`ris` / `bibtex` / `csl-json` / `csv`); `path` needs `ctx.fs`. Returns `{ ok, format, parsed, skipped, imported: { added, skipped }, recordCount, warnings, review }`. A file with no usable title fails as `EMPTY_IMPORT` instead of importing nothing silently.

### `sr_screen`

`{ recordId, reviewer, stage, decision, reason?, role?, assessment? }` → `{ ok, state, openConflicts, assessment? }`.

### `sr_prisma`

`{}` → `{ ok, counts, issues, robSummary, integrity, exports }`.

### Error codes

`INVALID_INPUT` · `NOT_INITIALIZED` · `RECORD_UNKNOWN` · `NO_CONFLICT` · `IO`

## Compatibility & install

| | |
|---|---|
| DeepSeek Harness | `dsh-v0.3.0-rc.1` (verified 2026-12-12); `engines.dsh`: `>=0.2.1-0 <0.4.0-0 \|\| >=0.2.2-0 <0.4.0-0 \|\| >=0.2.3-0 <0.4.0-0`; DSH peer package ranges are in `package.json`. |
| Node | `^22.19.0 \|\| >=24.9.0` (tested `24.22.1`), ESM only |
| Peers | `@perrylink/dsh-research-core ^0.1.0`, `@deepseek-ai/cordis ^4.0.5-alpha.1 || ~4.2.0-alpha.3`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery ^3.18.5-alpha.1 || ~3.20.0-alpha.3` |
| Runtime dependencies | **zero** |

```sh
dsh plugin --profile <name> add @perrylink/dsh-research-core dsh-sr-ledger
dsh --profile <name> --dump-config | grep dsh-sr-ledger
```

## Configuration

| Key | Default | Meaning |
|---|---|---|
| `enabled` | `true` | `false` mounts nothing |
| `root` | `.sr-ledger` | ledger root (`review.json`, `review-history.jsonl`, journals, `exports/`) |
| `maxImportChars` | `2000000` | maximum characters accepted by one `sr_import` call (inline content or path file) |

## Security boundaries

- Local only: no network calls, no telemetry.
- Append-only journals; every protocol revision is preserved in `review-history.jsonl` before `review.json` is updated.
- Audit events are hash-chained with the REP core helpers; `sr_prisma` verifies the chain.
- No PII handling beyond reviewer names the user supplies (use identifiers, not personal data).

## Evaluation

![dsh-sr-ledger evaluation: the real verbose run of the ledger spec — 12 cases covering protocol revisions, dual-screening conflicts, adjudication-only resolution, PRISMA derivation and audit-chain tamper detection](https://raw.githubusercontent.com/PerryLink/dsh-sr-ledger/main/docs/assets/dsh-sr-ledger-demo.gif)

*Illustrative mockup — frames rendered from the real command output; not a screenshot.*

*Animated: the real `pnpm exec vitest run test/ledger.spec.ts` output on 2026-11-21 — the ledger invariants spec, one of the four spec files in this repository. Pass markers and timings are omitted; the case names and the summary lines are verbatim.*

**27 tests**: protocol revision, full revision history and dedupe, invalid-record rejection, dual-screening conflict creation, adjudication-only resolution, exclusion-reason enforcement, adjudication-without-conflict rejection, unknown-record rejection, atomic rejection of an invalid assessment/role, RoB/GRADE recording, PRISMA count derivation, export bundle contents, audit-chain tamper detection, IO mapping, tool schemas and end-to-end execution, package contract.

No benchmark is claimed: the ledger is bookkeeping with explicit invariants, not a detector. The invariants are the tests.

## Known limitations (v0.1)

- One review per `root`; multiple reviews need multiple profile configs or roots.
- `identification` counts are manual; the plugin does not search.
- No PRISMA-for-individual-studies variant, no forest plots, no GRADE evidence-profile tables.
- Reviewer identity is whatever the caller supplies; there is no authentication.

## License

Apache-2.0. No third-party runtime code.

## Family & thanks

<details>
<summary>Expand all plugins</summary>

| Plugin | Status |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 FROZEN — see the repo README |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 RETIRED — see the repo README |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 FROZEN — see the repo README |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 FROZEN — see the repo README |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 FROZEN — see the repo README |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 FROZEN — see the repo README |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 FROZEN — see the repo README |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 FROZEN — see the repo README |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 FROZEN — see the repo README |
| **[dsh-drill-script-check](https://github.com/PerryLink/dsh-drill-script-check)** |  |
| **[dsh-eia-guide-check](https://github.com/PerryLink/dsh-eia-guide-check)** |  |
| **[dsh-emergency-plan](https://github.com/PerryLink/dsh-emergency-plan)** |  |
| **[dsh-essay-rubric-check](https://github.com/PerryLink/dsh-essay-rubric-check)** |  |
| **[dsh-evidence-check](https://github.com/PerryLink/dsh-evidence-check)** |  |
| **[dsh-export-ctl-check](https://github.com/PerryLink/dsh-export-ctl-check)** |  |
| **[dsh-fast](https://github.com/PerryLink/dsh-fast)** |  |
| **[dsh-fmea-table-check](https://github.com/PerryLink/dsh-fmea-table-check)** |  |
| **[dsh-forecast-penalty](https://github.com/PerryLink/dsh-forecast-penalty)** |  |
| **[dsh-fund-research](https://github.com/PerryLink/dsh-fund-research)** |  |
| **[dsh-github-bot](https://github.com/PerryLink/dsh-github-bot)** |  |
| **[dsh-gongwen-flow-check](https://github.com/PerryLink/dsh-gongwen-flow-check)** |  |
| **[dsh-gongwen-word-check](https://github.com/PerryLink/dsh-gongwen-word-check)** |  |
| **[dsh-guard-plan-qc](https://github.com/PerryLink/dsh-guard-plan-qc)** |  |
| **[dsh-hazchem-check](https://github.com/PerryLink/dsh-hazchem-check)** |  |
| **[dsh-hazplan-check](https://github.com/PerryLink/dsh-hazplan-check)** |  |
| **[dsh-hidden-risk-map](https://github.com/PerryLink/dsh-hidden-risk-map)** |  |
| **[dsh-hs-classify](https://github.com/PerryLink/dsh-hs-classify)** |  |
| **[dsh-icd-rule-check](https://github.com/PerryLink/dsh-icd-rule-check)** |  |
| **[dsh-industry-research](https://github.com/PerryLink/dsh-industry-research)** |  |
| **[dsh-lawcite-adapter](https://github.com/PerryLink/dsh-lawcite-adapter)** |  |
| **[dsh-laya](https://github.com/PerryLink/dsh-laya)** |  |
| **[dsh-lc-doc-check](https://github.com/PerryLink/dsh-lc-doc-check)** |  |
| **[dsh-learning-gap-check](https://github.com/PerryLink/dsh-learning-gap-check)** |  |
| **[dsh-library](https://github.com/PerryLink/dsh-library)** |  |
| **[dsh-local-ai](https://github.com/PerryLink/dsh-local-ai)** |  |
| **[dsh-lsp-actions](https://github.com/PerryLink/dsh-lsp-actions)** |  |
| **[dsh-mask](https://github.com/PerryLink/dsh-mask)** |  |
| **[dsh-mcp-panel](https://github.com/PerryLink/dsh-mcp-panel)** |  |
| **[dsh-medrec-qc](https://github.com/PerryLink/dsh-medrec-qc)** |  |
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 FROZEN — see the repo README |
| **[dsh-nsfc-form-check](https://github.com/PerryLink/dsh-nsfc-form-check)** |  |
| **[dsh-nurse-record-check](https://github.com/PerryLink/dsh-nurse-record-check)** |  |
| **[dsh-observe](https://github.com/PerryLink/dsh-observe)** |  |
| **[dsh-origin-rvc-check](https://github.com/PerryLink/dsh-origin-rvc-check)** |  |
| **[dsh-ota-review-check](https://github.com/PerryLink/dsh-ota-review-check)** |  |
| **[dsh-output-styles](https://github.com/PerryLink/dsh-output-styles)** |  |
| **[dsh-paper-doc-adapter](https://github.com/PerryLink/dsh-paper-doc-adapter)** |  |
| **[dsh-param-repair](https://github.com/PerryLink/dsh-param-repair)** |  |
| **[dsh-permission-rules](https://github.com/PerryLink/dsh-permission-rules)** |  |
| **[dsh-permit-report-check](https://github.com/PerryLink/dsh-permit-report-check)** |  |
| **[dsh-phocinae](https://github.com/PerryLink/dsh-phocinae)** |  |
| **[dsh-phone-inbox](https://github.com/PerryLink/dsh-phone-inbox)** |  |
| **[dsh-pipeline-check](https://github.com/PerryLink/dsh-pipeline-check)** |  |
| **[dsh-pleading-draft](https://github.com/PerryLink/dsh-pleading-draft)** |  |
| **[dsh-policy-brief-draft](https://github.com/PerryLink/dsh-policy-brief-draft)** |  |
| **[dsh-power-loss-split](https://github.com/PerryLink/dsh-power-loss-split)** |  |
| **[dsh-power-ticket-check](https://github.com/PerryLink/dsh-power-ticket-check)** |  |
| **[dsh-ppap-check](https://github.com/PerryLink/dsh-ppap-check)** |  |
| **[dsh-primer](https://github.com/PerryLink/dsh-primer)** |  |
| **[dsh-protest-deadline](https://github.com/PerryLink/dsh-protest-deadline)** |  |
| **[dsh-railway-window](https://github.com/PerryLink/dsh-railway-window)** |  |
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 FROZEN — see the repo README |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 FROZEN — see the repo README |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 RETIRED — see the repo README |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 RETIRED — see the repo README |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
