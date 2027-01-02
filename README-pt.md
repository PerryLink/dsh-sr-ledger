<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-sr-ledger/main/docs/assets/dsh-sr-ledger-tool-card-2026-12-13.png" width="100%" alt="Cartão real do resultado de dsh-sr-ledger: a chamada sr_import expandida na interface web do DeepSeek Harness, com os argumentos de entrada e o resumo real de análise/deduplicação (parsed 4, added 3, duplicate 1, skipped 1 e o aviso de omissão); o mesmo turno registra ainda 5 decisões reais de sr_screen e as contagens PRISMA 2020 derivadas pelo sr_prisma do ledger append-only (1 incluído, 1 excluído em título/resumo, 1 excluído em texto completo, cadeia intacta / 7 eventos)">

<sub>Captura real (2026-12-13, DSH <code>dsh-v0.3.0-rc.1</code>): renderização da interface web do resultado de <code>sr_import</code> — a entrada é uma exportação BibTeX construída a partir do esquema da ferramenta (3 registos utilizáveis + 1 DOI duplicado + 1 entrada sem título, que acionam a contagem real de deduplicação/omissão) e a saída é resumo real de análise/deduplicação (parsed 4, added 3, duplicate 1, skipped 1 e o aviso de omissão); o mesmo turno registra ainda 5 decisões reais de sr_screen e as contagens PRISMA 2020 derivadas pelo sr_prisma do ledger append-only (1 incluído, 1 excluído em título/resumo, 1 excluído em texto completo, cadeia intacta / 7 eventos). A sessão é um fixture construído a partir da saída real da ferramenta e carregado pelo host, não um mockup.</sub>

# dsh-sr-ledger

Versão atual `0.2.18`.

**Um registro de revisão sistemática que sobrevive à revisão: somente-anexação, dupla triagem, PRISMA 2020, verificável por auditoria.**

*Registra o protocolo, cada decisão de triagem com revisor e etapa, as adjudicações de conflitos e as avaliações RoB/GRADE — e então deriva o fluxo PRISMA e exporta a tabela de evidências. Nada é resolvido em silêncio.*

Última verificação: DeepSeek Harness `dsh-v0.4.0-rc.1` (2026-12-24).

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E22.19.0%20%7C%7C%20%3E%3D24.9.0-brightgreen.svg)]()

</div>

---

<!-- automd:npm-downloads -->
> Downloads acumulados no npm: **4,372** (2026-11-08 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-sr-ledger); contagem bruta do npm incl. CI/espelhos/bots)
<!-- /automd:npm-downloads -->

## O que ele faz

- **`sr_init`** — cria/revê o protocolo (PICO, critérios de inclusão/exclusão, contagens de identificação por fonte, caixas PRISMA manuais) e importa registros (deduplicados por DOI/PMID/arXiv/título). Cada chamada é uma nova revisão mais um evento de auditoria; a revisão completa também é anexada a `review-history.jsonl`, de modo que os critérios sob os quais uma decisão foi tomada continuam reconstruíveis.
- **`sr_import`** — importa exportações RIS / BibTeX / CSL-JSON / CSV (conteúdo inline ou um caminho de `ctx.fs`). Os registros analisados passam pelo mesmo caminho de `sr_init`, então deduplicação, aumento de revisão e auditoria se comportam de forma idêntica. Entradas sem título são ignoradas e contadas; ele nunca busca nem baixa nada.
- **`sr_screen`** — registra `include`/`exclude` em `title-abstract` ou `full-text`. Dois revisores discordando = **conflito**; apenas um `adjudicator` pode resolvê-lo, e apenas quando existe um conflito. Exclusões exigem um motivo. Avaliações RoB 2 / ROBINS-I / GRADE ficam anexadas ao mesmo registro.
- **`sr_prisma`** — deriva as contagens PRISMA 2020, verifica o log de auditoria encadeado por hash, lista os problemas de integridade e escreve `prisma.json`, `prisma.md`, `evidence-table.md` e `ledger.json` em `<root>/exports`.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-sr-ledger/main/docs/assets/dsh-sr-ledger-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-sr-ledger/main/docs/assets/dsh-sr-ledger-flow-v5-light.svg" width="100%" alt="dsh-sr-ledger estrutura: sr_init escreve as revisões do protocolo, sr_screen registra a dupla triagem e mantém os conflitos abertos para um adjudicador, e sr_prisma deriva as contagens PRISMA 2020 e escreve prisma.json, prisma.md, evidence-table.md e ledger.json">
</picture>

*Estrutura: protocolo → triagem → derivação; `counts` e `integrity` são as duas saídas, um conflito permanece aberto até que um adjudicador atue, e cada revisão do protocolo é encadeada por hash. Os rótulos do diagrama são os nomes reais de ferramentas, campos e arquivos de exportação, então a mesma imagem serve aos cinco idiomas.*

O hero do README é agora uma **captura real do cartão de resultado da ferramenta**, `docs/assets/dsh-sr-ledger-tool-card-2026-12-13.png`: `sr_import` foi executada de verdade sobre uma exportação BibTeX construída a partir do esquema da ferramenta (3 registos utilizáveis + 1 DOI duplicado + 1 entrada sem título, que acionam a contagem real de deduplicação/omissão) (execução local de `tool.execute()` + `tool.output.render()`; as entradas e respostas dos fornecedores vêm de fixtures do repositório ou recursos incluídos, e a construção da entrada está registada no `capture.json` ao lado); a sua saída foi transformada por `make-session.mjs` numa sessão fixture v4 validada pelo host, renderizada pela interface web do DSH dsh-v0.3.0-rc.1 num `DSH_HOME` isolado e capturada com Playwright (2026-12-13; pipeline de captura: [`00-live/fleet-2026-12-13/assets/toolview-capture/README.md`](https://github.com/PerryLink/deepseek-community-hub/blob/main/00-live/fleet-2026-12-13/assets/toolview-capture/README.md)). Os banners hero antigos gerados, o diagrama de fluxo e as imagens de demonstração permanecem em `docs/assets/` para ligações externas e continuam a ser mockups ilustrativos.

## O que ele não faz

- **Sem busca ou recuperação.** Importe registros de exportações do paper-search / Zotero / PubMed.
- **Sem leitura de texto completo.** As decisões de triagem são julgamentos humanos; o registro apenas as guarda.
- **Sem meta-análise.** Tamanhos de efeito e agrupamento pertencem ao `dsh-meta-analysis`.
- **Sem resolução automática de conflitos.** Um conflito permanece aberto até que um adjudicador atue.
- **Sem automação de risco de viés.** Ele armazena e resume avaliações; não as infere de um artigo.

## Caixas PRISMA

| Caixa | Origem |
|---|---|
| Registros identificados | `identification` por fonte (manual; alternativa = registros importados, rotulada no relatório) |
| Duplicatas removidas | `manual.duplicatesRemoved` |
| Registros triados | identificados − duplicatas |
| Excluídos em título/resumo | derivado das decisões finais |
| Relatórios buscados para recuperação | inclusões finais em título/resumo |
| Relatórios não recuperados | `manual.recordsNotRetrieved` |
| Avaliados para elegibilidade | buscados − não recuperados |
| Excluídos em texto completo (+ motivos) | derivado; motivos obrigatórios |
| Estudos incluídos | inclusões finais em texto completo |
| Relatórios de estudos incluídos | `manual.reportsOfIncludedStudies` (padrão = incluídos) |
| Estudos incluídos na versão anterior da revisão | `manual.previousStudiesIncluded` (opcional; exibido se > 0 com o total anterior + atual) |

## Problemas de integridade (nunca ocultos)

`unknown_record`, `exclude_without_reason`, `adjudication_without_conflict`, `duplicate_decision`, `full_text_without_ta_include`, `open_conflicts`, `identification_counts_missing`, `no_records`, `included_without_assessment`, `assessment_of_excluded` — mais falhas da cadeia de auditoria vindas de `sr_prisma.integrity`. Erros tornam a exportação honesta; avisos aparecem no Markdown.

## Ferramentas

### `sr_init`

`{ title?, pico?, criteria?, identification?, manual?, records? }` → `{ ok, review, imported: {added, skipped}, recordCount }`.

### `sr_import`

`{ content | path, format?, title?, identification?, manual? }`. `format` é detectado por padrão (`ris` / `bibtex` / `csl-json` / `csv`); `path` precisa de `ctx.fs`. Retorna `{ ok, format, parsed, skipped, imported: { added, skipped }, recordCount, warnings, review }`. Um arquivo sem nenhum título utilizável falha como `EMPTY_IMPORT` em vez de importar nada em silêncio.

### `sr_screen`

`{ recordId, reviewer, stage, decision, reason?, role?, assessment? }` → `{ ok, state, openConflicts, assessment? }`.

### `sr_prisma`

`{}` → `{ ok, counts, issues, robSummary, integrity, exports }`.

### Códigos de erro

`INVALID_INPUT` · `NOT_INITIALIZED` · `RECORD_UNKNOWN` · `NO_CONFLICT` · `IO`

## Compatibilidade e instalação

| | |
|---|---|
| DeepSeek Harness | `dsh-v0.4.0-rc.1` (verificado em 2026-12-18); `engines.dsh`: `>=0.4.0-rc.1 <0.4.0-0 \|\| >=0.4.0-rc.1 <0.4.0-0 \|\| >=0.4.0-rc.1 <0.4.0-0`; as faixas de peers DSH estão em `package.json`. |
| Node | `^22.19.0 \|\| >=24.9.0` (testado em `24.22.1`), somente ESM |
| Peers | `dsh-research-core ^0.1.0`, `@deepseek-ai/cordis ^4.0.5-alpha.1 || ~4.2.0-alpha.3`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery ^3.18.5-alpha.1 || ~3.20.0-alpha.3` |
| Dependências de execução | **zero** |

```sh
dsh plugin --profile <name> add dsh-research-core dsh-sr-ledger
dsh --profile <name> --dump-config | grep dsh-sr-ledger
# Windows PowerShell
dsh --profile <name> --dump-config | Select-String dsh-sr-ledger
```

## Configuração

| Chave | Padrão | Significado |
|---|---|---|
| `enabled` | `true` | `false` não monta nada |
| `root` | `.sr-ledger` | raiz do registro (`review.json`, `review-history.jsonl`, journals, `exports/`) |
| `maxImportChars` | `2000000` | máximo de caracteres aceitos por uma chamada `sr_import` (conteúdo inline ou arquivo por caminho) |

## Limites de segurança

- Somente local: sem chamadas de rede, sem telemetria.
- Journals somente-anexação; cada revisão do protocolo é preservada em `review-history.jsonl` antes de `review.json` ser atualizado.
- Os eventos de auditoria são encadeados por hash com os auxiliares do core REP; o `sr_prisma` verifica a cadeia.
- Nenhum tratamento de dados pessoais além dos nomes de revisor fornecidos pelo usuário (use identificadores, não dados pessoais).

## Avaliação

![dsh-sr-ledger avaliação: a execução verbose real do spec do registro — 12 casos cobrindo revisões do protocolo, conflitos de dupla triagem, resolução apenas por adjudicação, derivação PRISMA e detecção de adulteração da cadeia de auditoria](https://raw.githubusercontent.com/PerryLink/dsh-sr-ledger/main/docs/assets/dsh-sr-ledger-demo.gif)

*Mockup ilustrativo: quadros renderizados a partir da saída real do comando; não é uma captura de tela.*

*Animado: a saída real de `pnpm exec vitest run test/ledger.spec.ts` em 2026-11-21 — o spec de invariantes do registro, um dos quatro arquivos de spec deste repositório. Marcadores de aprovação e tempos foram omitidos; os nomes dos casos e as linhas de resumo são literais.*

**27 testes**: revisão do protocolo, histórico completo de revisões e deduplicação, rejeição de registros inválidos, criação de conflito de dupla triagem, resolução apenas por adjudicação, exigência de motivo de exclusão, rejeição de adjudicação sem conflito, rejeição de registros desconhecidos, rejeição atômica de avaliação/papel inválidos, registro RoB/GRADE, derivação de contagens PRISMA, conteúdo do pacote de exportação, detecção de adulteração da cadeia de auditoria, mapeamento de IO, esquemas de ferramentas e execução de ponta a ponta, contrato do pacote.

Nenhum benchmark é alegado: o registro é contabilidade com invariantes explícitos, não um detector. Os invariantes são os testes.

## Limitações conhecidas (v0.1)

- Uma revisão por `root`; várias revisões exigem várias configurações de profile ou várias raízes.
- As contagens de `identification` são manuais; o plugin não busca.
- Sem variante PRISMA-for-individual-studies, sem gráficos de floresta, sem tabelas GRADE de perfil de evidência.
- A identidade do revisor é o que o chamador fornecer; não há autenticação.

## Licença

Apache-2.0. Nenhum código de terceiros em tempo de execução.

## Família e agradecimentos

<details>
<summary>Expandir todos os plugins</summary>

| Plugin | Estado |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 CONGELADO — ver o README do repo |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 CONGELADO — ver o README do repositório |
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
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 CONGELADO — ver o README do repo |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 CONGELADO — ver o README do repo |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
