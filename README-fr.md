# dsh-sr-ledger

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Registre de revue systématique chaîné par hachage avec double sélection, arbitrage des conflits, évaluations RoB 2 / ROBINS-I / GRADE et export PRISMA 2020.**

![dsh-sr-ledger tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-sr-ledger-tool-card-2026-12-13.png)

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` (adapté au mode PTC par défaut `0.4.1-alpha.1`) · Node `^24.22.3 || >=26.13.1` · Apache-2.0 · Zéro dépendance d'exécution
<!-- /automd:compat -->

### Essayez d'abord ceci

> Utilisez `sr_init` pour créer un protocole de revue systématique avec critères PICO, puis importez `./refs.ris` via `sr_import`.

## Aperçu

`dsh-sr-ledger` maintient un registre local inviolable de revue systématique adossé à un journal JSONL en ajout seul chaîné par hachage (`review-history.jsonl`). Les chercheurs peuvent définir les critères PICO, importer des notices RIS, BibTeX, CSL-JSON ou CSV, mener une double sélection (titre/résumé puis texte intégral) avec arbitrage obligatoire des désaccords, consigner les évaluations RoB 2 / ROBINS-I / GRADE et dériver des comptages PRISMA 2020 audités.

## Démarrage rapide

Installez le plugin avec `dsh-research-core` :

```bash
dsh plugin --profile <name> add dsh-research-core dsh-sr-ledger
```

Configurez le répertoire du registre dans DeepSeek Harness :

```yaml
plugins:
  "dsh-sr-ledger":
    enabled: true
    root: ".sr-ledger"
    maxImportChars: 2000000
```

Lancez `sr_init` et `sr_import`, poursuivez avec `sr_screen` pour la double sélection et terminez avec `sr_prisma` pour exporter les livrables PRISMA 2020 vérifiés.

## Capacités principales

- **Initialisation du protocole (`sr_init`)** : enregistre critères PICO, inclusion/exclusion, sources d'identification et compteurs PRISMA manuels dans `review-history.jsonl`.
- **Import bibliographique multi-format (`sr_import`)** : ingère RIS, BibTeX, CSL-JSON et CSV (en ligne ou via `ctx.fs`) avec déduplication déterministe.
- **Double sélection et évaluation (`sr_screen`)** : journalise les décisions `include`/`exclude` aux étapes `title-abstract` et `full-text`, maintient les conflits ouverts jusqu'à l'intervention d'un `adjudicator` explicite et consigne RoB 2, ROBINS-I et GRADE.
- **Export PRISMA 2020 audité (`sr_prisma`)** : vérifie l'intégralité de la chaîne de hachage avant de générer `prisma.json`, `prisma.md`, `evidence-table.md` et `ledger.json`.

## Fonctionnement

![dsh-sr-ledger hash-chained systematic review workflow](docs/assets/dsh-sr-ledger-flow-v5-light.svg)

Chaque opération (`sr_init`, `sr_import`, `sr_screen`) ajoute un événement chaîné dans `.sr-ledger/review-history.jsonl` sans jamais écraser l'historique. `sr_prisma` rejoue et vérifie la chaîne complète, contrôle les conflits et calcule les comptages PRISMA 2020 exacts.

## Commandes, outils et interface

| Outil | Objectif | Sortie clé |
|---|---|---|
| `sr_init` | Initialiser protocole, PICO, critères et cases PRISMA manuelles | Enregistrement initial chaîné dans `review-history.jsonl` |
| `sr_import` | Importer RIS, BibTeX, CSL-JSON ou CSV | Études normalisées ajoutées au registre |
| `sr_screen` | Enregistrer double sélection, arbitrage et RoB 2 / ROBINS-I / GRADE | Décisions d'étape, état des conflits, évaluations |
| `sr_prisma` | Vérifier la chaîne d'audit et dériver PRISMA 2020 | `prisma.json`, `prisma.md`, `evidence-table.md`, `ledger.json` |

## Configuration

Les options configurables sont `enabled` (`true`), `root` (`.sr-ledger`) et `maxImportChars` (`2000000`). Voir [docs/configuration.md](docs/configuration.md).

## Limites de sécurité, permissions et limitations connues

- **Stockage strictement local** : aucune requête réseau ; tout reste dans `.sr-ledger` au sein de l'espace de travail.
- **Journal inviolable en ajout seul** : toute modification manuelle de `review-history.jsonl` rompt la vérification de hachage lors de `sr_prisma`.
- **Plafond de taille d'import** : les imports uniques dépassant `maxImportChars` (`2 000 000` caractères) sont rejetés.
- **Pas de recherche automatique en base** : le plugin audite le processus de sélection sans interroger directement les bases bibliographiques.

## Compatibilité

- **DeepSeek Harness** : `>=0.4.0-rc.1 <0.5.0-0` (adapté au mode PTC par défaut `0.4.1-alpha.1`)
- **Node.js** : `^24.22.3 || >=26.13.1`
- **Dépendances peer** : `dsh-research-core ^0.1.0`, `@deepseek-ai/cordis`, `@deepseek-ai/schemastery`, `@perrylink/dsh-core`
- **Dépendances d'exécution** : aucune (zéro dépendance)

## Extensions et utilisation avancée

- **Associer à `dsh-source-cnki` et `dsh-zotero-bridge`** : fusionnez des exports RIS/BibTeX multi-sources dans un seul registre PRISMA audité.
- **Associer à `dsh-research-skills`** : utilisez la compétence SOP `literature-review` pour structurer toute la documentation.

## FAQ

**Comment sont gérés les désaccords entre deux évaluateurs ?**
Un conflit `include`/`exclude` à la même étape reste ouvert jusqu'à une décision portant explicitement un `adjudicator`.

**Que se passe-t-il si quelqu'un modifie `review-history.jsonl` à la main ?**
`sr_prisma` vérifie la chaîne de hachage et signale immédiatement la rupture d'intégrité.

**Quels formats bibliographiques `sr_import` lit-il ?**
RIS, BibTeX, CSL-JSON et CSV, collés directement ou lus via `ctx.fs`.

## Écosystème et interopérabilité

`dsh-sr-ledger` s'intègre avec `dsh-research-core`, `dsh-source-cnki`, `dsh-zotero-bridge`, `dsh-research-skills` et `dsh-research-report`. Voir [docs/family.md](docs/family.md).

## Développement et licence

```bash
pnpm install
pnpm test
pnpm run build
```

Distribué sous licence [Apache-2.0](LICENSE).
