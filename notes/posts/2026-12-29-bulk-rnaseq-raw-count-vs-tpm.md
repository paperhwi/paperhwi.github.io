---
slug: bulk-rnaseq-raw-count-vs-tpm
date: 2026-12-29
category: Bioinformatics
titleKo: 외주 Bulk RNA-seq 결과, 왜 TPM으로 DEG를 검정하면 안 되는가
titleEn: Why Bulk RNA-seq Differential Expression Starts with Raw Counts, Not TPM
summaryKo: 시퀀싱 업체에서 받은 TPM·FPKM 표로 바로 t-test를 돌리면 생기는 통계적 오류와, DESeq2·edgeR 기반으로 논문 투고 수준의 재분석을 수행하는 실무 체크리스트를 정리했습니다.
summaryEn: Why running differential expression tests on vendor-supplied TPM or FPKM tables breaks negative-binomial modeling — and how to audit outsourced bulk RNA-seq before submission.
tags: [Bulk RNA-seq, DESeq2, edgeR, Outsourced Reanalysis]
---

임상의나 웻랩 연구실에서 Bulk RNA-seq 외주를 맡기면 흔히 Excel 표(`TPM`, `FPKM`, `Fold Change`, `p-value`)와 HTML 요약 리포트를 받습니다. 그런데 논문을 쓰거나 리뷰어 리비전에 들어가면 가장 자주 막히는 지점이 바로 **정규화 값(`TPM`/`FPKM`)으로 차등발현(DEG)을 검정하려다 생기는 통계적 문제**입니다.

## 1. Raw count가 DEG 모형의 출발점인 이유

Bulk RNA-seq의 차등발현 검정은 두 그룹 평균을 단순히 빼는 계산이 아닙니다. 유전자마다 실제로 읽힌 횟수(**integer raw count**)와 표본 간 변동(dispersion)을 함께 모델링해, 관찰된 차이가 우연한 흔들림보다 큰지 판별하는 과정입니다.

- **정보량의 보존**: read가 3개 vs 6개 읽힌 유전자와 300개 vs 600개 읽힌 유전자는 둘 다 2배(log2FC = 1) 차이지만, 통계적 신뢰도는 하늘과 땅 차이입니다. Raw count는 이 관측 정밀도를 그대로 담고 있습니다.
- **평균-분산 관계(Mean-Variance Relationship)**: RNA-seq count 자료는 발현량이 커질수록 분산도 비선형으로 커지는 과분산(overdispersion) 구조를 따르므로, `DESeq2`와 `edgeR`는 **음이항 모형(Negative Binomial Model)**을 사용합니다.

## 2. 왜 TPM·FPKM을 DEG 입력으로 쓰면 안 되는가

`TPM`과 `FPKM`은 유전자 길이와 library size를 나눠 만든 상대 비율입니다. 같은 샘플 안에서 유전자끼리 발현 순위를 보거나 히트맵·탐색 그림을 그릴 때는 유용하지만, DEG 검정 입력으로는 치명적 결함이 생깁니다.

1. **원본 count 규모 소실**: 변환 과정에서 정수 count와 sequencing depth 정보가 사라져 음이항 모형의 분산 추정이 깨집니다.
2. **RNA 조성 편향(Composition Bias) 미해결**: 특정 고발현 유전자군(예: 종양 미세환경이나 분비 단백질 유전자)이 한 그룹에서 급증하면, 전체 합을 100만으로 맞추는 `TPM` 특성상 **실제로 변하지 않은 나머지 유전자들이 일제히 감소한 것처럼** 왜곡됩니다.

> `DESeq2`의 median-of-ratios size factor와 `edgeR`의 TMM normalization은 원본 count를 변형하는 대신 모형 내부의 **offset**으로 반영해 library 규모와 조성 차이를 동시에 보정합니다.

## 3. 외주 RNA-seq 결과 수령 직후 점검할 5가지

| 점검 항목 | 논문 투고 최소 기준 |
|---|---|
| 원본 파일 확보 | `FASTQ` 또는 유전자별 **integer raw count matrix** (Tximport `abundance` + `counts` + `length` 포함) |
| 참조 유전체·주석 | `GRCh38` 및 GENCODE/Ensembl 릴리스 버전 기록 (`GRCh37` 혼용 여부 확인) |
| 저발현 필터링 | 그룹 크기와 설계식(`design formula`)에 맞춘 사전 필터링 (`baseMean` 극저발현 노이즈 flags) |
| 다중검정·민감도 | `DESeq2` + `edgeR QL` 민감도 일치성 확인, `BH FDR q`와 `log2FC` shrinkage 병기 |
| 배치 교란 확인 | 시퀀싱 런·라이브러리 배치 × 실험군 교차표 및 PCA 확인 |

## 정리

`TPM`과 `VST`/`rlog` 같은 정규화 값은 시각화(히트맵, PCA, 상관분석)에 쓰고, **DEG 통계 검정은 반드시 raw count와 명시적 설계식에서 출발**해야 합니다. 외주 리포트에 `design formula`, 배치 보정, `padj` 기준이 빠져 있다면 논문 투고 전에 raw count 또는 `FASTQ`부터 재현 가능한 파이프라인(`nf-core/rnaseq` → `DESeq2`/`edgeR`)으로 다시 정리하는 것이 리비전 시간을 가장 크게 아끼는 길입니다.

<!-- lang:en -->

When wet-lab teams or clinicians outsource bulk RNA-seq, the deliverable is often an Excel spreadsheet packed with `TPM`, `FPKM`, fold changes, and nominal `p`-values. Yet one of the fastest ways to trigger a harsh statistical critique during peer review is treating normalized `TPM` or `FPKM` tables as inputs for differential expression (DEG) testing.

## 1. Why Integer Raw Counts Are Non-Negotiable for DEG

Differential expression in bulk RNA-seq is not a simple subtraction of group averages. It models both read abundance and biological dispersion across replicates:

- **Preserving precision**: A shift from 3 to 6 reads and a shift from 300 to 600 reads both produce a 2-fold change, yet their statistical certainty is completely different. Integer raw counts preserve that sampling precision.
- **Mean–variance structure**: RNA-seq counts exhibit overdispersion where variance scales nonlinearly with mean expression. `DESeq2` and `edgeR` explicitly model this structure via negative binomial generalized linear models.

## 2. What Breaks When You Feed TPM or FPKM into DEG Tests

`TPM` and `FPKM` are useful for descriptive tables or within-sample comparisons, but they introduce two core failures in statistical testing:

1. **Loss of count scale**: Converting counts to relative proportions discards library depth information required to estimate dispersion accurately.
2. **RNA composition bias**: Because `TPM` values sum to one million per sample, a large expansion of highly expressed genes in one condition artificially depresses the relative `TPM` of unchanged genes.

> Rather than rescaling counts before testing, `DESeq2` (median-of-ratios) and `edgeR` (TMM) incorporate normalization as a model **offset**, correcting library size and composition simultaneously without distorting count variance.

## 3. Five-Point Audit Checklist for Outsourced RNA-seq

| Audit Item | Publication-Ready Standard |
|---|---|
| Source Files | Retain raw `FASTQ` or integer raw count matrix (or `tximport` counts + lengths) |
| Reference Build | Record exact genome & annotation release (e.g., `GRCh38` + GENCODE version) |
| Pre-Filtering | Filter low-count genes before testing according to design group size; flag low-`baseMean` hits |
| Sensitivity & FDR | Confirm concordance between `DESeq2` and `edgeR QL`; report `BH q` and shrunk `log2FC` |
| Batch Auditing | Check sequencing batch × condition cross-tabulation and PCA before interpreting DEGs |

## Bottom Line

Keep normalized values (`TPM`, `VST`) for visualization and exploration, and always anchor differential expression in raw integer counts, an explicit `design formula`, and a reproducible pipeline (`nf-core/rnaseq` → `DESeq2`/`edgeR`).
