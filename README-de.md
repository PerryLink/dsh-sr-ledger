# dsh-sr-ledger

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Hash-verkettetes Systematic-Review-Ledger mit Dual-Screening, Konfliktschlichtung, RoB 2 / ROBINS-I / GRADE-Bewertungen und PRISMA-2020-Export.**

![dsh-sr-ledger tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-sr-ledger-tool-card-2026-12-13.png)

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` (angepasst an den Standard-PTC-Modus `0.4.1-alpha.1`) · Node `^24.22.3 || >=26.13.1` · Apache-2.0 · Keine Laufzeitabhängigkeiten
<!-- /automd:compat -->

### Zuerst ausprobieren

> Erstelle mit `sr_init` ein Systematic-Review-Protokoll mit PICO-Kriterien und importiere anschließend `./refs.ris` über `sr_import`.

## Überblick

`dsh-sr-ledger` führt ein lokales, manipulationssicheres Systematic-Review-Ledger auf Basis eines hash-verketteten Append-only-JSONL-Journals (`review-history.jsonl`). Forschende können PICO-Kriterien definieren, Datensätze aus RIS, BibTeX, CSL-JSON oder CSV importieren, doppeltes Screening auf Titel-/Abstract- und Volltextebene mit verpflichtender Schlichtung offener Konflikte durchführen, RoB 2 / ROBINS-I / GRADE-Bewertungen anhängen und geprüfte PRISMA-2020-Zahlen samt Evidenztabellen ableiten.

## Schnellstart

Plugin gemeinsam mit `dsh-research-core` installieren:

```bash
dsh plugin --profile <name> add dsh-research-core dsh-sr-ledger
```

Ledger-Verzeichnis in DeepSeek Harness konfigurieren:

```yaml
plugins:
  "dsh-sr-ledger":
    enabled: true
    root: ".sr-ledger"
    maxImportChars: 2000000
```

Starten Sie mit `sr_init` und `sr_import`, dokumentieren Sie das Dual-Screening mit `sr_screen` und exportieren Sie mit `sr_prisma` die geprüften PRISMA-2020-Ausgaben.

## Kernfunktionen

- **Strukturierte Protokoll-Initialisierung (`sr_init`)**: Speichert PICO-Parameter, Ein-/Ausschlusskriterien, Quellen und manuelle PRISMA-Felder im hash-verketteten `review-history.jsonl`.
- **Multi-Format-Literaturimport (`sr_import`)**: Liest RIS, BibTeX, CSL-JSON und CSV inline oder über `ctx.fs` mit deterministischer Deduplizierung.
- **Dual-Screening & Bewertung (`sr_screen`)**: Protokolliert `include`/`exclude`-Entscheidungen in `title-abstract` und `full-text`, hält Konflikte bis zur Klärung durch einen expliziten `adjudicator` offen und erfasst RoB 2, ROBINS-I und GRADE.
- **Geprüfter PRISMA-2020-Export (`sr_prisma`)**: Verifiziert die gesamte Hash-Kette, berechnet PRISMA-2020-Zahlen und erzeugt `prisma.json`, `prisma.md`, `evidence-table.md` und `ledger.json`.

## Funktionsweise

![dsh-sr-ledger hash-chained systematic review workflow](docs/assets/dsh-sr-ledger-flow-v5-light.svg)

Jede Änderung (`sr_init`, `sr_import`, `sr_screen`) hängt ein hash-verkettetes Ereignis an `.sr-ledger/review-history.jsonl` an, statt frühere Entscheidungen zu überschreiben. `sr_prisma` spielt die Kette vom Anfang nach, prüft Integrität und Konflikte und erstellt die PRISMA-2020-Artefakte.

## Befehle, Tools & UI

| Tool | Zweck | Zentrale Ausgabe |
|---|---|---|
| `sr_init` | Protokoll, PICO, Kriterien und manuelle PRISMA-Felder initialisieren | Hash-verketteter Genesis-Eintrag in `review-history.jsonl` |
| `sr_import` | RIS, BibTeX, CSL-JSON oder CSV importieren | Normalisierte Studieneinträge im Ledger |
| `sr_screen` | Dual-Screening, Schlichtung und RoB 2 / ROBINS-I / GRADE erfassen | Stufenentscheidungen, Konfliktstatus, Bewertungen |
| `sr_prisma` | Audit-Kette prüfen und PRISMA-2020-Ausgaben ableiten | `prisma.json`, `prisma.md`, `evidence-table.md`, `ledger.json` |

## Konfiguration

Konfigurierbare Optionen sind `enabled` (`true`), `root` (`.sr-ledger`) und `maxImportChars` (`2000000`). Siehe [docs/configuration.md](docs/configuration.md).

## Sicherheitsgrenzen, Berechtigungen & bekannte Einschränkungen

- **Rein lokale Speicherung**: Keine Netzwerkanfragen; alle Zustände und Exporte bleiben unter `.sr-ledger` im Workspace.
- **Manipulationssicheres Append-only-Journal**: Manuelle Änderungen an `review-history.jsonl` lassen die Hash-Prüfung in `sr_prisma` sofort fehlschlagen.
- **Importgrößenlimit**: Einzelimporte über `maxImportChars` (`2.000.000` Zeichen) werden abgelehnt.
- **Keine automatische Datenbanksuche**: Das Plugin protokolliert und prüft Screening-Entscheidungen, fragt aber keine Literaturdatenbanken direkt ab.

## Kompatibilität

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0` (angepasst an den Standard-PTC-Modus `0.4.1-alpha.1`)
- **Node.js**: `^24.22.3 || >=26.13.1`
- **Peer-Abhängigkeiten**: `dsh-research-core ^0.1.0`, `@deepseek-ai/cordis`, `@deepseek-ai/schemastery`, `@perrylink/dsh-core`
- **Laufzeitabhängigkeiten**: Keine

## Erweiterungen & fortgeschrittene Nutzung

- **Mit `dsh-source-cnki` und `dsh-zotero-bridge` kombinieren**: RIS/BibTeX-Exporte aus mehreren Datenbanken in einem gemeinsamen PRISMA-Ledger bündeln.
- **Mit `dsh-research-skills` kombinieren**: Den SOP-Skill `literature-review` für eine durchgängige Dokumentation nutzen.

## FAQ

**Wie geht `dsh-sr-ledger` mit abweichenden Screening-Urteilen um?**
Widersprüchliche `include`/`exclude`-Entscheidungen in derselben Stufe bleiben als offener Konflikt markiert, bis ein expliziter `adjudicator` entscheidet.

**Was passiert bei manueller Bearbeitung von `review-history.jsonl`?**
`sr_prisma` prüft die gesamte Hash-Kette und meldet Integritätsfehler sofort.

**Welche Formate liest `sr_import`?**
RIS, BibTeX, CSL-JSON und CSV — direkt eingefügt oder über `ctx.fs`.

## Ökosystem & Interoperabilität

`dsh-sr-ledger` integriert sich mit `dsh-research-core`, `dsh-source-cnki`, `dsh-zotero-bridge`, `dsh-research-skills` und `dsh-research-report`. Gesamtkatalog in [docs/family.md](docs/family.md).

## Entwicklung & Lizenz

```bash
pnpm install
pnpm test
pnpm run build
```

Lizenziert unter [Apache-2.0](LICENSE).
