---
slug: pediatric-hgg-hr-confounding
date: 2026-12-29
category: Statistical Rigor
titleKo: 소아 뇌종양 343례 생존분석에서 HR 0.62가 0.76으로 바뀐 이유
titleEn: Why an Adjusted HR of 0.62 Attenuated to 0.76 in 343 Pediatric High-Grade Gliomas
summaryKo: 출판된 Cancers(2026) 논문의 생존분석 비하인드: 생물학적 면역 상태는 견고했지만, 부검 검체와 RNA 라이브러리를 보정하자 예후 신호가 약화된 과정과 민감도 감사의 원칙을 정리했습니다.
summaryEn: Behind our published Cancers (2026) study: why transcriptomic immune states remained biologically robust while the survival hazard ratio attenuated from 0.62 to 0.76 after accounting for autopsy specimens and RNA-library preparation.
tags: [Survival Analysis, Neuro-Oncology, Sensitivity Audit, Cancers 2026]
---

공공 코호트 RNA-seq 데이터로 생존분석을 돌리다 보면, 분석가라면 누구나 한 번쯤 겪는 유혹의 순간이 옵니다. 주 모형(primary Cox model)에서 **`HR = 0.62 (95% CI 0.42–0.91, P = 0.016)`**처럼 깔끔하고 유의한 숫자가 나온 바로 그 순간입니다.

분자 아형, 진단 시 연령, 성별까지 모두 보정했는데도 사망 위험이 38% 낮게 나왔다면, 보통은 여기서 분석을 닫고 *"면역 침윤이 높은 종양은 독립적 양호 예후 인자"*라는 강렬한 결론을 쓰고 싶어집니다.

하지만 2026년 11월 *Cancers*에 출판한 소아 미만성 고등급 신경교종(pediatric diffuse high-grade glioma, pHGG) 연구([doi:10.3390/cancers18223680](https://doi.org/10.3390/cancers18223680))에서 저희가 민감도 분석(sensitivity analysis)을 한 겹씩 열어 보았을 때, 숫자는 전혀 다른 이야기를 들려주었습니다.

![Survival sensitivity analysis across technical confounders in Chung, Kim & Cho, Cancers 2026](../assets/img/notes/2026-12-29-phgg-confounding-figure.png)

## 1. 생물학적 면역 연속체 자체는 진짜였다

OpenPedCan v15에서 비적격 검체(비-HGG 및 메틸화 기반 PXA 등 6례)를 엄격히 제외한 최종 코호트는 **343례**였습니다. 46개 면역 특성 행렬 위에서 합의 클러스터링을 수행한 결과, 소아 미만성 고등급 신경교종은 세 가지 순서형 면역 상태(ordered transcriptomic continuum)로 안정적으로 나뉘었습니다.

- **Immune-high**: 122례 (35.6%)
- **Immune-intermediate**: 144례 (42.0%)
- **Immune-low**: 77례 (22.4%)

이 구분이 단순한 노이즈가 아니라는 근거는 여러 독립 축에서 일관되게 확인되었습니다.

- Immune-high 대 Immune-low 상위 300개 차등발현 유전자 중 **98.0% (294/300)**가 실제 소아 교종 단일세포 데이터(`GSE227983`, 18,619개 면역세포)에서 면역세포 발현 유전자로 확인되었습니다 (permutation `P = 0.005`).
- 독립 단일세포 코호트(ScPCA)에 bulk 축을 투영했을 때도 단일세포 면역세포 비율과 강한 양의 상관을 보였습니다 (`Spearman ρ = 0.78`, `P = 3.0 × 10⁻⁴`).
- 순차 PERMANOVA 기준, 분자 진단 아형이 면역 변동의 약 **6.1%**, 해부학적 종양 위치가 약 **1.0%**를 설명했습니다.

여기까지는 생물학적으로 매우 견고한 결과였습니다. 문제는 그 다음, **"이 면역 상태가 환자의 생존을 독립적으로 예측하는가?"**라는 임상적 질문이었습니다.

## 2. 기술적 교란변수를 한 겹씩 벗겨냈을 때 벌어진 일

생존 추적이 가능한 **245례(사망 206건)**에서 분자 아형·연령·성별을 보정한 주 Cox 모형은 분명히 통계적으로 유의했습니다(`HR 0.62`, `95% CI 0.42–0.91`, `P = 0.016`). 그런데 공공 소아 뇌종양 코호트에는 연구자들이 자주 놓치는 두 가지 현실적 교란변수가 숨어 있습니다.

1. **부검 검체(post-mortem / autopsy specimens)의 혼입**: 특히 미만성 정중교종(DMG) 등에서는 진단 당시 생검이 어려워 사망 후 부검 시 채취된 검체가 상당수 포함됩니다. 부검 검체는 생존 기간 자체와 구조적으로 얽혀 있을 뿐 아니라, 사후 조직 변화와 말기 치료 이력이 전사체에 반영됩니다.
2. **RNA 라이브러리 제작 방식의 혼재**: 다기관 컨소시엄 데이터는 poly-A stranded, ribo-depleted 등 서로 다른 라이브러리 프로토콜이 섞여 있으며, 라이브러리 차이는 면역 유전자군의 정량 스케일에도 영향을 줍니다.

실제로 이 변수들을 하나씩 통제해 본 결과는 다음과 같았습니다.

| 민감도 분석 모형 (Immune-high vs. Immune-low) | n / 사망 | Adjusted HR (95% CI) | P |
|---|---|---|---|
| Primary Cox model (분자 아형·연령·성별 보정) | 245 / 206 | **0.62 (0.42–0.91)** | **0.016** |
| + RNA 라이브러리 보정 | 245 / 206 | 0.64 (0.41–0.98) | 0.042 |
| + 부검 여부(autopsy status) 보정 | 245 / 206 | 0.66 (0.45–0.98) | 0.042 |
| 검체 채취 시점 지연 진입(delayed entry) 반영 | 187 / 150 | 0.68 (0.41–1.10) | 0.117 |
| 부검 검체 제외 (비부검 코호트) | 189 / 150 | 0.71 (0.44–1.14) | 0.157 |
| **부검 제외 + RNA 라이브러리 동시 보정** | **189 / 150** | **0.76 (0.45–1.29)** | **0.308** |

> 생물학적 방향성(`HR < 1`)은 일관되게 유지되었지만, 부검 검체를 제외하고 라이브러리 차이까지 함께 보정하자 효과 크기는 **0.62에서 0.76**으로 약화되고 95% 신뢰구간이 1.0을 넓게 포함(`0.45–1.29`, `P = 0.308`)했습니다.

## 3. 우리가 '약화된 숫자'를 숨기지 않고 초록에 그대로 쓴 이유

논문을 다듬는 과정에서 유혹이 없었던 것은 아닙니다. 주 모형(`P = 0.016`)만 본문에 강조하고 민감도 결과는 보충 표 구석에 묻어 둘 수도 있었습니다.

그러나 그렇게 쓰면 두 가지가 무너집니다. 첫째, 후속 임상 연구자가 균일한 진단 시점 생검 코호트에서 재현을 시도할 때 실패할 가능성이 높아집니다. 둘째, 심사위원이나 통계에 밝은 임상의가 OpenPedCan 코호트의 부검 검체 비중을 아는 순간 논문 전체의 신뢰가 흔들립니다.

그래서 저희는 **초록과 결론에서부터 이 약화를 정면으로 명시**했습니다. 소아 미만성 고등급 신경교종의 면역 미세환경은 분자 진단에 의해 조절되는 뚜렷한 연속체를 이루지만, 이를 임상 예후 바이오마커로 활용하려면 균일하게 처리된 진단 시점 조직에서의 전향적 검증이 필수적이라는 절제된 결론을 내렸습니다.

## 4. 공공 오믹스 생존분석에서 반드시 먼저 확인할 4가지

임상·오믹스 데이터를 다룰 때 제가 모든 프로젝트에서 사전에 체크하는 최소 감사 항목입니다.

1. **검체 채취 시점과 위험 집합(risk set)**: 진단 시점 조직인지, 재발·부검 조직이 섞여 있는지 확인하고 delayed entry와 비부검 하위군 민감도를 함께 돌립니다.
2. **라이브러리·플랫폼 교란**: 다기관 RNA-seq에서는 RNA-library protocol을 공변량 및 층화(stratification) 변수로 모두 점검합니다.
3. **표준화·클러스터링 민감도**: 입력 코호트를 정제한 뒤 feature를 재표준화해도 라벨이 유지되는지(본 연구에서는 334/343 = 97.4%, ARI 0.915) 수치로 검증합니다.
4. **결측치의 정보성(informative missingness)**: 생존 정보가 빠진 환자가 특정 아형에 편중되지 않았는지 IPW(inverse probability weighting) 등으로 점검합니다.

좋은 통계 분석은 가장 예쁜 p-value를 골라내는 일이 아니라, **내 결론이 어떤 가정 위에서 버티고 어디서 무너지는지 끝까지 확인해 주는 일**이라고 생각합니다.

---

*원문: Suhmi Chung, Jong Hwi Kim, Young Hyun Cho. "Transcriptomic Immune States and Survival in Pediatric Diffuse High-Grade Gliomas." Cancers 2026, 18(22), 3680 ([DOI ↗](https://doi.org/10.3390/cancers18223680) · [재현 코드 GitHub ↗](https://github.com/paperhwi/pediatric_glioma_immuneprofiling)).*

<!-- lang:en -->

Every analyst working with public clinical RNA-seq cohorts eventually faces the same quiet temptation. You fit your prespecified primary Cox model — already adjusted for molecular subgroup, age at diagnosis, and sex — and out comes a clean, publishable number: **`HR = 0.62` (95% CI `0.42–0.91`, `P = 0.016`)**.

A 38% reduction in hazard for Immune-high tumors looks ready for a bold headline. Yet in our *Cancers* (2026) study of pediatric diffuse high-grade gliomas ([doi:10.3390/cancers18223680](https://doi.org/10.3390/cancers18223680)), peeling back the cohort's technical layers told a far more nuanced — and ultimately more honest — story.

![Survival sensitivity analysis across technical confounders in Chung, Kim & Cho, Cancers 2026](../assets/img/notes/2026-12-29-phgg-confounding-figure.png)

## 1. The Biological Immune Continuum Was Unambiguously Real

After excluding six non-eligible specimens from OpenPedCan v15, our final cohort comprised **343 pediatric-type diffuse high-grade gliomas**. Consensus clustering across 46 immune features resolved an ordered three-state continuum:

- **Immune-high**: 122 tumors (35.6%)
- **Immune-intermediate**: 144 tumors (42.0%)
- **Immune-low**: 77 tumors (22.4%)

Independent external checks confirmed that this axis reflects genuine immune biology rather than clustering noise:

- **98.0% (294/300)** of the top Immune-high vs. Immune-low differentially expressed genes mapped to immune-cell expression in external single-cell glioma data (`GSE227983`, 18,619 annotated immune cells; permutation `P = 0.005`).
- Projecting the bulk axis onto independent single-cell ScPCA donors yielded strong concordance with single-cell immune-cell fraction (`Spearman ρ = 0.78`, `P = 3.0 × 10⁻⁴`).
- Molecular subgroup accounted for ~**6.1%** and tumor location ~**1.0%** of immune-feature variance.

The biology stood firm. The harder question was whether that immune gradient independently predicted survival.

## 2. What Happened When We Audited Technical Confounders

Among the **245 survival-evaluable participants (206 deaths)**, the primary adjusted Cox model yielded `HR = 0.62 (0.42–0.91; P = 0.016)`. However, multi-institutional pediatric glioma cohorts carry two major structural confounders:

1. **Post-mortem (autopsy) specimen inclusion**: Particularly in diffuse midline gliomas, biopsies at diagnosis are frequently unavailable, introducing autopsy tissues tied structurally to mortality timing and end-stage biology.
2. **RNA-library protocol heterogeneity**: Mixing poly-A stranded and ribo-depleted libraries shifts immune-transcript quantification across subgroups.

Stepwise sensitivity auditing revealed progressive attenuation toward the null:

| Sensitivity Model (Immune-high vs. Immune-low) | n / deaths | Adjusted HR (95% CI) | P |
|---|---|---|---|
| Primary Cox model (subtype, age & sex adjusted) | 245 / 206 | **0.62 (0.42–0.91)** | **0.016** |
| + RNA-library adjustment | 245 / 206 | 0.64 (0.41–0.98) | 0.042 |
| + Autopsy-status adjustment | 245 / 206 | 0.66 (0.45–0.98) | 0.042 |
| Delayed entry at specimen collection | 187 / 150 | 0.68 (0.41–1.10) | 0.117 |
| Autopsy specimens excluded | 189 / 150 | 0.71 (0.44–1.14) | 0.157 |
| **Autopsy excluded + RNA-library adjustment** | **189 / 150** | **0.76 (0.45–1.29)** | **0.308** |

> Although the directional trend (`HR < 1`) persisted across every specification, excluding autopsy specimens and adjusting for RNA-library protocol together attenuated the hazard ratio from **0.62 to 0.76** (`95% CI 0.45–1.29`, `P = 0.308`).

## 3. Why We Reported the Attenuation Front and Center

Burying a negative sensitivity model in a supplement is easy, but costly. Overstating a confounded survival signature sets prospective clinical cohorts up for replication failure and erodes trust with reviewers who know the structure of public pediatric neuro-oncology datasets.

Reporting both the robust immune continuum and the exact sensitivity boundaries allowed our manuscript to land cleanly on an honest conclusion: transcriptomic immune states in pediatric diffuse HGG are real and diagnosis-modulated, but clinical prognostication requires prospective validation on uniformly processed diagnostic tissue.

## 4. Four Checks I Enforce Before Claiming Prognostic Value

1. **Specimen timing & risk sets**: Verify whether diagnostic, recurrent, and post-mortem tissues are mixed; test delayed-entry and non-autopsy subsets explicitly.
2. **Library & platform confounding**: Test both covariate adjustment and stratification by RNA-library protocol.
3. **Standardization & label stability**: Confirm that re-standardizing features after final eligibility exclusions preserves assignments (`334/343 = 97.4%`, `ARI = 0.915` here).
4. **Informative missingness**: Audit whether missing survival records cluster inside specific molecular subgroups using inverse probability weighting (IPW).

Good biostatistics is not the craft of selecting the most flattering p-value — it is mapping the exact boundary where a claim holds and where it bends.

---

*Original article: Suhmi Chung, Jong Hwi Kim, Young Hyun Cho. "Transcriptomic Immune States and Survival in Pediatric Diffuse High-Grade Gliomas." Cancers 2026, 18(22), 3680 ([DOI ↗](https://doi.org/10.3390/cancers18223680) · [GitHub Code ↗](https://github.com/paperhwi/pediatric_glioma_immuneprofiling)).*
