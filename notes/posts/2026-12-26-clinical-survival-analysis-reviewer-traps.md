---
slug: clinical-survival-analysis-reviewer-traps
date: 2026-12-26
category: Statistical Rigor
titleKo: 임상 생존분석 논문에서 리뷰어가 가장 자주 짚는 5가지 통계 함정
titleEn: Five Survival Analysis Traps Peer Reviewers Catch Immediately
summaryKo: Kaplan-Meier 곡선, Cox 비례위험 가정, 최적 컷오프 이분화, 경쟁위험(Competing Risk), 그리고 기술적 교란변수까지 임상·바이오마커 생존분석 논문의 핵심 방어 포인트를 정리했습니다.
summaryEn: From minimum-p cutoff dichotomization and unchecked Cox proportional-hazards assumptions to competing risks and specimen confounders — five recurring pitfalls in clinical survival manuscripts.
tags: [Clinical Biostatistics, Survival Analysis, Cox PH, Reviewer Defense]
---

임상 코호트 논문이나 종양 바이오마커(TCGA·병원 EMR) 논문에서 가장 빈번하게 등장하는 그림이 Kaplan-Meier(KM) 생존곡선과 Cox 회귀 표입니다. 동시에 **통계 리뷰어가 가장 빠르게 결함을 찾아내는 구간**이기도 합니다. 실제 출판·리비전 과정에서 반복적으로 지적되는 5가지 함정을 정리했습니다.

## 1. "최적 컷오프(Optimal Cutoff)"로 환자를 자르는 함정

연속형 유전자 발현량이나 위험 점수(risk score)를 `surv_cutpoint` 같은 도구로 **log-rank p값이 가장 작아지는 지점**에서 High/Low 두 군으로 나눈 뒤, 그 p값을 그대로 주 결과로 보고하는 경우가 매우 많습니다.

- **무엇이 문제인가**: 수많은 후보 임계값을 탐색해 가장 극단적인 분할을 고른 것이므로, 실제 1종 오류율이 0.05보다 훨씬 커집니다. 외부 코호트에서 재현되지 않는 대표적 원인입니다.
- **방어 기준**: 주 분석은 **연속형 변수 그대로 다변량 Cox 모형**에 넣고(예: 1-SD 증가당 HR과 95% CI), KM 곡선 시각화가 필요하면 사전지정 기준(중앙값 또는 삼분위/사분위)을 우선 제시합니다. 최적 컷오프는 독립 외부 검증 코호트에 고정 적용할 때만 의미를 갖습니다.

## 2. Cox 비례위험(Proportional Hazards, PH) 가정 미검정

Cox 회귀의 Hazard Ratio(HR)는 **"추적 기간 전체에 걸쳐 두 군의 위험비가 일정하다"**는 가정 위에서 성립합니다.

- KM 곡선이 초반에 붙어 있다가 후반에 벌어지거나, 반대로 중간에 **교차(crossing curves)**한다면 단일 HR은 임상적 의미를 왜곡합니다.
- **방어 기준**: `cox.zph()` 기반 **Schoenfeld residual 검정** 결과를 Supplementary에 반드시 수록하세요. PH 가정이 위배되면 시간 구간별 HR, 시간의존 Cox 모형, 또는 **RMST(Restricted Mean Survival Time)** 차이를 병기하는 것이 정석입니다.

## 3. Hazard Ratio를 "위험이 몇 배"로 오해하는 서술

`HR = 2.0`은 "사망 확률이 2배" 또는 "생존 기간이 절반"이라는 뜻이 아닙니다. 특정 시점까지 생존한 대상자에서 단위 시간당 사건이 발생할 **순간 위험률(hazard rate)의 비**입니다.

- 항상 HR과 함께 **95% 신뢰구간**, 그리고 임상적 직관을 돕는 **중앙 생존기간(median OS) 또는 1년·3년·5년 생존율**을 병기하면 리뷰어와 임상의 모두에게 설득력이 크게 올라갑니다.

## 4. 경쟁위험(Competing Risk) 무시

암 특이 생존(cancer-specific survival)이나 재발 누적발생률(CIF)을 볼 때, 다른 원인 사망(예: 고령 환자의 심혈관 사망)을 단순 중도절단(censoring)으로 처리하면 일반 KM 곡선은 **발생률을 체계적으로 과대추정**합니다.

- **방어 기준**: 경쟁 사건이 상당 비중 존재하면 **Cumulative Incidence Function(Aalen–Johansen)**과 **Fine–Gray subdistribution hazard model**(또는 cause-specific Cox와 병기)을 적용합니다.

## 5. 분자·임상·기술적 교란변수의 누락

실제 소아 고등급 신경교종 연구(*Cancers*, 2026)에서도 초기 모형에서 유의하게 보였던 면역 상태의 생존 이점(`adjusted HR 0.62`)이 **부검 검체(post-mortem specimen) 포함 여부와 RNA 라이브러리 차이를 추가 보정하자 `HR 0.76`으로 크게 약화**되었습니다.

> 생존분석에서 "유의한 바이오마커"를 찾는 것보다 어려운 일은, 그 신호가 **병기·치료·검체 채취 시점·라이브러리 배치의 대리변수(proxy)**가 아님을 증명하는 것입니다.

## 투고 전 빠른 점검표

- [ ] 주 분석에 연속형 Cox 모형(HR + 95% CI)이 포함되어 있는가?
- [ ] `Schoenfeld residual` PH 가정 검정 결과를 확인·보고했는가?
- [ ] KM 그림 아래에 **Number at risk** 표와 추적 중도절단 표시를 넣었는가?
- [ ] 핵심 임상 교란변수(연령, 병기, 치료, 검체/배치) 보정 전후 민감도 분석을 수행했는가?
- [ ] 외부 코호트 검증 또는 `REMARK` / `STROBE` 체크리스트를 준비했는가?

<!-- lang:en -->

Kaplan–Meier curves and Cox proportional-hazards tables are staples of clinical cohort and biomarker papers — and also the first places statistical reviewers look for methodological flaws. Below are five recurring traps that trigger major revisions or rejections.

## 1. Minimum-p ("Optimal Cutoff") Dichotomization

Splitting a continuous gene signature at whichever cutoff minimizes the log-rank `p`-value inflates Type I error and produces curves that fail external validation.

- **Defense**: Model the biomarker **continuously** in the primary multivariable Cox model (e.g., HR per 1-SD with 95% CI). Use pre-specified cutoffs (median or quantiles) for visual KM plots, and only lock a derived cutoff when evaluating an independent external cohort.

## 2. Skipping the Proportional-Hazards (PH) Assumption Check

A single Hazard Ratio assumes the relative hazard stays constant across follow-up. Crossing or late-diverging KM curves violate this assumption.

- **Defense**: Report `Schoenfeld residual` (`cox.zph`) diagnostics in Supplementary Information. When PH is violated, supplement with time-stratified HRs or **Restricted Mean Survival Time (RMST)** differences.

## 3. Misinterpreting Hazard Ratios as Relative Risk

`HR = 2.0` does not mean "twice the probability of death" or "half the survival time." Pair every adjusted HR and 95% CI with absolute landmarks such as median survival or 1-/3-/5-year survival rates.

## 4. Ignoring Competing Risks

When analyzing recurrence or disease-specific mortality, treating non-disease deaths as ordinary right-censoring overestimates cumulative incidence under standard Kaplan–Meier estimation. Use **Aalen–Johansen cumulative incidence** and **Fine–Gray / cause-specific** models when competing events are non-trivial.

## 5. Missing Clinical and Technical Confounders

In our pediatric diffuse high-grade glioma study (*Cancers*, 2026), an apparent survival advantage for Immune-high tumors (`adjusted HR 0.62`) attenuated meaningfully (`HR 0.76`) once post-mortem specimen inclusion and RNA library protocol were controlled.

> The hardest part of clinical survival modeling is rarely finding a `p < 0.05` biomarker — it is proving the signal is not a proxy for stage, treatment, specimen timing, or technical batch.
