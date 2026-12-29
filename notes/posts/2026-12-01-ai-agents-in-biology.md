---
slug: ai-agents-in-biology
date: 2026-12-01
category: Biology × AI
titleKo: 바이오 연구에서의 AI 에이전트: 파이프라인은 가속하되 판단은 위임하지 않기
titleEn: AI Agents in Biomedical Research: Accelerating Pipelines Without Outsourcing Judgment
summaryKo: 코딩 에이전트와 생의학 DB 연동(MCP)이 연구 워크플로우를 어떻게 바꾸고 있으며, 인간 연구자가 끝까지 붙잡아야 할 검증 원칙은 무엇인지 정리했습니다.
summaryEn: How coding agents and MCP-connected biomedical databases reshape day-to-day bioinformatics — and where human scientific judgment must stay strictly in the loop.
tags: [AI Agents, Bioinformatics, Workflow]
---

최근 1년 사이 바이오인포매틱스 작업 방식은 눈에 띄게 달라졌습니다. 문헌 조사, 공개 DB 조회, 시각화 코드 리팩터링, 파이프라인 테스트 작성처럼 시간이 오래 걸리던 반복 작업을 AI 에이전트가 몇 분 만에 초안으로 끌어올려 줍니다.

## 에이전트가 진짜로 강한 영역

실제 프로젝트에서 가장 큰 생산성 향상이 나타나는 지점은 명확합니다.

1. **교차 데이터베이스 조회**: PubMed, Open Targets, ChEMBL, UniProt, STRING, Reactome처럼 흩어져 있던 근거를 일관된 포맷으로 모아 배경 맥락을 빠르게 구조화합니다.
2. **재현성 스캐폴딩**: 동일한 분석을 `DESeq2`와 `edgeR`로 병렬 검증하거나, 그림을 출판 규격(Type-42 벡터 PDF, 300+ DPI PNG, 겹침 없는 레이아웃)으로 일괄 재생성하는 스크립트를 신속히 작성합니다.
3. **코드와 본문의 교차 감사**: 원고 본문에 인용된 유전자 개수·표본 수·p-value가 최종 결과 CSV와 한 글자도 어긋나지 않는지 프로그래밍 방식으로 전수 대조합니다.

## 절대 위임해서는 안 되는 영역

반면 속도가 빨라질수록 위험해지는 지점도 똑같이 선명합니다.

> 에이전트는 그럴듯한 생물학적 내러티브를 너무나 유창하게 써냅니다. 바로 그 유창함 때문에, 연구자가 직접 **데이터 생성 맥락·교란변수·기전적 타당성**을 검증하지 않으면 그럴듯한 오답이 논문에 스며듭니다.

따라서 제가 작업할 때 지키는 단순한 원칙은 세 가지입니다.

- **데이터 보안 우선**: 환자 식별 정보나 미공개 민감 원자료는 외부 AI 서비스에 입력하지 않습니다.
- **모든 수치는 스크립트로 역검증**: 문장에 적힌 숫자는 기억이나 요약이 아니라 실행된 노트북(`.ipynb`)과 최종 CSV 테이블에서 직접 확인합니다.
- **최종 해석의 책임은 사람에게**: AI가 10개의 가설을 던져주더라도, 어떤 가설을 버리고 어떤 검증 실험을 설계할지는 생물학자가 직접 결정합니다.

AI 에이전트는 연구자를 대체하는 도구가 아니라, 반복 작업에서 확보한 시간을 **더 깊은 질문과 더 엄격한 검증**에 쓰게 해 주는 지렛대입니다.

<!-- lang:en -->

Over the past year, day-to-day bioinformatics has shifted noticeably. Tasks that once consumed days — structured literature triage, cross-database annotation lookups, figure refactoring, and pipeline tests — can now be drafted in minutes with coding agents and MCP-connected biomedical databases.

## Where Agents Deliver Genuine Leverage

In real research workflows, the highest-value gains cluster in three places:

1. **Cross-database context**: pulling structured evidence across PubMed, Open Targets, ChEMBL, UniProt, STRING, and Reactome without losing provenance.
2. **Reproducibility scaffolding**: running parallel sensitivity checks (`DESeq2` alongside `edgeR`), pinning environments, and enforcing consistent publication-grade vector figure standards.
3. **Code-to-prose auditing**: programmatically verifying that every sample count, intersection size, and q-value quoted in manuscript prose matches the exact final CSV table.

## Where Judgment Cannot Be Outsourced

Greater speed magnifies one specific hazard:

> Language models write fluent biological narratives effortlessly. Unless the researcher actively audits **experimental provenance, confounders, and mechanistic plausibility**, polished errors slip straight into drafts.

My operating rules remain simple:

- **Strict data boundaries**: never pass patient-identifiable data or embargoed raw clinical files into external AI services.
- **Verify every number from source**: rely on executed notebooks (`.ipynb`) and final audited tables, never on summaries from memory.
- **Human ownership of scientific claims**: agents can propose ten hypotheses, but deciding which nine to discard — and which bench experiment discriminates the tenth — stays squarely with the scientist.

Used with discipline, AI agents do not replace biological thinking; they buy back the time needed to ask sharper questions and run tougher audits.
