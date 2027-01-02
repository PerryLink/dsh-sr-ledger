<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-sr-ledger/main/docs/assets/dsh-sr-ledger-tool-card-2026-12-13.png" width="100%" alt="Tarjeta real del resultado de dsh-sr-ledger: la llamada sr_import expandida en la interfaz web de DeepSeek Harness, con sus argumentos de entrada y el resumen real de análisis/deduplicación (parsed 4, added 3, duplicate 1, skipped 1 más el aviso de omisión); el mismo turno registra además 5 decisiones reales de sr_screen y los recuentos PRISMA 2020 derivados por sr_prisma del libro append-only (1 incluido, 1 excluido en título/resumen, 1 excluido a texto completo, cadena intacta / 7 eventos)">

<sub>Captura real (2026-12-13, DSH <code>dsh-v0.3.0-rc.1</code>): representación de la interfaz web del resultado de <code>sr_import</code> — la entrada es una exportación BibTeX construida desde el esquema de la herramienta (3 registros utilizables + 1 DOI duplicado + 1 entrada sin título, que activan el recuento real de deduplicación/omisión) y la salida es resumen real de análisis/deduplicación (parsed 4, added 3, duplicate 1, skipped 1 más el aviso de omisión); el mismo turno registra además 5 decisiones reales de sr_screen y los recuentos PRISMA 2020 derivados por sr_prisma del libro append-only (1 incluido, 1 excluido en título/resumen, 1 excluido a texto completo, cadena intacta / 7 eventos). La sesión es un fixture construido a partir de la salida real de la herramienta y cargado por el host, no un mockup.</sub>

# dsh-sr-ledger

Versión actual `0.2.18`.

**Un registro de revisión sistemática que sobrevive a la revisión: solo-anexar, doble cribado, PRISMA 2020, verificable por auditoría.**

*Registra el protocolo, cada decisión de cribado con revisor y etapa, las adjudicaciones de conflictos y las evaluaciones RoB/GRADE — y después deriva el flujo PRISMA y exporta la tabla de evidencia. Nada se resuelve en silencio.*

Última verificación: DeepSeek Harness `dsh-v0.4.0-rc.1` (2026-12-24).

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E22.19.0%20%7C%7C%20%3E%3D24.9.0-brightgreen.svg)]()

</div>

---

<!-- automd:npm-downloads -->
> Descargas acumuladas en npm: **4,372** (2026-11-08 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-sr-ledger); conteo bruto de npm incl. CI/espejos/bots)
<!-- /automd:npm-downloads -->

## Qué hace

- **`sr_init`** — crea o revisa el protocolo (PICO, criterios de inclusión/exclusión, recuentos de identificación por fuente, cajas PRISMA manuales) e importa registros (deduplicados por DOI/PMID/arXiv/título). Cada llamada es una nueva revisión más un evento de auditoría; la revisión completa también se anexa a `review-history.jsonl`, de modo que los criterios bajo los que se tomó una decisión siguen siendo reconstruibles.
- **`sr_import`** — importa exportaciones RIS / BibTeX / CSL-JSON / CSV (contenido en línea o una ruta de `ctx.fs`). Los registros analizados pasan por el mismo camino de `sr_init`, así que la deduplicación, el aumento de revisión y la auditoría se comportan igual. Las entradas sin título se omiten y se cuentan; nunca busca ni descarga.
- **`sr_screen`** — registra `include`/`exclude` en `title-abstract` o `full-text`. Que dos revisores no coincidan es un **conflicto**; solo un `adjudicator` puede resolverlo, y solo cuando existe un conflicto. Las exclusiones exigen un motivo. Las evaluaciones RoB 2 / ROBINS-I / GRADE se adjuntan al mismo registro.
- **`sr_prisma`** — deriva los recuentos PRISMA 2020, verifica el registro de auditoría encadenado por hash, enumera los problemas de integridad y escribe `prisma.json`, `prisma.md`, `evidence-table.md` y `ledger.json` bajo `<root>/exports`.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-sr-ledger/main/docs/assets/dsh-sr-ledger-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-sr-ledger/main/docs/assets/dsh-sr-ledger-flow-v5-light.svg" width="100%" alt="dsh-sr-ledger estructura: sr_init escribe las revisiones del protocolo, sr_screen registra el doble cribado y mantiene los conflictos abiertos para un adjudicador, y sr_prisma deriva los recuentos PRISMA 2020 y escribe prisma.json, prisma.md, evidence-table.md y ledger.json">
</picture>

*Estructura: protocolo → cribado → derivación; `counts` e `integrity` son las dos salidas, un conflicto sigue abierto hasta que actúa un adjudicador, y cada revisión del protocolo va encadenada por hash. Las etiquetas del diagrama son los nombres reales de herramientas, campos y archivos de exportación, así que la misma imagen sirve para los cinco idiomas.*

El hero del README es ahora una **captura real de la tarjeta de resultado de la herramienta**, `docs/assets/dsh-sr-ledger-tool-card-2026-12-13.png`: `sr_import` se ejecutó de verdad sobre una exportación BibTeX construida desde el esquema de la herramienta (3 registros utilizables + 1 DOI duplicado + 1 entrada sin título, que activan el recuento real de deduplicación/omisión) (ejecución local de `tool.execute()` + `tool.output.render()`; las entradas y respuestas de los proveedores vienen de fixtures del repositorio o recursos incluidos, y la construcción de la entrada está registrada en el `capture.json` contiguo); su salida se convirtió con `make-session.mjs` en una sesión fixture v4 validada por el host, la renderizó la interfaz web de DSH dsh-v0.3.0-rc.1 en un `DSH_HOME` aislado y se capturó con Playwright (2026-12-13; tubería de captura: [`00-live/fleet-2026-12-13/assets/toolview-capture/README.md`](https://github.com/PerryLink/deepseek-community-hub/blob/main/00-live/fleet-2026-12-13/assets/toolview-capture/README.md)). Los banners hero antiguos generados, el diagrama de flujo y las imágenes de demostración permanecen en `docs/assets/` para enlaces externos y siguen siendo mockups ilustrativos.

## Qué no hace

- **Sin búsqueda ni recuperación.** Importa registros desde exportaciones de paper-search / Zotero / PubMed.
- **Sin lectura de texto completo.** Las decisiones de cribado son juicios humanos; el registro las conserva.
- **Sin meta-análisis.** Los tamaños de efecto y la agrupación pertenecen a `dsh-meta-analysis`.
- **Sin resolución automática de conflictos.** Un conflicto sigue abierto hasta que actúa un adjudicador.
- **Sin automatización del riesgo de sesgo.** Almacena y resume evaluaciones; no las infiere de un artículo.

## Cajas PRISMA

| Caja | Origen |
|---|---|
| Registros identificados | `identification` por fuente (manual; alternativa = registros importados, etiquetada en el informe) |
| Duplicados eliminados | `manual.duplicatesRemoved` |
| Registros cribados | identificados − duplicados |
| Excluidos en título/resumen | derivado de las decisiones finales |
| Informes buscados para recuperación | inclusión final en título/resumen |
| Informes no recuperados | `manual.recordsNotRetrieved` |
| Evaluados para elegibilidad | buscados − no recuperados |
| Excluidos a texto completo (+ motivos) | derivado; los motivos son obligatorios |
| Estudios incluidos | inclusión final a texto completo |
| Informes de estudios incluidos | `manual.reportsOfIncludedStudies` (por defecto = incluidos) |
| Estudios incluidos en la versión anterior de la revisión | `manual.previousStudiesIncluded` (opcional; se muestra si > 0 con el total anterior + actual) |

## Problemas de integridad (nunca ocultos)

`unknown_record`, `exclude_without_reason`, `adjudication_without_conflict`, `duplicate_decision`, `full_text_without_ta_include`, `open_conflicts`, `identification_counts_missing`, `no_records`, `included_without_assessment`, `assessment_of_excluded` — más los fallos de la cadena de auditoría de `sr_prisma.integrity`. Los errores hacen honesta la exportación; las advertencias se muestran en el Markdown.

## Herramientas

### `sr_init`

`{ title?, pico?, criteria?, identification?, manual?, records? }` → `{ ok, review, imported: {added, skipped}, recordCount }`.

### `sr_import`

`{ content | path, format?, title?, identification?, manual? }`. `format` se detecta por defecto (`ris` / `bibtex` / `csl-json` / `csv`); `path` necesita `ctx.fs`. Devuelve `{ ok, format, parsed, skipped, imported: { added, skipped }, recordCount, warnings, review }`. Un archivo sin ningún título utilizable falla como `EMPTY_IMPORT` en lugar de importar nada en silencio.

### `sr_screen`

`{ recordId, reviewer, stage, decision, reason?, role?, assessment? }` → `{ ok, state, openConflicts, assessment? }`.

### `sr_prisma`

`{}` → `{ ok, counts, issues, robSummary, integrity, exports }`.

### Códigos de error

`INVALID_INPUT` · `NOT_INITIALIZED` · `RECORD_UNKNOWN` · `NO_CONFLICT` · `IO`

## Compatibilidad e instalación

| | |
|---|---|
| DeepSeek Harness | `dsh-v0.4.0-rc.1` (verificado 2026-12-18); `engines.dsh`: `>=0.4.0-rc.1 <0.4.0-0 \|\| >=0.4.0-rc.1 <0.4.0-0 \|\| >=0.4.0-rc.1 <0.4.0-0`; los rangos de peers DSH están en `package.json`. |
| Node | `^22.19.0 \|\| >=24.9.0` (probado en `24.22.1`), solo ESM |
| Peers | `dsh-research-core ^0.1.0`, `@deepseek-ai/cordis ^4.0.5-alpha.1 || ~4.2.0-alpha.3`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery ^3.18.5-alpha.1 || ~3.20.0-alpha.3` |
| Dependencias de ejecución | **cero** |

```sh
dsh plugin --profile <name> add dsh-research-core dsh-sr-ledger
dsh --profile <name> --dump-config | grep dsh-sr-ledger
# Windows PowerShell
dsh --profile <name> --dump-config | Select-String dsh-sr-ledger
```

## Configuración

| Clave | Valor por defecto | Significado |
|---|---|---|
| `enabled` | `true` | `false` no monta nada |
| `root` | `.sr-ledger` | raíz del registro (`review.json`, `review-history.jsonl`, journals, `exports/`) |
| `maxImportChars` | `2000000` | máximo de caracteres aceptados por una llamada `sr_import` (contenido en línea o archivo por ruta) |

## Límites de seguridad

- Solo local: sin llamadas de red, sin telemetría.
- Journals de solo-anexar; cada revisión del protocolo se conserva en `review-history.jsonl` antes de actualizar `review.json`.
- Los eventos de auditoría van encadenados por hash con los ayudantes del core REP; `sr_prisma` verifica la cadena.
- Sin tratamiento de datos personales más allá de los nombres de revisor que aporte el usuario (usa identificadores, no datos personales).

## Evaluación

![dsh-sr-ledger evaluación: la ejecución verbose real del spec del registro — 12 casos que cubren revisiones del protocolo, conflictos de doble cribado, resolución solo por adjudicación, derivación PRISMA y detección de manipulación de la cadena de auditoría](https://raw.githubusercontent.com/PerryLink/dsh-sr-ledger/main/docs/assets/dsh-sr-ledger-demo.gif)

*Mockup ilustrativo: fotogramas renderizados a partir de la salida real del comando; no es una captura de pantalla.*

*Animado: la salida real de `pnpm exec vitest run test/ledger.spec.ts` el 2026-11-21 — el spec de invariantes del registro, uno de los cuatro archivos de spec de este repositorio. Los marcadores de aprobado y los tiempos se omiten; los nombres de caso y las líneas de resumen son literales.*

**27 pruebas**: revisión del protocolo, historial completo de revisiones y deduplicación, rechazo de registros inválidos, creación de conflictos de doble cribado, resolución solo por adjudicación, exigencia de motivo de exclusión, rechazo de adjudicación sin conflicto, rechazo de registros desconocidos, rechazo atómico de una evaluación/rol inválidos, registro RoB/GRADE, derivación de recuentos PRISMA, contenido del paquete de exportación, detección de manipulación de la cadena de auditoría, mapeo de IO, esquemas de herramientas y ejecución de extremo a extremo, contrato del paquete.

No se declara ningún benchmark: el registro es contabilidad con invariantes explícitos, no un detector. Los invariantes son las pruebas.

## Limitaciones conocidas (v0.1)

- Una revisión por `root`; varias revisiones necesitan varias configuraciones de profile o varias raíces.
- Los recuentos de `identification` son manuales; el plugin no busca.
- Sin variante PRISMA-for-individual-studies, sin gráficos forest, sin tablas GRADE de perfil de evidencia.
- La identidad del revisor es la que aporte quien llama; no hay autenticación.

## Licencia

Apache-2.0. Sin código de terceros en tiempo de ejecución.

## Familia y agradecimientos

<details>
<summary>Desplegar todos los plugins</summary>

| Plugin | Estado |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 CONGELADO — ver el README del repo |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 CONGELADO — ver el README del repositorio |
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
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 CONGELADO — ver el README del repo |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 CONGELADO — ver el README del repo |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
