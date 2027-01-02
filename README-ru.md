# dsh-sr-ledger

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Реестр систематического обзора с цепочкой хешей: двойной скрининг, разрешение разногласий, оценки RoB 2 / ROBINS-I / GRADE и экспорт PRISMA 2020.**

![dsh-sr-ledger tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-sr-ledger-tool-card-2026-12-13.png)

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` (адаптировано для режима PTC по умолчанию `0.4.1-alpha.1`) · Node `^24.22.3 || >=26.13.1` · Apache-2.0 · Без зависимостей времени выполнения
<!-- /automd:compat -->

### Попробуйте сначала

> Создайте протокол систематического обзора с критериями PICO через `sr_init`, затем импортируйте `./refs.ris` с помощью `sr_import`.

## Обзор

`dsh-sr-ledger` ведёт локальный защищённый от незаметных правок реестр систематического обзора на базе дописываемого JSONL-журнала с цепочкой хешей (`review-history.jsonl`). Исследователи задают критерии PICO, импортируют записи из RIS, BibTeX, CSL-JSON или CSV, проводят двойной скрининг на этапах заголовков/аннотаций и полных текстов с обязательным арбитражем конфликтов, фиксируют оценки RoB 2 / ROBINS-I / GRADE и формируют проверяемые показатели PRISMA 2020.

## Быстрый старт

Установите плагин вместе с `dsh-research-core`:

```bash
dsh plugin --profile <name> add dsh-research-core dsh-sr-ledger
```

Настройте каталог реестра в DeepSeek Harness:

```yaml
plugins:
  "dsh-sr-ledger":
    enabled: true
    root: ".sr-ledger"
    maxImportChars: 2000000
```

Выполните `sr_init` и `sr_import`, продолжите двойной скрининг через `sr_screen` и экспортируйте проверенные результаты PRISMA 2020 с помощью `sr_prisma`.

## Основные возможности

- **Инициализация протокола (`sr_init`)**: записывает параметры PICO, критерии включения/исключения, источники и ручные поля PRISMA в `review-history.jsonl`.
- **Мультиформатный импорт (`sr_import`)**: загружает RIS, BibTeX, CSL-JSON и CSV (напрямую или через `ctx.fs`) с детерминированной дедупликацией.
- **Двойной скрининг и оценка (`sr_screen`)**: фиксирует решения `include`/`exclude` на этапах `title-abstract` и `full-text`, сохраняет открытые конфликты до решения явного `adjudicator` и записывает RoB 2, ROBINS-I и GRADE.
- **Аудируемый экспорт PRISMA 2020 (`sr_prisma`)**: проверяет всю цепочку хешей и создаёт `prisma.json`, `prisma.md`, `evidence-table.md` и `ledger.json`.

## Как это работает

![dsh-sr-ledger hash-chained systematic review workflow](docs/assets/dsh-sr-ledger-flow-v5-light.svg)

Любое изменение (`sr_init`, `sr_import`, `sr_screen`) добавляет связанную хешем запись в `.sr-ledger/review-history.jsonl`, не перезаписывая историю. `sr_prisma` проверяет целостность всей цепочки, статус конфликтов и вычисляет точные значения PRISMA 2020.

## Команды, инструменты и интерфейс

| Инструмент | Назначение | Основной вывод |
|---|---|---|
| `sr_init` | Инициализировать протокол, PICO, критерии и ручные поля PRISMA | Начальная запись в `review-history.jsonl` |
| `sr_import` | Импортировать RIS, BibTeX, CSL-JSON или CSV | Нормализованные записи исследований в реестре |
| `sr_screen` | Зафиксировать двойной скрининг, арбитраж и RoB 2 / ROBINS-I / GRADE | Решения по этапам, статус конфликтов, оценки |
| `sr_prisma` | Проверить цепочку аудита и сформировать PRISMA 2020 | `prisma.json`, `prisma.md`, `evidence-table.md`, `ledger.json` |

## Конфигурация

Настраиваемые параметры: `enabled` (`true`), `root` (`.sr-ledger`) и `maxImportChars` (`2000000`). Полную схему см. в [docs/configuration.md](docs/configuration.md).

## Границы безопасности, разрешения и ограничения

- **Только локальное хранение**: сетевые запросы отсутствуют; все данные и экспорты остаются в `.sr-ledger` рабочей области.
- **Защищённый журнал без перезаписи**: ручное редактирование `review-history.jsonl` нарушает проверку цепочки хешей в `sr_prisma`.
- **Ограничение размера импорта**: одиночные импорты свыше `maxImportChars` (`2 000 000` символов) отклоняются.
- **Без автопоиска по базам данных**: плагин отслеживает и проверяет решения скрининга, не обращаясь к внешним базам напрямую.

## Совместимость

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0` (адаптировано для режима PTC по умолчанию `0.4.1-alpha.1`)
- **Node.js**: `^24.22.3 || >=26.13.1`
- **Peer-зависимости**: `dsh-research-core ^0.1.0`, `@deepseek-ai/cordis`, `@deepseek-ai/schemastery`, `@perrylink/dsh-core`
- **Зависимости времени выполнения**: отсутствуют

## Расширения и продвинутое использование

- **Совместно с `dsh-source-cnki` и `dsh-zotero-bridge`**: объединяйте RIS/BibTeX из разных источников в единый аудируемый реестр PRISMA.
- **Совместно с `dsh-research-skills`**: применяйте SOP `literature-review` для сквозной документации обзора.

## Частые вопросы

**Как обрабатываются расхождения между двумя рецензентами?**
При конфликте `include`/`exclude` на одном этапе запись остаётся в состоянии открытого конфликта до решения с явным `adjudicator`.

**Что произойдёт при ручной правке `review-history.jsonl`?**
`sr_prisma` проверит цепочку хешей и немедленно сообщит о нарушении целостности.

**Какие форматы поддерживает `sr_import`?**
RIS, BibTeX, CSL-JSON и CSV (встроенный текст или файл через `ctx.fs`).

## Экосистема и совместимость

`dsh-sr-ledger` интегрируется с `dsh-research-core`, `dsh-source-cnki`, `dsh-zotero-bridge`, `dsh-research-skills` и `dsh-research-report`. Полный каталог см. в [docs/family.md](docs/family.md).

## Разработка и лицензия

```bash
pnpm install
pnpm test
pnpm run build
```

Распространяется по лицензии [Apache-2.0](LICENSE).
