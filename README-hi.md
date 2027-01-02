<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-sr-ledger/main/docs/assets/dsh-sr-ledger-tool-card-2026-12-13.png" width="100%" alt="dsh-sr-ledger का वास्तविक टूल-परिणाम कार्ड: DeepSeek Harness Web UI में sr_import कॉल खुला हुआ, उसके इनपुट आर्ग्युमेंट और वास्तविक पार्स/डिडुप सारांश (parsed 4, added 3, duplicate 1, skipped 1 और स्किप चेतावनी); उसी टर्न में 5 वास्तविक sr_screen निर्णय और append-only लेजर से sr_prisma द्वारा निकाले गए PRISMA 2020 आँकड़े (1 शामिल, 1 शीर्षक/सार में बाहर, 1 पूर्ण-पाठ में बाहर, लेजर श्रृंखला intact / 7 events)">

<sub>वास्तविक स्क्रीनशॉट (2026-12-13, DSH <code>dsh-v0.3.0-rc.1</code>): <code>sr_import</code> टूल-परिणाम का Web UI रेंडर — इनपुट टूल schema से बनाया गया BibTeX निर्यात (3 उपयोगी रिकॉर्ड + 1 डुप्लिकेट DOI + 1 बिना शीर्षक प्रविष्टि, जो वास्तविक डिडुप और स्किप गिनती चलाते हैं) है और आउटपुट वास्तविक पार्स/डिडुप सारांश (parsed 4, added 3, duplicate 1, skipped 1 और स्किप चेतावनी); उसी टर्न में 5 वास्तविक sr_screen निर्णय और append-only लेजर से sr_prisma द्वारा निकाले गए PRISMA 2020 आँकड़े (1 शामिल, 1 शीर्षक/सार में बाहर, 1 पूर्ण-पाठ में बाहर, लेजर श्रृंखला intact / 7 events)। सत्र वास्तविक टूल-आउटपुट से बनाए fixture से लोड हुआ, कोई mockup नहीं।</sub>

# dsh-sr-ledger

वर्तमान संस्करण `0.2.18`।

**समीक्षा में टिकने वाला व्यवस्थित-समीक्षा लेजर: केवल-जोड़ना, दोहरी स्क्रीनिंग, PRISMA 2020, ऑडिट से सत्यापन-योग्य।**

*प्रोटोकॉल, समीक्षक और चरण सहित हर स्क्रीनिंग निर्णय, संघर्षों का निपटान और RoB/GRADE मूल्यांकन दर्ज करता है — फिर PRISMA प्रवाह व्युत्पन्न करता है और एविडेंस तालिका निर्यात करता है। कुछ भी चुपचाप सुलझाया नहीं जाता।*

अंतिम सत्यापन: DeepSeek Harness `dsh-v0.4.0-rc.1` (2026-12-24).

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E22.19.0%20%7C%7C%20%3E%3D24.9.0-brightgreen.svg)]()

</div>

---

<!-- automd:npm-downloads -->
> npm कुल डाउनलोड: **4,372** (2026-11-08 से 2026-12-21, [आधिकारिक API](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-sr-ledger); npm आधिकारिक गणना, CI/मिरर/बॉट सहित)
<!-- /automd:npm-downloads -->

## यह क्या करता है

- **`sr_init`** — प्रोटोकॉल बनाता/संशोधित करता है (PICO, समावेश/बहिष्करण मानदंड, प्रति-स्रोत पहचान गणनाएँ, मैनुअल PRISMA बॉक्स) और रिकॉर्ड आयात करता है (DOI/PMID/arXiv/शीर्षक से डुप्लिकेट हटाकर)। हर कॉल एक नया रिवीजन और एक ऑडिट इवेंट है; पूरा रिवीजन `review-history.jsonl` में भी जोड़ा जाता है, इसलिए जिस मानदंड के तहत कोई निर्णय लिया गया वह पुनर्निर्माण-योग्य रहता है।
- **`sr_import`** — RIS / BibTeX / CSL-JSON / CSV निर्यात आयात करता है (इनलाइन सामग्री या `ctx.fs` पथ)। पार्स किए गए रिकॉर्ड उसी `sr_init` रास्ते से जाते हैं, इसलिए डुप्लिकेट हटाना, रिवीजन बढ़ाना और ऑडिट एक जैसा व्यवहार करते हैं। बिना शीर्षक वाली प्रविष्टियाँ छोड़ी और गिनी जाती हैं; यह कभी खोजता या डाउनलोड नहीं करता।
- **`sr_screen`** — `title-abstract` या `full-text` पर `include`/`exclude` दर्ज करता है। दो समीक्षकों का असहमत होना = **संघर्ष**; इसे केवल एक `adjudicator` सुलझा सकता है, और केवल तब जब संघर्ष मौजूद हो। बहिष्करण के लिए कारण ज़रूरी है। RoB 2 / ROBINS-I / GRADE मूल्यांकन उसी लेजर से जुड़ते हैं।
- **`sr_prisma`** — PRISMA 2020 गणनाएँ व्युत्पन्न करता है, हैश-चेन ऑडिट लॉग सत्यापित करता है, इंटीग्रिटी समस्याएँ सूचीबद्ध करता है, और `<root>/exports` के अंतर्गत `prisma.json`, `prisma.md`, `evidence-table.md`, `ledger.json` लिखता है।

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-sr-ledger/main/docs/assets/dsh-sr-ledger-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-sr-ledger/main/docs/assets/dsh-sr-ledger-flow-v5-light.svg" width="100%" alt="dsh-sr-ledger संरचना: sr_init प्रोटोकॉल रिवीजन लिखता है, sr_screen दोहरी स्क्रीनिंग दर्ज करता है और संघर्षों को adjudicator के लिए खुला रखता है, और sr_prisma PRISMA 2020 गणनाएँ व्युत्पन्न करके prisma.json, prisma.md, evidence-table.md और ledger.json लिखता है">
</picture>

*संरचना: प्रोटोकॉल → स्क्रीनिंग → व्युत्पत्ति; `counts` और `integrity` दो आउटपुट हैं, संघर्ष तब तक खुला रहता है जब तक adjudicator कार्रवाई न करे, और प्रोटोकॉल का हर रिवीजन हैश-चेन में जुड़ता है। डायग्राम के अंदर केवल असली टूल नाम, फ़ील्ड नाम और निर्यात फ़ाइलें हैं, इसलिए एक ही चित्र पाँचों भाषाओं के लिए काम आता है।*

README का hero अब **वास्तविक टूल-परिणाम स्क्रीनशॉट** है, `docs/assets/dsh-sr-ledger-tool-card-2026-12-13.png`: `sr_import` टूल schema से बनाया गया BibTeX निर्यात (3 उपयोगी रिकॉर्ड + 1 डुप्लिकेट DOI + 1 बिना शीर्षक प्रविष्टि, जो वास्तविक डिडुप और स्किप गिनती चलाते हैं) पर वास्तव में चलाया गया (स्थानीय रूप से `tool.execute()` + `tool.output.render()`; इनपुट और provider उत्तर रिपॉज़िटरी के टेस्ट fixtures या बंडल संसाधनों से हैं, और इनपुट निर्माण पास के `capture.json` में दर्ज है); इसका आउटपुट `make-session.mjs` से होस्ट द्वारा सत्यापित v4 सत्र fixture बनाया गया, अलग `DSH_HOME` में DSH dsh-v0.3.0-rc.1 Web UI ने उसे रेंडर किया और Playwright से स्क्रीनशॉट लिया गया (2026-12-13; कैप्चर पाइपलाइन: [`00-live/fleet-2026-12-13/assets/toolview-capture/README.md`](https://github.com/PerryLink/deepseek-community-hub/blob/main/00-live/fleet-2026-12-13/assets/toolview-capture/README.md))। पुराने प्रोग्रामेटिक hero, फ़्लो डायग्राम और डेमो चित्र बाहरी लिंक के लिए `docs/assets/` में बने रहते हैं और इलस्ट्रेटिव mockups ही हैं।

## यह क्या नहीं करता

- **कोई खोज या पुनर्प्राप्ति नहीं।** रिकॉर्ड paper-search / Zotero / PubMed के निर्यात से आयात करें।
- **पूरा पाठ पढ़ना नहीं।** स्क्रीनिंग निर्णय मानवीय निर्णय हैं; लेजर उन्हें दर्ज करता है।
- **मेटा-विश्लेषण नहीं।** इफ़ेक्ट साइज़ और पूलिंग `dsh-meta-analysis` का काम है।
- **संघर्षों का स्वचालित समाधान नहीं।** संघर्ष तब तक खुला रहता है जब तक adjudicator कार्रवाई न करे।
- **पूर्वाग्रह-जोखिम का स्वचालन नहीं।** यह मूल्यांकन संग्रहीत और सारांशित करता है; किसी पेपर से उनका अनुमान नहीं लगाता।

## PRISMA बॉक्स

| बॉक्स | स्रोत |
|---|---|
| पहचाने गए रिकॉर्ड | प्रति स्रोत `identification` (मैनुअल; विकल्प = आयातित रिकॉर्ड, रिपोर्ट में लेबल किया गया) |
| हटाए गए डुप्लिकेट | `manual.duplicatesRemoved` |
| स्क्रीन किए गए रिकॉर्ड | पहचाने गए − डुप्लिकेट |
| शीर्षक/सारांश पर बहिष्कृत | अंतिम निर्णयों से व्युत्पन्न |
| पुनर्प्राप्ति के लिए माँगी गई रिपोर्टें | अंतिम शीर्षक/सारांश समावेशन |
| पुनर्प्राप्त न हुई रिपोर्टें | `manual.recordsNotRetrieved` |
| पात्रता के लिए मूल्यांकित | माँगी गई − पुनर्प्राप्त न हुई |
| पूर्ण पाठ पर बहिष्कृत (+ कारण) | व्युत्पन्न; कारण अनिवार्य |
| शामिल अध्ययन | अंतिम पूर्ण-पाठ समावेशन |
| शामिल अध्ययनों की रिपोर्टें | `manual.reportsOfIncludedStudies` (डिफ़ॉल्ट = शामिल) |
| समीक्षा के पिछले संस्करण में शामिल अध्ययन | `manual.previousStudiesIncluded` (वैकल्पिक; > 0 होने पर पिछले + वर्तमान कुल के साथ दिखाया जाता है) |

## इंटीग्रिटी समस्याएँ (कभी छिपाई नहीं जातीं)

`unknown_record`, `exclude_without_reason`, `adjudication_without_conflict`, `duplicate_decision`, `full_text_without_ta_include`, `open_conflicts`, `identification_counts_missing`, `no_records`, `included_without_assessment`, `assessment_of_excluded` — और `sr_prisma.integrity` से ऑडिट-चेन विफलताएँ। error निर्यात को ईमानदार बनाते हैं; warning Markdown में दिखाए जाते हैं।

## टूल

### `sr_init`

`{ title?, pico?, criteria?, identification?, manual?, records? }` → `{ ok, review, imported: {added, skipped}, recordCount }`.

### `sr_import`

`{ content | path, format?, title?, identification?, manual? }`. `format` डिफ़ॉल्ट रूप से पहचाना जाता है (`ris` / `bibtex` / `csl-json` / `csv`); `path` के लिए `ctx.fs` चाहिए। लौटाता है `{ ok, format, parsed, skipped, imported: { added, skipped }, recordCount, warnings, review }`. किसी भी उपयोगी शीर्षक के बिना फ़ाइल चुपचाप कुछ भी आयात करने के बजाय `EMPTY_IMPORT` के रूप में विफल होती है।

### `sr_screen`

`{ recordId, reviewer, stage, decision, reason?, role?, assessment? }` → `{ ok, state, openConflicts, assessment? }`.

### `sr_prisma`

`{}` → `{ ok, counts, issues, robSummary, integrity, exports }`.

### त्रुटि कोड

`INVALID_INPUT` · `NOT_INITIALIZED` · `RECORD_UNKNOWN` · `NO_CONFLICT` · `IO`

## अनुकूलता और इंस्टॉल

| | |
|---|---|
| DeepSeek Harness | `dsh-v0.4.0-rc.1` (2026-12-18 को सत्यापित); `engines.dsh`: `>=0.4.0-rc.1 <0.4.0-0 \|\| >=0.4.0-rc.1 <0.4.0-0 \|\| >=0.4.0-rc.1 <0.4.0-0`; DSH peer श्रेणियाँ `package.json` में हैं। |
| Node | `^22.19.0 \|\| >=24.9.0` (`24.22.1` पर परीक्षित), केवल ESM |
| Peers | `dsh-research-core ^0.1.0`, `@deepseek-ai/cordis ^4.0.5-alpha.1 || ~4.2.0-alpha.3`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery ^3.18.5-alpha.1 || ~3.20.0-alpha.3` |
| रनटाइम निर्भरताएँ | **शून्य** |

```sh
dsh plugin --profile <name> add dsh-research-core dsh-sr-ledger
dsh --profile <name> --dump-config | grep dsh-sr-ledger
# Windows PowerShell
dsh --profile <name> --dump-config | Select-String dsh-sr-ledger
```

## कॉन्फ़िगरेशन

| कुंजी | डिफ़ॉल्ट | अर्थ |
|---|---|---|
| `enabled` | `true` | `false` होने पर कुछ भी माउंट नहीं होता |
| `root` | `.sr-ledger` | लेजर रूट (`review.json`, `review-history.jsonl`, journals, `exports/`) |
| `maxImportChars` | `2000000` | एक `sr_import` कॉल (इनलाइन सामग्री या पथ फ़ाइल) द्वारा स्वीकृत अधिकतम वर्ण |

## सुरक्षा सीमाएँ

- केवल स्थानीय: कोई नेटवर्क कॉल नहीं, कोई टेलीमेट्री नहीं।
- केवल-जोड़ने वाले journals; `review.json` अपडेट होने से पहले हर प्रोटोकॉल रिवीजन `review-history.jsonl` में सुरक्षित रहता है।
- ऑडिट इवेंट REP core helpers से हैश-चेन में जुड़ते हैं; `sr_prisma` उस चेन को सत्यापित करता है।
- उपयोगकर्ता द्वारा दिए गए समीक्षक नामों से आगे कोई व्यक्तिगत डेटा प्रसंस्करण नहीं (पहचानकर्ता इस्तेमाल करें, व्यक्तिगत डेटा नहीं)।

## मूल्यांकन

![dsh-sr-ledger मूल्यांकन: लेजर spec का असली verbose रन — 12 केस जो प्रोटोकॉल रिवीजन, दोहरी-स्क्रीनिंग संघर्ष, केवल-adjudication समाधान, PRISMA व्युत्पत्ति और ऑडिट-चेन छेड़छाड़ पकड़ना कवर करते हैं](https://raw.githubusercontent.com/PerryLink/dsh-sr-ledger/main/docs/assets/dsh-sr-ledger-demo.gif)

*इलस्ट्रेटिव मॉकअप — वास्तविक कमांड आउटपुट से रेंडर किए गए फ़्रेम; यह स्क्रीनशॉट नहीं है।*

*एनिमेटेड: 2026-11-21 को `pnpm exec vitest run test/ledger.spec.ts` का असली आउटपुट — लेजर इनवेरिएंट spec, इस रिपॉज़िटरी की चार spec फ़ाइलों में से एक। पास मार्कर और समय हटा दिए गए हैं; केस नाम और सारांश पंक्तियाँ जस की तस हैं।*

**27 टेस्ट**: प्रोटोकॉल रिवीजन, पूरा रिवीजन इतिहास और डुप्लिकेट हटाना, अमान्य रिकॉर्ड अस्वीकृति, दोहरी-स्क्रीनिंग संघर्ष निर्माण, केवल-adjudication समाधान, बहिष्करण-कारण अनिवार्यता, संघर्ष के बिना adjudication अस्वीकृति, अज्ञात रिकॉर्ड अस्वीकृति, अमान्य assessment/role की परमाणु अस्वीकृति, RoB/GRADE रिकॉर्डिंग, PRISMA गणना व्युत्पत्ति, निर्यात बंडल की सामग्री, ऑडिट-चेन छेड़छाड़ पकड़ना, IO मैपिंग, टूल स्कीमा और एंड-टू-एंड निष्पादन, पैकेज कॉन्ट्रैक्ट।

कोई बेंचमार्क दावा नहीं किया जाता: यह लेजर स्पष्ट इनवेरिएंट वाला बहीखाता है, कोई डिटेक्टर नहीं। इनवेरिएंट ही टेस्ट हैं।

## ज्ञात सीमाएँ (v0.1)

- प्रति `root` एक समीक्षा; कई समीक्षाओं के लिए कई profile कॉन्फ़िग या कई रूट चाहिए।
- `identification` गणनाएँ मैनुअल हैं; प्लगइन खोज नहीं करता।
- PRISMA-for-individual-studies संस्करण नहीं, फ़ॉरेस्ट प्लॉट नहीं, GRADE एविडेंस-प्रोफ़ाइल तालिकाएँ नहीं।
- समीक्षक की पहचान वही है जो कॉलर देता है; कोई प्रमाणीकरण नहीं।

## लाइसेंस

Apache-2.0. रनटाइम में कोई तृतीय-पक्ष कोड नहीं।

## परिवार और आभार

<details>
<summary>सभी प्लगइन खोलें</summary>

| प्लगइन | स्थिति |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 फ़्रोज़न — रेपो README देखें |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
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
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 फ़्रोज़न — रेपो README देखें |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 फ़्रोज़न — रेपो README देखें |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
