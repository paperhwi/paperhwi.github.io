---
slug: omics-reviewer-defense-15-checks
date: 2026-12-20
category: Research Notes
titleKo: 오믹스·임상 논문 투고 전, 리뷰어 리젝을 막는 15가지 사전 감사 포인트
titleEn: 15 Pre-Submission Audit Checks to Defend Clinical & Omics Manuscripts
summaryKo: 표본 수 산정, 다중검정, 배치 교락, 외부 검증, 본문-표 수치 일치까지 실제 리뷰어 코멘트에서 반복되는 15개 크리틱과 투고 전 방어 전략을 요약했습니다.
summaryEn: A field-tested summary of the 15 recurring statistical, omics, and reproducibility objections raised by journal reviewers — paired with an interactive pre-submission checklist.
tags: [Peer Review, Reproducibility, STROBE, REMARK, MediBioDraft]
---

좋은 데이터와 흥미로운 가설을 갖고도 저널 1차 심사에서 Reject 또는 가혹한 Major Revision을 받는 논문을 들여다보면, 대개 생물학 자체가 틀린 경우보다 **분석 설계·보고 투명성·재현성 누락**이 원인인 경우가 훨씬 많습니다.

실제 의생명·오믹스 논문 작성과 MediBioDraft 표준 워크플로우 운영 과정에서 정리한 **리뷰어 단골 지적 15가지**를 4개 영역으로 압축해 정리했습니다. 직접 항목별로 체크하고 PDF로 저장하고 싶다면 [인터랙티브 리뷰어 방어 체크리스트](/consulting/checklist/)를 바로 사용하실 수 있습니다.

## 1. 설계 · 교란 · 표본수 (가장 먼저 보는 4가지)

1. **표본 크기 산정 근거 부재**: 사전 산정 근거가 없다면 무의미한 사후 검정력(post-hoc power) 대신 편의표본임을 솔직히 밝히고 한계로 기술합니다.
2. **교란변수 보정 불충분**: 단변량 `p < 0.05` 기준이 아니라 임상적 사전 지식과 인과 구조(DAG)로 보정 변수를 선정합니다.
3. **결측치 처리 불명확**: 변수별 결측 비율표, 대체 방식(예: `MICE`), 그리고 complete-case 민감도 분석을 함께 제시합니다.
4. **배치효과 미검토**: 배치 × 실험군 교차표와 보정 전후 PCA를 Supplementary에 포함합니다.

## 2. 통계 검정 · 모형 가정 (리비전 단골 4가지)

5. **다중검정 보정 누락**: 전체 검정 수(`m`), 보정 방법(`BH FDR`), exact `p`와 `q`를 빠짐없이 보고합니다.
6. **Cox 비례위험 가정 미검정**: `Schoenfeld residual` 결과를 확인하고, 위배 시 시간의존 Cox나 RMST를 보완합니다.
7. **자의적 컷오프 선택**: 주 분석은 연속형으로, 이분화는 사전지정 기준(중앙값 등)으로 수행합니다.
8. **관찰연구에서의 과도한 인과 표현**: `caused` · `proved` 대신 `associated with`로 원고 전체의 동사를 통일합니다.

## 3. 검증 · 해석의 정직성 (임팩트 저널 핵심 3가지)

9. **검증 코호트 부재**: 최소한 TCGA·GEO 등 독립 공개 코호트 재현을 시도하고, 불가하면 외부 타당도 한계를 명시합니다.
10. **기능적 검증 부재 방어**: wet-lab 검증이 없다면 직교 근거(단백질·약물 스크리닝·외부 코호트)를 보강하고 주장 수위를 가설 단계로 정확히 맞춥니다.
11. **형식적인 제한점(Limitations)**: 단순히 "소표본·후향적"을 나열하지 않고, 각 한계가 결론의 방향에 어떤 편향을 줄 수 있는지 구체적으로 씁니다.

## 4. 재현성 · 수치 일관성 (신뢰도를 결정하는 4가지)

12. **본문·표·그림 수치 불일치**: 초록, Results, Table, Figure의 숫자가 하나라도 어긋나면 리뷰어 신뢰도가 급락합니다. 최종 CSV 기준 자동 교차검증을 실행합니다.
13. **그림 통계 표기 누락**: 모든 캡션에 표본 단위 `n`, 오차막대 정의(`SD`/`SEM`/`CI`), 검정법, 보정 규칙을 적습니다.
14. **코드·데이터 접근 불가**: 투고 전 GitHub 저장소, Zenodo DOI, GEO/SRA 접근번호(비공개 리뷰어 토큰)를 준비합니다.
15. **소프트웨어·참조 버전 누락**: 핵심 패키지 버전(`sessionInfo()` / `pip freeze`), 참조 유전체·주석 버전, random seed를 기록합니다.

---

> 투고 직전 10분만 투자해 [MediBioDraft 무료 인터랙티브 체크리스트 (25항목)](/consulting/checklist/)로 원고를 점검해 보세요. 브라우저에서 체크 상태가 자동 저장되며 그대로 PDF로 출력할 수 있습니다.

<!-- lang:en -->

Most rejections and punishing major revisions in clinical and omics journals do not happen because the underlying biology is uninteresting. They happen because avoidable gaps in study design, statistical assumptions, or reproducibility give reviewers an easy reason to distrust the numbers.

Below are the **15 most frequent reviewer objections** distilled into four checkpoints. You can score your manuscript interactively and export a PDF copy using the [MediBioDraft Interactive Reviewer Defense Checklist](/consulting/checklist/).

## 1. Design, Confounding & Sample Size

1. **Missing sample size rationale**: State a priori power assumptions or honestly acknowledge convenience sampling instead of reporting invalid post-hoc power.
2. **Insufficient confounder adjustment**: Justify covariates through clinical knowledge and DAGs rather than univariate `p < 0.05` screening.
3. **Opaque missing-data handling**: Report variable-level missingness, imputation method (e.g., `MICE`), and a complete-case sensitivity check.
4. **Unchecked batch confounding**: Show a batch-by-group table and pre/post-correction PCA in Supplementary Information.

## 2. Statistical Testing & Model Assumptions

5. **Missing multiple-testing correction**: Always pair exact `p`, `BH q`, and pre-specified family size `m`.
6. **Unchecked Cox PH assumption**: Document `Schoenfeld residual` tests and provide time-varying Cox or RMST if curves cross.
7. **Post-hoc optimal cutoffs**: Anchor primary analysis in continuous modeling and pre-specified cutoffs.
8. **Causal overstatement**: Replace causal verbs with `"associated with"` throughout observational studies.

## 3. Validation & Calibrated Interpretation

9. **No external validation**: Test generalization in public cohorts (TCGA/GEO) whenever feasible; otherwise qualify external validity clearly.
10. **Unvalidated mechanistic leaps**: Distinguish transcript signatures from functional pathology, pairing dry-lab findings with orthogonal evidence or explicit hypothesis framing.
11. **Generic Limitations**: Explain not only *what* is limited, but the *direction of potential bias* on your primary conclusions.

## 4. Reproducibility & Internal Consistency

12. **Text–table–figure mismatches**: Cross-check every prose number programmatically against final CSV outputs before submission.
13. **Incomplete figure legends**: Define biological `n`, error bars (`SD`/`SEM`/`CI`), exact statistical test, and FDR rules on every panel.
14. **Unavailable code or data**: Prepare a clean GitHub repository, Zenodo archive DOI, and GEO/SRA reviewer token before submitting.
15. **Missing software & reference versions**: Record exact package versions (`sessionInfo()`/`pip freeze`), genome/GTF builds, and random seeds.

---

> Ready to score your draft? Open the [free 25-point interactive checklist](/consulting/checklist/) to audit your manuscript in the browser and export a clean PDF summary.
