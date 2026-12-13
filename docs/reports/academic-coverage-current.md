# Academic coverage report — current (canonical)

**This is the canonical, current coverage report.** It is generated, never edited by
hand: `npm run coverage:academic-v2` writes this file, [`academic-coverage-current.json`](academic-coverage-current.json)
and [`academic-coverage-current.csv`](academic-coverage-current.csv) from one dataset in one run, so all three
agree. Older reports in this folder are dated historical evidence; see [README.md](README.md).

Data as of **2026-12-13** (the latest date found in the data; no generation timestamp is
written, so an unchanged repository regenerates identical files).

## Totals

| Measure | Value |
| --- | --- |
| Source resources | 18391 |
| Active board × qualification × subject combinations | 166 |
| Combinations with an official-source record | 166/166 |
| Combinations with a topic map | 166/166 |
| Zero-resource combinations | 0 |
| Combinations under 8 resources | 0 |
| Combinations with topics that have no resource | 0 |
| Median resources per combination | 102 |
| Median words per resource | 1611 |
| Resources under 900 words | 36 |
| Resources under 400 words | 5 |
| Demand | NO_DATA (no analytics, Search Console, CRM or enrolment source is read) |

### Assessment completeness

| Completeness | Combinations |
| --- | --- |
| VERIFIED_COMPLETE | 165 |
| VERIFIED_PARTIAL | 1 |
| NO_ASSESSMENT_RECORD | 0 |

A combination is `VERIFIED_COMPLETE` when every assessment record for it has an official
source, a verification date, components with marks and durations, and an assessment model.

### Review status

| reviewStatus | Resources |
| --- | --- |
| archived | 27 |
| draft | 9 |
| review-pending | 68 |
| reviewed | 18287 |

`reviewed` means a named Marlbridge subject teacher is credited as accountable for the page
(owner decision D-379); it is not a record of a dated, line-by-line check. `review-pending`
pages have no accountable teacher yet. The per-resource detail, including the repository-side
verification of every pending page, is in [academic-review/ledger-summary.md](academic-review/ledger-summary.md).

### Resources by type

| Type | Resources |
| --- | --- |
| study-guides | 6046 |
| revision-notes | 5887 |
| past-papers | 59 |
| practice-questions | 6070 |
| exam-preparation | 164 |
| subject-guides | 165 |
| learning-articles | 0 |

### Resources by board tag

| boards | Resources |
| --- | --- |
| aqa | 2734 |
| cambridge | 6750 |
| edexcel | 1975 |
| ib | 2054 |
| ocr | 1723 |
| oxfordaqa | 3155 |

## By board

| Board | Combinations | Official source record | Topic map | Resources | Under 8 resources | Assessment complete | Reviewed | Review-pending |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AQA | 26 | 26 | 26 | 3102 | 0 | 26 | 3098 | 4 |
| Cambridge | 55 | 55 | 55 | 6902 | 0 | 55 | 6878 | 24 |
| Pearson Edexcel | 21 | 21 | 21 | 1975 | 0 | 21 | 1972 | 3 |
| International Baccalaureate | 21 | 21 | 21 | 2036 | 0 | 20 | 2021 | 15 |
| OCR | 13 | 13 | 13 | 1965 | 0 | 13 | 1934 | 31 |
| OxfordAQA | 30 | 30 | 30 | 3155 | 0 | 30 | 3155 | 0 |

## By qualification

| Qualification | Combinations | Resources (per-combination count, a resource can count for more than one) |
| --- | --- | --- |
| GCSE | 18 | 1754 |
| A Level | 59 | 8110 |
| AS Level | 3 | 619 |
| IGCSE | 47 | 4623 |
| O Level | 18 | 1993 |
| IB Diploma Programme | 16 | 1797 |
| IB Middle Years Programme | 5 | 239 |

## Known risks

| Risk | Combinations |
| --- | --- |
| evidence-is-blanket-authorization-not-subject-specific-confirmation | 80 |
| assessment-verified_partial | 1 |

## Zero-resource combinations

- None.

## Combinations under the 8-resource depth target

- None.

## Topic-map gaps (topics no resource maps to)

- None.

## Stale verification (older than 180 days before 2026-12-13)

- None.

## Missing reviewer

- AQA GCSE Psychology (8182): 1 review-pending resource(s) with no reviewer
- AQA A Level Chemistry (7405): 2 review-pending resource(s) with no reviewer
- AQA A Level Computer Science (7517): 1 review-pending resource(s) with no reviewer
- Cambridge A Level Mathematics (9709): 3 review-pending resource(s) with no reviewer
- Cambridge IGCSE Physics (0625): 1 review-pending resource(s) with no reviewer
- Cambridge A Level English Literature (9695): 6 review-pending resource(s) with no reviewer
- Cambridge IGCSE Islamiyat (0493): 3 review-pending resource(s) with no reviewer
- Cambridge O Level Islamiyat (2058): 9 review-pending resource(s) with no reviewer
- Cambridge A Level Chemistry (9701): 2 review-pending resource(s) with no reviewer
- Pearson Edexcel IGCSE English Language (4EA1): 3 review-pending resource(s) with no reviewer
- International Baccalaureate IB Diploma Programme Language B (DP Language B): 6 review-pending resource(s) with no reviewer
- International Baccalaureate IB Middle Years Programme Language Acquisition (MYP) (MYP Language Acquisition): 9 review-pending resource(s) with no reviewer
- OCR GCSE Business (J204): 31 review-pending resource(s) with no reviewer

## Recommended next action

| Next action | Combinations |
| --- | --- |
| None. | 152 |
| Named-reviewer sign-off of review-pending resources. | 13 |
| Complete the assessment record from the official specification. | 1 |

Overall: the largest outstanding item is human sign-off: 68 review-pending resources need a named, authorised reviewer (queue: [academic-review/signoff-queue.md](academic-review/signoff-queue.md)).

## Every combination

| Board | Qualification | Subject | Code | Resources | Reviewed / pending | Assessment | Topics without resources | Next action |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AQA | GCSE | Biology | 8461 | 126 | 126 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| AQA | GCSE | Business | 8132 | 120 | 120 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| AQA | GCSE | Chemistry | 8462 | 171 | 171 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| AQA | GCSE | Economics | 8136 | 113 | 113 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| AQA | GCSE | English Language | 8700 | 39 | 39 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| AQA | GCSE | World History | 8145 | 42 | 42 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| AQA | GCSE | Mathematics | 8300 | 51 | 51 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| AQA | GCSE | Physics | 8463 | 114 | 114 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| AQA | GCSE | Psychology | 8182 | 34 | 33 / 1 | VERIFIED_COMPLETE (linear) | 0 | Named-reviewer sign-off of review-pending resources. |
| AQA | GCSE | Sociology | 8192 | 107 | 107 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| AQA | A Level | Accounting | 7127 | 57 | 57 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| AQA | A Level | Biology | 7402 | 164 | 164 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| AQA | A Level | Business | 7132 | 184 | 184 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| AQA | A Level | Chemistry | 7405 | 339 | 337 / 2 | VERIFIED_COMPLETE (linear) | 0 | Named-reviewer sign-off of review-pending resources. |
| AQA | A Level | Computer Science | 7517 | 203 | 202 / 1 | VERIFIED_COMPLETE (linear) | 0 | Named-reviewer sign-off of review-pending resources. |
| AQA | A Level | Economics | 7136 | 184 | 184 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| AQA | A Level | English Language | 7702 | 42 | 42 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| AQA | A Level | Law | 7162 | 193 | 193 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| AQA | A Level | Mathematics | 7357 | 120 | 120 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| AQA | A Level | Physics | 7408 | 148 | 148 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| AQA | A Level | Psychology | 7182 | 57 | 57 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| AQA | A Level | Sociology | 7192 | 45 | 45 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| AQA | AS Level | Business | 7137 | 184 | 184 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| AQA | AS Level | Economics | 7135 | 184 | 184 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| AQA | GCSE | English Literature | 8702 | 33 | 33 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| AQA | A Level | English Literature | 7712 / 7717 | 48 | 48 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| Cambridge | A Level | Accounting | 9706 | 59 | 59 / 0 | VERIFIED_COMPLETE (staged) | 0 | None. |
| Cambridge | A Level | Biology | 9700 | 197 | 197 / 0 | VERIFIED_COMPLETE (staged) | 0 | None. |
| Cambridge | A Level | Business | 9609 | 152 | 152 / 0 | VERIFIED_COMPLETE (staged) | 0 | None. |
| Cambridge | A Level | Computer Science | 9618 | 183 | 183 / 0 | VERIFIED_COMPLETE (staged) | 0 | None. |
| Cambridge | A Level | Economics | 9708 | 245 | 245 / 0 | VERIFIED_COMPLETE (staged) | 0 | None. |
| Cambridge | A Level | English Language | 9093 | 37 | 37 / 0 | VERIFIED_COMPLETE (staged) | 0 | None. |
| Cambridge | A Level | World History | 9489 | 86 | 86 / 0 | VERIFIED_COMPLETE (staged) | 0 | None. |
| Cambridge | A Level | Information Technology | 9626 | 234 | 234 / 0 | VERIFIED_COMPLETE (staged) | 0 | None. |
| Cambridge | A Level | Law | 9084 | 57 | 57 / 0 | VERIFIED_COMPLETE (staged) | 0 | None. |
| Cambridge | A Level | Mathematics | 9709 | 138 | 135 / 3 | VERIFIED_COMPLETE (component-based) | 0 | Named-reviewer sign-off of review-pending resources. |
| Cambridge | A Level | Physics | 9702 | 303 | 303 / 0 | VERIFIED_COMPLETE (staged) | 0 | None. |
| Cambridge | A Level | Psychology | 9990 | 101 | 101 / 0 | VERIFIED_COMPLETE (staged) | 0 | None. |
| Cambridge | A Level | Sociology | 9699 | 144 | 144 / 0 | VERIFIED_COMPLETE (staged) | 0 | None. |
| Cambridge | IGCSE | Accounting | 0452 | 161 | 161 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| Cambridge | IGCSE | Biology | 0610 | 232 | 232 / 0 | VERIFIED_COMPLETE (component-based) | 0 | None. |
| Cambridge | IGCSE | Business | 0450 / 0264 | 116 | 116 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| Cambridge | IGCSE | Computer Science | 0478 | 95 | 95 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| Cambridge | IGCSE | Economics | 0455 | 174 | 174 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| Cambridge | IGCSE | World History | 0470 | 70 | 70 / 0 | VERIFIED_COMPLETE (component-based) | 0 | None. |
| Cambridge | IGCSE | ICT | 0417 | 269 | 269 / 0 | VERIFIED_COMPLETE (component-based) | 0 | None. |
| Cambridge | IGCSE | Mathematics | 0580 | 267 | 267 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| Cambridge | IGCSE | Physics | 0625 | 97 | 96 / 1 | VERIFIED_COMPLETE (component-based) | 0 | Named-reviewer sign-off of review-pending resources. |
| Cambridge | IGCSE | Sociology | 0495 | 70 | 70 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| Cambridge | O Level | Biology | 5090 | 199 | 199 / 0 | VERIFIED_COMPLETE (component-based) | 0 | None. |
| Cambridge | O Level | Business | 7115 | 106 | 106 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| Cambridge | O Level | Commerce | 7100 | 80 | 80 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| Cambridge | O Level | Computer Science | 2210 | 94 | 94 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| Cambridge | O Level | Economics | 2281 | 156 | 156 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| Cambridge | O Level | English Language | 1123 | 51 | 51 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| Cambridge | O Level | World History | 2147 | 72 | 72 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| Cambridge | O Level | Mathematics | 4024 | 240 | 240 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| Cambridge | O Level | Physics | 5054 | 105 | 105 / 0 | VERIFIED_COMPLETE (component-based) | 0 | None. |
| Cambridge | O Level | Sociology | 2251 | 74 | 74 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| Cambridge | O Level | Statistics | 4040 | 119 | 119 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| Cambridge | O Level | Accounting | 7707 | 161 | 161 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| Cambridge | IGCSE | English Literature | 0475 | 44 | 44 / 0 | VERIFIED_COMPLETE (component-based) | 0 | None. |
| Cambridge | A Level | English Literature | 9695 | 45 | 39 / 6 | VERIFIED_COMPLETE (staged) | 0 | Named-reviewer sign-off of review-pending resources. |
| Cambridge | IGCSE | Pakistan Studies | 0448 | 40 | 40 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| Cambridge | O Level | Pakistan Studies | 2059 | 38 | 38 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| Cambridge | IGCSE | Islamiyat | 0493 | 35 | 32 / 3 | VERIFIED_COMPLETE (linear) | 0 | Named-reviewer sign-off of review-pending resources. |
| Cambridge | O Level | Islamiyat | 2058 | 44 | 35 / 9 | VERIFIED_COMPLETE (linear) | 0 | Named-reviewer sign-off of review-pending resources. |
| Cambridge | IGCSE | Geography | 0460 | 65 | 65 / 0 | VERIFIED_COMPLETE (component-based) | 0 | None. |
| Cambridge | O Level | Geography | 2217 | 68 | 68 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| Cambridge | A Level | Geography | 9696 | 201 | 201 / 0 | VERIFIED_COMPLETE (staged) | 0 | None. |
| Cambridge | IGCSE | Global Perspectives | 0457 | 77 | 77 / 0 | VERIFIED_COMPLETE (component-based) | 0 | None. |
| Cambridge | A Level | Global Perspectives | 9239 | 49 | 49 / 0 | VERIFIED_COMPLETE (staged) | 0 | None. |
| Cambridge | IGCSE | Environmental Management | 0680 | 117 | 117 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| Cambridge | O Level | Environmental Management | 5014 | 123 | 123 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| Cambridge | IGCSE | Urdu Language | 0539 | 50 | 50 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| Cambridge | O Level | Urdu Language | 3247 / 3248 | 53 | 53 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| Cambridge | IGCSE | Statistics | 0479 | 44 | 44 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| Cambridge | IGCSE | Commerce | 0715 | 80 | 80 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| Cambridge | IGCSE | Chemistry | 0620 | 211 | 211 / 0 | VERIFIED_COMPLETE (component-based) | 0 | None. |
| Cambridge | O Level | Chemistry | 5070 | 210 | 210 / 0 | VERIFIED_COMPLETE (component-based) | 0 | None. |
| Cambridge | A Level | Chemistry | 9701 | 364 | 362 / 2 | VERIFIED_COMPLETE (staged) | 0 | Named-reviewer sign-off of review-pending resources. |
| Pearson Edexcel | A Level | Accounting | YAC11 | 111 | 111 / 0 | VERIFIED_COMPLETE (modular) | 0 | None. |
| Pearson Edexcel | A Level | Biology | YBI11 | 66 | 66 / 0 | VERIFIED_COMPLETE (modular) | 0 | None. |
| Pearson Edexcel | A Level | Business | YBS11 | 83 | 83 / 0 | VERIFIED_COMPLETE (modular) | 0 | None. |
| Pearson Edexcel | A Level | Chemistry | YCH11 | 105 | 105 / 0 | VERIFIED_COMPLETE (modular) | 0 | None. |
| Pearson Edexcel | A Level | Economics | YEC11 | 126 | 126 / 0 | VERIFIED_COMPLETE (modular) | 0 | None. |
| Pearson Edexcel | A Level | Law | YLA1 | 43 | 43 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| Pearson Edexcel | A Level | Mathematics | YMA01 | 222 | 222 / 0 | VERIFIED_COMPLETE (modular) | 0 | None. |
| Pearson Edexcel | A Level | Physics | YPH11 | 59 | 59 / 0 | VERIFIED_COMPLETE (modular) | 0 | None. |
| Pearson Edexcel | A Level | Urdu Language | 9UR0 | 67 | 67 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| Pearson Edexcel | IGCSE | Biology | 4BI1 | 78 | 78 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| Pearson Edexcel | IGCSE | Chemistry | 4CH1 | 104 | 104 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| Pearson Edexcel | IGCSE | Economics | 4EC1 | 96 | 96 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| Pearson Edexcel | IGCSE | English Language | 4EA1 | 35 | 32 / 3 | VERIFIED_COMPLETE (component-based) | 0 | Named-reviewer sign-off of review-pending resources. |
| Pearson Edexcel | IGCSE | World History | 4HI1 | 71 | 71 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| Pearson Edexcel | IGCSE | Mathematics | 4MA1 | 157 | 157 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| Pearson Edexcel | IGCSE | Physics | 4PH1 | 116 | 116 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| Pearson Edexcel | IGCSE | Accounting | 4AC1 | 98 | 98 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| Pearson Edexcel | IGCSE | Business | 4BS1 | 107 | 107 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| Pearson Edexcel | GCSE | Business | 1BS0 | 167 | 167 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| Pearson Edexcel | IGCSE | English Literature | 4ET1 | 32 | 32 / 0 | VERIFIED_COMPLETE (component-based) | 0 | None. |
| Pearson Edexcel | A Level | English Literature | YET01 | 32 | 32 / 0 | VERIFIED_COMPLETE (modular) | 0 | None. |
| International Baccalaureate | IB Diploma Programme | Business Management | DP Business Management | 148 | 148 / 0 | VERIFIED_COMPLETE (component-based) | 0 | None. |
| International Baccalaureate | IB Diploma Programme | Language A: Language and Literature | DP Language A: Language and Literature | 34 | 34 / 0 | VERIFIED_COMPLETE (component-based) | 0 | None. |
| International Baccalaureate | IB Diploma Programme | Language A: Literature | DP Language A: Literature | 34 | 34 / 0 | VERIFIED_COMPLETE (component-based) | 0 | None. |
| International Baccalaureate | IB Diploma Programme | Computer Science | DP Computer Science (2014) / DP Computer Science (2027) | 55 | 55 / 0 | VERIFIED_COMPLETE (component-based) | 0 | None. |
| International Baccalaureate | IB Diploma Programme | Psychology | DP Psychology (2019) / DP Psychology (2027) | 81 | 81 / 0 | VERIFIED_PARTIAL (component-based) | 0 | Complete the assessment record from the official specification. |
| International Baccalaureate | IB Diploma Programme | Biology | DP Biology | 157 | 157 / 0 | VERIFIED_COMPLETE (component-based) | 0 | None. |
| International Baccalaureate | IB Diploma Programme | Chemistry | DP Chemistry | 94 | 94 / 0 | VERIFIED_COMPLETE (component-based) | 0 | None. |
| International Baccalaureate | IB Diploma Programme | Economics | DP Economics | 112 | 112 / 0 | VERIFIED_COMPLETE (component-based) | 0 | None. |
| International Baccalaureate | IB Diploma Programme | Geography | DP Geography | 162 | 162 / 0 | VERIFIED_COMPLETE (component-based) | 0 | None. |
| International Baccalaureate | IB Diploma Programme | History | DP History / DP History (2028) | 259 | 259 / 0 | VERIFIED_COMPLETE (component-based) | 0 | None. |
| International Baccalaureate | IB Diploma Programme | Language B | DP Language B | 40 | 34 / 6 | VERIFIED_COMPLETE (component-based) | 0 | Named-reviewer sign-off of review-pending resources. |
| International Baccalaureate | IB Diploma Programme | Mathematics: Analysis and Approaches | DP Mathematics: Analysis and Approaches | 304 | 304 / 0 | VERIFIED_COMPLETE (component-based) | 0 | None. |
| International Baccalaureate | IB Diploma Programme | Mathematics: Applications and Interpretation | DP Mathematics: Applications and Interpretation | 64 | 64 / 0 | VERIFIED_COMPLETE (component-based) | 0 | None. |
| International Baccalaureate | IB Diploma Programme | Physics | DP Physics | 98 | 98 / 0 | VERIFIED_COMPLETE (component-based) | 0 | None. |
| International Baccalaureate | IB Diploma Programme | Environmental Systems and Societies | DP Environmental Systems and Societies | 121 | 121 / 0 | VERIFIED_COMPLETE (component-based) | 0 | None. |
| International Baccalaureate | IB Diploma Programme | Global Politics | DP Global Politics | 34 | 34 / 0 | VERIFIED_COMPLETE (component-based) | 0 | None. |
| International Baccalaureate | IB Middle Years Programme | Language Acquisition (MYP) | MYP Language Acquisition | 43 | 34 / 9 | VERIFIED_COMPLETE (criterion-referenced) | 0 | Named-reviewer sign-off of review-pending resources. |
| International Baccalaureate | IB Middle Years Programme | Mathematics | MYP Mathematics | 58 | 58 / 0 | VERIFIED_COMPLETE (criterion-referenced) | 0 | None. |
| International Baccalaureate | IB Middle Years Programme | Sciences (MYP) | MYP Sciences | 52 | 52 / 0 | VERIFIED_COMPLETE (criterion-referenced) | 0 | None. |
| International Baccalaureate | IB Middle Years Programme | Design (MYP) | MYP Design | 34 | 34 / 0 | VERIFIED_COMPLETE (criterion-referenced) | 0 | None. |
| International Baccalaureate | IB Middle Years Programme | Individuals and Societies (MYP) | MYP Individuals and Societies | 52 | 52 / 0 | VERIFIED_COMPLETE (criterion-referenced) | 0 | None. |
| OCR | AS Level | Economics | H060 | 251 | 251 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| OCR | GCSE | Chemistry | J248 | 54 | 54 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| OCR | GCSE | Physics | J249 | 114 | 114 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| OCR | GCSE | Biology | J247 | 102 | 102 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| OCR | GCSE | Mathematics | J560 | 195 | 195 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| OCR | GCSE | Business | J204 | 64 | 33 / 31 | VERIFIED_COMPLETE (linear) | 0 | Named-reviewer sign-off of review-pending resources. |
| OCR | GCSE | Economics | J205 | 108 | 108 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| OCR | A Level | Chemistry | H432 | 146 | 146 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| OCR | A Level | Physics | H556 | 126 | 126 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| OCR | A Level | Biology | H420 | 144 | 144 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| OCR | A Level | Mathematics | H240 | 117 | 117 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| OCR | A Level | Business | H431 | 293 | 293 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| OCR | A Level | Economics | H460 | 251 | 251 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| OxfordAQA | IGCSE | Accounting | 9215 | 92 | 92 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| OxfordAQA | IGCSE | Business | 9225 | 113 | 113 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| OxfordAQA | IGCSE | Computer Science | 9210 | 136 | 136 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| OxfordAQA | IGCSE | Economics | 9214 | 53 | 53 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| OxfordAQA | IGCSE | Mathematics | 9260 | 104 | 104 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| OxfordAQA | IGCSE | Biology | 9201 | 95 | 95 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| OxfordAQA | IGCSE | Chemistry | 9202 | 114 | 114 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| OxfordAQA | IGCSE | Physics | 9203 | 149 | 149 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| OxfordAQA | IGCSE | English Language | 9270 | 47 | 47 / 0 | VERIFIED_COMPLETE (mixed) | 0 | None. |
| OxfordAQA | IGCSE | English Literature | 9275 | 35 | 35 / 0 | VERIFIED_COMPLETE (component-based) | 0 | None. |
| OxfordAQA | IGCSE | Geography | 9230 | 77 | 77 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| OxfordAQA | IGCSE | World History | 9245 | 59 | 59 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| OxfordAQA | IGCSE | Islamiyat | 9237 | 147 | 147 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| OxfordAQA | IGCSE | Pakistan Studies | 9236 | 51 | 51 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| OxfordAQA | IGCSE | Psychology | 9218 | 52 | 52 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| OxfordAQA | IGCSE | Sociology | 9292 | 47 | 47 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| OxfordAQA | IGCSE | Urdu Language | 9264 | 44 | 44 / 0 | VERIFIED_COMPLETE (linear) | 0 | None. |
| OxfordAQA | A Level | Accounting | 9615 | 62 | 62 / 0 | VERIFIED_COMPLETE (modular) | 0 | None. |
| OxfordAQA | A Level | Business | 9625 / 9725 | 110 | 110 / 0 | VERIFIED_COMPLETE (modular) | 0 | None. |
| OxfordAQA | A Level | Computer Science | 9645 | 232 | 232 / 0 | VERIFIED_COMPLETE (modular) | 0 | None. |
| OxfordAQA | A Level | Economics | 9640 | 167 | 167 / 0 | VERIFIED_COMPLETE (modular) | 0 | None. |
| OxfordAQA | A Level | Mathematics | 9660 | 161 | 161 / 0 | VERIFIED_COMPLETE (modular) | 0 | None. |
| OxfordAQA | A Level | Biology | 9610 | 133 | 133 / 0 | VERIFIED_COMPLETE (modular) | 0 | None. |
| OxfordAQA | A Level | Chemistry | 9620 | 340 | 340 / 0 | VERIFIED_COMPLETE (modular) | 0 | None. |
| OxfordAQA | A Level | Physics | 9630 | 269 | 269 / 0 | VERIFIED_COMPLETE (modular) | 0 | None. |
| OxfordAQA | A Level | English Language | 9670 | 37 | 37 / 0 | VERIFIED_COMPLETE (mixed) | 0 | None. |
| OxfordAQA | A Level | English Literature | 9675 | 53 | 53 / 0 | VERIFIED_COMPLETE (mixed) | 0 | None. |
| OxfordAQA | A Level | Geography | 9635 | 41 | 41 / 0 | VERIFIED_COMPLETE (modular) | 0 | None. |
| OxfordAQA | A Level | Psychology | 9685 | 44 | 44 / 0 | VERIFIED_COMPLETE (modular) | 0 | None. |
| OxfordAQA | A Level | Sociology | 9690 | 91 | 91 / 0 | VERIFIED_COMPLETE (modular) | 0 | None. |
