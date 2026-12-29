---
slug: small-n-omics-discipline
date: 2026-12-15
category: Statistical Rigor
titleKo: 소표본 오믹스에서의 통계적 규율: 세포 수는 표본 수가 아니다
titleEn: Statistical Discipline in Small-n Omics: Replicates Are Not Cells
summaryKo: 단일세포 및 다장기 소표본 오믹스 분석에서 반복해서 마주치는 5가지 통계적 함정과, 이를 피하기 위한 감사 체크리스트를 정리했습니다.
summaryEn: Five recurring statistical pitfalls in small-n single-cell and multi-organ omics — and the concrete auditing checklist I enforce before drafting any claim.
tags: [Biostatistics, Multi-Omics, Reproducibility]
---

오믹스 데이터 분석을 오래 하다 보면 가장 자주 부딪히는 문제는 알고리즘의 복잡도가 아니라 **표본 단위(unit of analysis)의 혼동**입니다. 수천 개의 세포나 수만 개의 유전자가 표에 찍혀 있으면, 직관적으로 "데이터가 크다"고 착각하기 쉽습니다.

## 1. 세포 수(cells)와 개체 수(biological replicates)의 구분

단일세포 RNA-seq에서 그룹당 1마리(`n = 1/group`)의 마우스에서 5,000개씩 세포를 얻었을 때, 세포 단위 Wilcoxon 검정을 돌리면 수많은 유전자가 `q < 1e-50`으로 쏟아집니다. 하지만 이 값은 **라이브러리 내부의 기술적·세포 간 차이를 요약한 기술통계**일 뿐, 생물학적 조건 차이에 대한 개체 수준 추론이 아닙니다.

## 2. 다중검정과 사후 분모(post-selection denominator) 금지

- 명목 `p < 0.05`이지만 `BH q >= 0.05`인 경로·상관관계를 "유의하다"거나 "확인되었다"고 쓰지 않습니다.
- 이미 관찰된 overlap 기준으로 필터링한 좁은 집합 위에서 BH 보정을 다시 계산하는 대신, 사전에 정의한 전체 적격 우주(`m`) 위에서 보정하고 `p`, `q`, `m`을 함께 보고합니다.

## 3. 정량 하한(LLOQ)뿐 아니라 상한(ULOQ)까지 감사하기

표적 대사체학이나 ELISA 분석에서는 흔히 `< LOD`만 걸러내지만, 고농도 영역의 **`> ULOQ` 포화**를 놓치면 정량 fold-change가 크게 왜곡됩니다. 결측이나 미검출 값을 무심코 `0`으로 치환해 그래프를 그리는 습관도 `ND`, `NA`, `> ULOQ`의 명시적 표기로 대체해야 합니다.

## 4. 방법론 민감도와 투명한 한계 보고

| 점검 항목 | 최소 기준 |
|---|---|
| 차등발현 민감도 | 주 모형(`DESeq2`) + 보조 모형(`edgeR QL`) 히트 수 및 전사체 `log2FC` Spearman 일치도 병기 |
| 저발현 유전자 플래그 | `baseMean`이 극도로 낮은 유전자의 큰 `log2FC`는 생물학적 효과처럼 강조하지 않음 |
| 교차 장기 비교 | 서로 다른 개체 부분집합을 비교하지 않고 정확히 겹치는 공통 표본(`common n`)에서 검증 |
| 약한 검증 패널 | 기대와 다르거나 약한 외부 검증 패널을 숨기지 않고 제한점으로 명시 |

결국 좋은 분석은 숫자를 화려하게 포장하는 작업이 아니라, **어디까지 말할 수 있고 어디서 멈춰야 하는지 경계를 선명하게 긋는 작업**이라고 믿습니다.

<!-- lang:en -->

After auditing dozens of omics projects, I have found that the most dangerous mistakes rarely come from exotic algorithms. They come from confusing the **unit of analysis**. When a table contains 10,000 cells or 20,000 genes, our intuition whispers that the sample size is large.

## 1. Cells Are Not Biological Replicates

If a single-cell dataset contains 5,000 cells from one animal per group (`n = 1/group`), running a cell-level Wilcoxon test will happily return hundreds of genes with `q < 1e-50`. Those values describe within-library transcriptional structure; they do **not** constitute animal-level inference about a biological condition.

## 2. Multiple Testing Without Post-Selection Shrinkage

- Never label a pathway or correlation as "confirmed" or "significant" based on nominal `p < 0.05` when `BH q >= 0.05`.
- Always report exact `p`, `BH q`, and the pre-specified family size `m` — never recompute FDR over a post-hoc filtered subset.

## 3. Audit Both Ends of the Analytical Range (`LLOQ` and `ULOQ`)

In targeted metabolomics or immunoassays, checking only `< LOD` is half the job. Samples saturating above **`> ULOQ`** invalidate quantitative fold changes just as surely as undetected lows. Equally important: never silently substitute `0` for `NaN` or `0/0` reads on a figure; render explicit `ND`, `NA`, or `> ULOQ` markers.

## 4. Sensitivity Concordance and Radical Transparency

| Audit Gate | Minimum Standard |
|---|---|
| DE Sensitivity | Report primary (`DESeq2`) and sensitivity (`edgeR QL`) counts alongside transcriptome-wide `log2FC` Spearman concordance |
| Low-Count Guard | Flag low-`baseMean` genes with inflated `log2FC` instead of plotting noise as biology |
| Exact Sample Overlap | Compare competing organ models only on the exact shared intersection (`common n`) |
| Contradicting Panels | Display weak or negative validation panels openly rather than pruning them |

Good computational biology is less about maximizing positive hits than about drawing an honest, razor-sharp boundary around what the data can actually support.
