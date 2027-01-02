# dsh-sr-ledger

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**이중 스크리닝, 충돌 중재, RoB 2 / ROBINS-I / GRADE 기록, PRISMA 2020 내보내기를 지원하는 해시 체인 체계적 문헌고찰 원장입니다.**

![dsh-sr-ledger tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-sr-ledger-tool-card-2026-12-13.png)

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` (`0.4.1-alpha.1` PTC 기본 모드 호환) · Node `^24.22.3 || >=26.13.1` · Apache-2.0 · 런타임 의존성 없음
<!-- /automd:compat -->

### 먼저 해보기

> `sr_init`로 PICO 기준이 포함된 체계적 문헌고찰 프로토콜을 생성한 뒤 `sr_import`로 `./refs.ris`를 가져오세요.

## 개요

`dsh-sr-ledger`는 해시 체인 추가 전용 JSONL 저널(`review-history.jsonl`) 기반의 로컬 위변조 감지 체계적 문헌고찰 원장입니다. PICO 기준과 출처 메타데이터를 정의하고 RIS·BibTeX·CSL-JSON·CSV를 가져오며, 제목/초록 및 전문 단계 이중 스크리닝과 명시적 충돌 중재, RoB 2 / ROBINS-I / GRADE 평가를 기록해 감사 가능한 PRISMA 2020 집계와 근거 표를 산출합니다.

## 빠른 시작

`dsh-research-core`와 함께 설치합니다.

```bash
dsh plugin --profile <name> add dsh-research-core dsh-sr-ledger
```

DeepSeek Harness 설정에 원장 경로를 지정합니다.

```yaml
plugins:
  "dsh-sr-ledger":
    enabled: true
    root: ".sr-ledger"
    maxImportChars: 2000000
```

채팅에서 `sr_init`와 `sr_import`를 실행한 뒤 `sr_screen`으로 이중 스크리닝을 기록하고 `sr_prisma`로 검증된 PRISMA 2020 산출물을 내보내세요.

## 핵심 기능

- **구조화 프로토콜 초기화 (`sr_init`)**: PICO 매개변수, 선정/제외 기준, 검색 출처, 수동 PRISMA 항목을 해시 체인 `review-history.jsonl`에 기록합니다.
- **다중 형식 서지 가져오기 (`sr_import`)**: RIS, BibTeX, CSL-JSON, CSV를 인라인 또는 `ctx.fs` 경로로 가져오며 결정적 중복 제거를 수행합니다.
- **이중 스크리닝 및 평가 (`sr_screen`)**: `title-abstract` 및 `full-text` 단계의 `include`/`exclude` 결정을 기록하고 명시적 `adjudicator` 중재 전까지 미결 충돌을 유지하며 RoB 2, ROBINS-I, GRADE 평가를 저장합니다.
- **감사 검증 PRISMA 2020 내보내기 (`sr_prisma`)**: 전체 해시 체인을 검증한 뒤 PRISMA 2020 수치를 계산하고 `prisma.json`, `prisma.md`, `evidence-table.md`, `ledger.json`을 내보냅니다.

## 동작 방식

![dsh-sr-ledger hash-chained systematic review workflow](docs/assets/dsh-sr-ledger-flow-v5-light.svg)

모든 변경(`sr_init`, `sr_import`, `sr_screen`)은 이전 결정을 덮어쓰지 않고 `.sr-ledger/review-history.jsonl`에 해시 연결 이벤트로 추가됩니다. `sr_prisma` 실행 시 처음부터 해시 체인을 재검증하고 충돌 해결 여부를 확인한 뒤 PRISMA 2020 흐름과 근거 표를 생성합니다.

## 명령어, 도구 및 UI

| 도구 | 용도 | 주요 출력 |
|---|---|---|
| `sr_init` | 프로토콜, PICO, 선정 기준, 수동 PRISMA 항목 초기화 | 해시 체인 `review-history.jsonl` 초기 기록 |
| `sr_import` | RIS, BibTeX, CSL-JSON, CSV 가져오기 | 원장에 추가된 정규화 문헌 기록 |
| `sr_screen` | 이중 스크리닝, 충돌 중재, RoB 2 / ROBINS-I / GRADE 기록 | 단계 결정, 충돌 상태, 질 평가 기록 |
| `sr_prisma` | 감사 체인 검증 및 PRISMA 2020 산출물 파생 | `prisma.json`, `prisma.md`, `evidence-table.md`, `ledger.json` |

## 설정

설정 옵션은 `enabled`(`true`), `root`(`.sr-ledger`), `maxImportChars`(`2000000`)입니다. 전체 스키마는 [docs/configuration.md](docs/configuration.md)를 참고하세요.

## 보안 경계, 권한 및 알려진 제한 사항

- **로컬 전용 저장소**: 네트워크 요청을 전혀 보내지 않으며 모든 상태와 내보내기 파일이 워크스페이스 내 `.sr-ledger`에 머뭅니다.
- **위변조 감지 추가 전용 저널**: 결정이 조용히 덮어씌워지지 않으며 `review-history.jsonl`을 수동 수정하면 `sr_prisma` 해시 검증이 즉시 실패합니다.
- **가져오기 크기 상한**: `maxImportChars`(기본 `2,000,000`자)를 넘는 단일 가져오기는 거부됩니다.
- **자동 DB 검색 미포함**: 서지 데이터베이스 직접 조회가 아니라 스크리닝 의사결정 추적과 감사에 집중합니다.

## 호환성

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0` (`0.4.1-alpha.1` PTC 기본 모드 호환)
- **Node.js**: `^24.22.3 || >=26.13.1`
- **Peer 의존성**: `dsh-research-core ^0.1.0`, `@deepseek-ai/cordis`, `@deepseek-ai/schemastery`, `@perrylink/dsh-core`
- **런타임 의존성**: 없음(제로 의존성)

## 확장 및 고급 사용법

- **`dsh-source-cnki` 및 `dsh-zotero-bridge`와 연계**: 여러 데이터베이스에서 내보낸 RIS/BibTeX 기록을 단일 감사 PRISMA 원장으로 통합할 수 있습니다.
- **`dsh-research-skills`와 연계**: `literature-review` SOP로 체계적 문헌고찰 문서화 전 과정을 구조화할 수 있습니다.

## 자주 묻는 질문

**두 검토자의 스크리닝 의견이 다를 때 어떻게 처리되나요?**
동일 단계에서 `include`/`exclude`가 충돌하면 명시적 `adjudicator`가 포함된 중재 결정이 기록될 때까지 미결 충돌 상태로 유지됩니다.

**누군가 `review-history.jsonl`을 수동 편집하면 어떻게 되나요?**
`sr_prisma`가 전체 이벤트 해시 체인을 검증하고 무결성 오류를 즉시 보고합니다.

**`sr_import`는 어떤 서지 형식을 지원하나요?**
RIS, BibTeX, CSL-JSON, CSV를 인라인 입력 또는 `ctx.fs` 파일 경로로 읽을 수 있습니다.

## 생태계 및 상호운용성

`dsh-sr-ledger`는 `dsh-research-core`, `dsh-source-cnki`, `dsh-zotero-bridge`, `dsh-research-skills`, `dsh-research-report`와 연동됩니다. 전체 카탈로그는 [docs/family.md](docs/family.md)에서 확인하세요.

## 개발 및 라이선스

```bash
pnpm install
pnpm test
pnpm run build
```

[Apache-2.0](LICENSE) 라이선스로 배포됩니다.
