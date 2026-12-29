---
slug: wet-and-dry-biology
date: 2026-12-28
category: Essay
titleKo: 실험대와 터미널을 함께 오가는 이유
titleEn: Why I Work Across Both the Wet Bench and the Terminal
summaryKo: 직접 조직을 해리하고 세포를 정렬해 본 경험이 어떻게 단일세포 분석과 통계 모델링의 잘못된 가정을 걸러내는지 정리한 기록입니다.
summaryEn: How hands-on experience with tissue dissociation, sorting, and primary culture exposes hidden assumptions in single-cell and multi-omics pipelines.
tags: [Wet-Dry, Single-Cell, Research Craft]
---

생물정보학 파이프라인이 점점 정교해질수록, 데이터 매트릭스만 들여다보며 결론을 내리려는 유혹도 커집니다. `.h5ad`나 count matrix는 깔끔한 행렬처럼 보이지만, 그 숫자 하나하나의 뒤에는 효소 처리 시간, 세포 생존율, 정렬 게이팅, 라이브러리 포화도 같은 물리적 현실이 숨어 있습니다.

## 행렬 밖에서 시작되는 생물학적 신호와 노이즈

직접 마우스 조직을 해리하고 유세포 분석기(FACS) 앞에서 게이팅을 잡아 본 연구자라면, 데이터 속의 이상한 클러스터나 발현 차이를 볼 때 가장 먼저 떠오르는 질문이 달라집니다.

- 이 발현 차이는 정말 생물학적 상태 변화인가, 아니면 효소 해리 스트레스와 ambient RNA가 만든 흔적인가?
- 서로 다른 날짜에 제작된 단일 라이브러리(n = 1/group)의 차이를 조건 효과라고 부를 수 있는가?
- FACS에서 보이지 않던 표면 단백질 신호가 mRNA와 어긋날 때, 전사 단계 문제인지 번역 이후·시료 처리 단계 문제인지 어떻게 가를 것인가?

> 계산 모델은 데이터 안에 존재하는 패턴을 놀랍도록 잘 찾아냅니다. 그러나 그 패턴이 **생물학인지, 실험 아티팩트인지**를 구분하는 감각은 대개 실험대 위에서 길러집니다.

## 반대로, 계산이 실험 설계를 바꾸는 순간

물론 일방통행은 아닙니다. 전산 분석과 통계적 사고를 깊게 파고들면, 다음 주에 수행할 wet-lab 실험의 설계 자체가 바뀝니다.

1. **교란변수 분리(Confounder control)**: 배치와 조건이 겹치지 않도록 시료 처리 순서를 먼저 설계합니다.
2. **정량 동적 범위 확인**: qPCR 곡선이나 ELISA/LC-MS 농도가 정량 한계(`LLOQ`–`ULOQ`) 안에 들어오는지 미리 점검합니다.
3. **판별 가능한 대조군 설계**: 단순히 "차이가 나는가"보다 두 경쟁 가설을 한 번에 갈라낼 수 있는 positive/negative control을 우선 배치합니다.

## 이 공간에 남기고 싶은 기록들

앞으로 이곳 `Notes`에는 논문의 정제된 문장 뒤에 남아 있는 고민들 — 실험과 계산 사이에서 마주친 함정, 새로 읽은 바이오 AI 논문과 벤치마크에 대한 단상, 통계적 해석의 경계선에 관한 메모를 꾸준히 정리해 두려 합니다.

<!-- lang:en -->

As bioinformatics pipelines grow more automated, it becomes tempting to treat an `.h5ad` object or a count matrix as a self-contained reality. Yet behind every tidy matrix lies physical biology: enzymatic digestion timing, cell viability, FACS gating boundaries, and library saturation.

## Where Biological Signal Meets Experimental Artifact

Once you have dissociated primary murine tissue by hand and sat in front of a cell sorter, you ask a different set of first questions whenever a dramatic cluster or fold-change appears on screen:

- Is this transcriptional shift genuine biology, or an imprint of dissociation stress and ambient RNA?
- Are condition and batch completely confounded (`n = 1` library per group), making cell-level p-values purely descriptive?
- When surface protein readouts diverge from mRNA abundance, did the divergence happen at transcription, splicing, post-translational trafficking, or sample handling?

> Computational models are remarkably good at finding structure in numbers. Knowing whether that structure reflects **biology or an experimental artifact** is a discipline forged at the bench.

## How Computation Reshapes Wet-Lab Design

The traffic runs both ways. Working deeply in statistics and generative modeling changes how I design next week's bench experiment:

1. **Breaking confounders upstream**: structuring sample processing so technical batches do not collapse onto biological groups.
2. **Respecting dynamic range**: checking `LLOQ`–`ULOQ` bounds and curve saturation before treating fold-changes as quantitative.
3. **Designing discriminating controls**: prioritizing perturbations and rescue controls that cleanly separate competing mechanisms rather than merely confirming correlation.

## What This Notebook Is For

This `Notes` section is my working space for thoughts that rarely fit inside the formal prose of a manuscript — pitfalls encountered between wet and dry workflows, critical notes on biomedical AI benchmarks, and reflections on statistical honesty in modern omics.
