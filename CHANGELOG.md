# Changelog

## [Unreleased]

## [0.2.10] - 2026-12-13

### Fixed

- Docs: removed a duplicated compatibility section and a reference to a non-existent `docs/compatibility.md` (five-language parity).

## [0.2.9] - 2026-12-13

### Changed

- Docs structure: added the canonical PerryLink family table where missing, made relative image URLs absolute (raw.githubusercontent.com), and added a compatibility section where absent. No code/API change.

## [0.2.8] - 2026-12-13

### Changed

- Image assets are now labelled as **Illustrative mockup** (frames rendered from real command output, not screenshots): README captions/alt text were corrected, and `capture.json`/`screenshots.json` record the illustrative flag. No code/API change.

## [0.2.7] - 2026-12-13

### Changed

- README language filenames switched from `README.<lang>.md` to `README-<lang>.md` so the npm package page selects `README.md` (npm takes the alphabetically last `README*` file). Five-language switch links, `package.json#files`, and packaging checks were updated accordingly. No code/API change.

## [0.2.6] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-rc.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.2.5] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-alpha.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-alpha.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.2.4] - 2026-12-05

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.4 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

## [0.2.3] - 2026-11-22

### Changed

- Marketplace display metadata: icon, localized title/description, author.

## [0.2.2] - 2026-11-22

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.1 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project
adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.2.0] - 2026-11-10

### Added

- `sr_import`: import RIS, BibTeX, CSL-JSON or CSV reference exports through the
  same `sr_init` path (dedupe, revision bump, hash-chained audit). Format is
  detected by default; `path` reads through `ctx.fs` when mounted. Titleless
  entries are skipped and counted; an all-skipped file fails as `EMPTY_IMPORT`.
## [0.1.2] - 2026-11-08

### Fixed

- hash-chained protocol history.

## [0.1.1] - 2026-11-08

### Changed

- Release-engineering refresh: CHANGELOG accuracy, package metadata and authors; no runtime changes.

## [0.1.0] - 2026-11-08

### Added

- `review-history.jsonl`: every full protocol revision is appended before
  `review.json` is updated, so the criteria behind a past decision remain
  reconstructable.

### Fixed

- Validate `sr_init` records/identification/manual counts and `sr_screen`
  reviewer/stage/decision/role/assessment before any write.
- Build and validate the assessment before appending the decision: an invalid
  assessment no longer leaves a half-recorded screening line behind.
- Map unexpected ledger read failures to the documented `IO` error code instead
  of letting the tool throw.
- Count `recordsWithoutDecision` from the imported record ids rather than
  subtracting state rows (which included unknown-record decisions).

### Changed

- Test count is now 16; README/CHANGELOG list the new failure branches.

First release: the systematic-review ledger.

### Added

- `sr_init`: protocol revisions (PICO, criteria, identification counts, manual
  PRISMA boxes) and record import with DOI/PMID/arXiv/title deduplication.
- `sr_screen`: dual screening at title/abstract and full text, conflict
  detection, adjudicator-only resolution, exclusion reasons enforced, and
  RoB 2 / ROBINS-I / GRADE assessment lines in the same ledger.
- `sr_prisma`: derived PRISMA 2020 counts, exclusion-reason table, RoB summary,
  integrity issues, audit-chain verification, and an export bundle
  (`prisma.json`, `prisma.md`, `evidence-table.md`, `ledger.json`).
- Append-only journals with hash-chained audit events (REP core helpers).
- 12 tests covering the invariants and the end-to-end flow.

### Notes

- The ledger records; it does not search, retrieve or analyse. Screening and
  RoB judgements are human decisions.
