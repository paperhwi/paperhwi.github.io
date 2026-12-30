/* ==========================================================================
   data.js — Single Source of Truth for Projects, Publications & Updates
   All patent-sensitive or unpublished mechanistic details are strictly excluded.
   ========================================================================== */

window.PAPERHWI_DATA = {
  pillars: [
    {
      id: 'generative-ai',
      num: '01',
      nameEn: 'Generative Omics & Virtual Cell',
      nameKo: '생성형 오믹스 · 가상 세포',
      shortEn: 'GENERATIVE OMICS & AI',
      descEn: 'Building generative diffusion, zero-shot sequence-conditioned ATAC-to-scRNA, multiome neural dynamical, and DNA-only cancer autonomy models.',
      descKo: 'Bulk→단일세포 확산 모델, 제로샷 서열 조건부 ATAC→scRNA 디코더, 역분화 멀티오믹스 동역학 및 DNA 기반 암 성장인자 자립 예측 모델을 개발합니다.',
      vizId: 'viz-generative',
      vizCaptionEn: '<strong>Synthetic manifold illustration:</strong> Conditioning a label-free sparse diffusion process on bulk RNA-seq profiles to reconstruct single-cell immune states (PBiSC concept).',
      vizCaptionKo: '<strong>합성 매니폴드 개념도:</strong> Bulk 혈액 RNA-seq 프로파일을 조건으로 라벨 프리 희소 확산 모델을 구동해 단일세포 면역 상태를 복원하는 과정 (PBiSC 개념).'
    },
    {
      id: 'neuro-oncology',
      num: '02',
      nameEn: 'Neuro-Oncology & Developmental Lineages',
      nameKo: '신경종양학 · 발생 계통 프로그램',
      shortEn: 'NEURO-ONCOLOGY LINEAGES',
      descEn: 'Mapping how embryonic positional programs, lineage identity, and tumor immune states organize transcriptional heterogeneity, metabolic vulnerability, and patient survival across pediatric and adult brain tumors.',
      descKo: '소아·성인 뇌종양에서 발생학적 위치 프로그램, 세포 계통 정체성, 종양 면역 상태가 전사체 이질성과 대사 취약성, 환자 생존에 미치는 영향을 규명합니다.',
      vizId: 'viz-neuro',
      vizCaptionEn: '<strong>Synthetic immune & lineage gradient:</strong> Ordered transcriptional continuum separating Immune-high, Immune-intermediate, and Immune-low states across diffuse glioma diagnoses.',
      vizCaptionKo: '<strong>면역·계통 연속체 개념도:</strong> 미만성 신경교종에서 Immune-high, Immune-intermediate, Immune-low 상태를 가르는 연속적 전사체 스펙트럼.'
    },
    {
      id: 'immunology-multiorgan',
      num: '03',
      nameEn: 'Tissue Immunology & Multi-Organ Physiology',
      nameKo: '조직 면역학 · 다장기 생리학',
      shortEn: 'IMMUNOLOGY & MULTI-ORGAN',
      descEn: 'Dissecting how endocrine state, environmental exposure, and local tissue niches reshape immune repertoires and cross-organ transcriptional and metabolic networks.',
      descKo: '내분비 상태, 환경적 스트레스, 조직 미세환경이 조직 특이적 면역세포 정체성과 다장기 전사체·대사체 네트워크를 어떻게 재편하는지 연구합니다.',
      vizId: 'viz-multiorgan',
      vizCaptionEn: '<strong>Cross-organ axis illustration:</strong> Coordinated transcriptional and systemic metabolic coupling across bone, skeletal muscle, adipose tissue, and liver under dual endocrine–metabolic perturbation.',
      vizCaptionKo: '<strong>다장기 축 개념도:</strong> 호르몬 결핍과 대사 스트레스 하에서 뼈·골격근·지방조직·간 사이의 전사체 및 대사체 연동 구조.'
    },
    {
      id: 'stem-cell',
      num: '04',
      nameEn: 'Stem Cell Biology & Tissue Remodeling',
      nameKo: '줄기세포 생물학 · 조직 리모델링',
      shortEn: 'STEM CELL BIOLOGY',
      descEn: 'Investigating non-haematopoietic roles of haematopoietic stem cells in physiological tissue remodeling, focal cell–cell interaction, and mitochondria transfer-mediated progenitor proliferation.',
      descKo: '생리적 조직 리모델링 과정에서 조혈줄기세포의 비조혈 기능, 국소적 세포 간 상호작용, 그리고 미토콘드리아 전달 매개 전구세포 증식 기전을 wet-lab 마우스 모델로 규명합니다.',
      vizId: 'viz-stem',
      vizCaptionEn: '<strong>Conceptual stem-cell remodeling schematic:</strong> Hormone-regulated recruitment, focal donor–progenitor interaction, and organelle-mediated progenitor proliferation.',
      vizCaptionKo: '<strong>줄기세포 리모델링 개념도:</strong> 호르몬 조절 유입, 공여자–전구세포 국소 상호작용 및 세포소기관 전달을 통한 전구세포 증식 과정.'
    },
    {
      id: 'research-platform',
      num: '05',
      nameEn: 'Research Analysis Platform',
      nameKo: '연구 분석 플랫폼',
      shortEn: 'RESEARCH PLATFORM',
      descEn: 'Building reproducible bioinformatics workflows, statistical auditing standards, and AI-agent–assisted consulting infrastructure through MediBioDraft to connect raw clinical and omics datasets with publishable manuscripts.',
      descKo: '재현 가능한 바이오인포매틱스 파이프라인, 통계 감사 표준, 그리고 AI 에이전트 보조 검증 워크플로우를 MediBioDraft 플랫폼으로 구축해 임상·오믹스 데이터가 출판 가능한 논문으로 이어지도록 지원합니다.',
      vizId: 'viz-platform',
      vizCaptionEn: '<strong>Wet-to-dry feedback loop:</strong> Translating experimental designs into audited multi-omics pipelines, statistical sensitivity checks, and testable wet-lab hypotheses.',
      vizCaptionKo: '<strong>Wet-to-Dry 순환 구조:</strong> 실험 설계에서 감사된 멀티오믹스 파이프라인, 통계 민감도 검증, 후속 실험 가설로 이어지는 워크플로우.'
    }
  ],

  projects: [
    {
      id: 'pbisc-diffusion',
      num: '01',
      pillar: 'generative-ai',
      titleEn: 'PBiSC: Label-Free Sparse Diffusion for Bulk-to-Single-Cell Profiles',
      titleKo: 'PBiSC: Bulk 혈액 RNA-seq 기반 단일세포 생성 희소 확산 모델',
      status: 'review',
      statusEn: 'Submitted · Science Advances',
      statusKo: '투고 진행 · Science Advances',
      modalityEn: 'Sparse Diffusion · LoRA · scRNA-seq',
      modalityKo: '희소 확산 모델 · LoRA · scRNA-seq',
      summaryEn: 'Developed at Virtual Human Lab — a label-free, bulk-conditioned sparse diffusion model pretrained on 33.1M PBMCs and adapted via LoRA with as few as five paired donors per cohort, recovering 25/27 rare immune states and doubling severity-linked populations (9 → 18) in ESKD COVID-19.',
      summaryKo: 'Virtual Human Lab에서 개발한 라벨 프리 조건부 희소 확산 모델입니다. 3,310만 PBMC로 사전학습하고 코호트당 최소 5명의 페어 도너만으로 LoRA 적응해, 사전 정의 희귀 면역상태 27개 중 25개를 복원하고 ESKD COVID-19 중증도 연관 세포군을 9개에서 18개로 확장했습니다.',
      links: [
        { labelEn: 'Virtual Human Lab ↗', labelKo: 'Virtual Human Lab ↗', url: 'https://www.virtualhumanlab.com/ko/' },
        { labelEn: 'PBISC Project Page ↗', labelKo: 'PBISC 프로젝트 페이지 ↗', url: 'https://www.virtualhumanlab.com/research/pbisc-diffusion/ko/' },
        { labelEn: 'GitHub ↗', labelKo: 'GitHub ↗', url: 'https://github.com/paperhwi/PBISC_scRNAseq' }
      ]
    },
    {
      id: 'seq-atac2scrna',
      num: '02',
      pillar: 'generative-ai',
      titleEn: 'SeqATAC2scRNA: Monotonic Sequence-Conditioned Zero-Shot ATAC-to-scRNA & Chromatin Opening',
      titleKo: 'SeqATAC2scRNA: 서열 조건부 단조 크로마틴 디코딩 · OSKM 크로마틴 개방 예측',
      status: 'active',
      statusEn: 'In Progress',
      statusKo: '연구 진행 중',
      modalityEn: 'ChromBPNet · Peak-Free Cis-Head · OSKMChromatinOpener',
      modalityKo: 'ChromBPNet · Peak-Free 시스 디코더 · OSKM 크로마틴 개방',
      summaryEn: 'Peak-vocabulary-free and gene-ID-free architecture pairing ENCODE 4 ChromBPNet embeddings with an 8-channel MonotoneCisHead and bounded non-negative attention for zero-shot cross-tissue translation (Blood 69k → Skin 21k, 100% native peaks) plus OSKMChromatinOpener (GSE242421, 75k peaks; Double-OOD De Novo Closed-D0 AUROC 0.564 → 0.815, 35/35 audited claims, 8 FP16 bundles).',
      summaryKo: '고정 피크 어휘·유전자 ID를 제거하고 ENCODE 4 ChromBPNet 서열 임베딩과 8채널 단조 시스 헤드를 결합해 혈액(6.9만)→피부(2.1만, 100% 네이티브 피크) 제로샷 번역을 달성했으며, OSKMChromatinOpener(GSE242421 7.5만 피크, Double-OOD De Novo AUROC 0.564→0.815) 및 8종 FP16 추론 번들(35/35 수치 검증)까지 통합 구축했습니다.',
      links: [
        { labelEn: 'GitHub (Private) ↗', labelKo: 'GitHub (비공개) ↗', url: 'https://github.com/paperhwi/SeqATAC2scRNA' },
        { labelEn: 'Study Summary →', labelKo: '연구 요약 보기 →', url: '../publications/#ms-seq-atac2scrna' }
      ]
    },
    {
      id: 'skin-oskm',
      num: '03',
      pillar: 'generative-ai',
      titleEn: 'SkinOSKM-MultiWorld: Dual-Compartment Multiome Reprogramming Dynamics & Dual-RL',
      titleKo: 'SkinOSKM-MultiWorld: 표피·진피 동시 타깃 역분화 멀티오믹스 동역학 및 Dual-RL 제어',
      status: 'active',
      statusEn: 'In Progress',
      statusKo: '연구 진행 중',
      modalityEn: '10x Multiome (HDF + NHEK) · Neural SDE · Dual-RL',
      modalityKo: '멀티오믹스 (HDF + NHEK) · Neural SDE · Dual-RL',
      summaryEn: 'Dual-compartment human skin (HDF + NHEK, 196k-cell harmonized atlas) partial reprogramming World Model combining multi-horizon 5-ensemble FiLM Coupled Neural SDE dynamics (Sliced W2 −22.8% vs W-OT), manifold-aware OOD uncertainty calibration, and Dual-RL (GRPO + CMDP/MOPO; 12.6× lower pluripotency tail risk).',
      summaryKo: '인간 피부 진피(HDF)·표피(NHEK) 19.6만 세포 통합 멀티오믹스 아틀라스 위에서 다중 시점 5-앙상블 FiLM 결합 Neural SDE(W-OT 대비 Sliced W2 −22.8%), 매니폴드 불확실성 보정, 안전 제약 Dual-RL(전분화능 CVaR95 12.6× 절감)을 통합한 부분 역분화 월드 모델입니다.',
      links: [
        { labelEn: 'GitHub (Private) ↗', labelKo: 'GitHub (비공개) ↗', url: 'https://github.com/paperhwi/SeqATAC2scRNA' },
        { labelEn: 'Study Summary →', labelKo: '연구 요약 보기 →', url: '../publications/#ms-skinoskm-multiworld' }
      ]
    },
    {
      id: 'dna2autocrine',
      num: '04',
      pillar: 'generative-ai',
      titleEn: 'DNA2Autocrine: Strict DNA-Only Prediction of Cancer Growth-Factor Autonomy & Hitchhikers',
      titleKo: 'DNA2Autocrine: DNA 단독 기반 암세포 성장인자 자립성·앰플리콘 히치하이커 예측 모델',
      status: 'active',
      statusEn: 'In Progress',
      statusKo: '연구 진행 중',
      modalityEn: 'MonotoneCisDNA · Methylation · ChromBPNet · 4.02 MB FP16',
      modalityKo: '단조 Cis-DNA · 메틸화 · ChromBPNet · 4.02 MB FP16',
      summaryEn: 'Strict DNA-only (0% RNA at inference) monotonic cis-DNA and epigenetic framework (46/46 audited claims) integrating 51 drivers, PureCN CNA amplicon context, CIMP-disentangled HM450 methylation, and ChromBPNet syntax — achieving Core-5 autocrine ρ = 0.681 (+LightGBM 0.705) across 774 pure solid lines, genome-wide hitchhiker LOGO AUROC 0.89–0.91 (15,527 genes), TCGA Pan-GI validation (n=1,104), and a 4.02 MB FP16 CLI.',
      summaryKo: '추론 시 RNA 0%의 엄격한 DNA 단독 단조 프레임워크(46/46 수치 감사 완료)로, 51개 드라이버·PureCN CNA 문맥·CIMP 보정 메틸화·ChromBPNet 서열을 결합해 774개 순수 고형암 세포주 Core-5 자립성 ρ = 0.681(+LightGBM 0.705), 전유전체 15,527유전자 히치하이커 LOGO AUROC 0.89–0.91, TCGA Pan-GI(1,104례) 검증 및 4.02 MB FP16 CLI를 구축했습니다.',
      links: [
        { labelEn: 'GitHub (Private) ↗', labelKo: 'GitHub (비공개) ↗', url: 'https://github.com/paperhwi/DNA2Autocrine' },
        { labelEn: 'Study Summary →', labelKo: '연구 요약 보기 →', url: '../publications/#ms-dna2autocrine' }
      ]
    },
    {
      id: 'pediatric-hgg',
      num: '05',
      pillar: 'neuro-oncology',
      titleEn: 'Transcriptomic Immune States in Pediatric Diffuse High-Grade Gliomas',
      titleKo: '소아 미만성 고등급 신경교종의 전사체 면역 상태와 생존',
      status: 'published',
      statusEn: 'Published · Cancers 2026',
      statusKo: '출판 · Cancers 2026',
      modalityEn: 'Bulk RNA-seq · Deconvolution · Survival',
      modalityKo: 'Bulk RNA-seq · 디컨볼루션 · 생존분석',
      summaryEn: 'Resolved an ordered Immune-high / Immune-intermediate / Immune-low continuum across 343 pediatric diffuse high-grade gliomas (OpenPedCan v15), dissecting molecular subgroup contributions, anatomical variance, and technical confounders in survival modeling.',
      summaryKo: 'OpenPedCan v15 기반 소아 미만성 고등급 신경교종 343례에서 Immune-high / intermediate / low 연속체를 규명하고, 분자 아형·해부학적 위치 및 기술적 교란변수가 생존 예측에 미치는 영향을 정밀 분석했습니다.',
      links: [
        { labelEn: 'Paper (DOI) ↗', labelKo: '논문 (DOI) ↗', url: 'https://doi.org/10.3390/cancers18223680' },
        { labelEn: 'GitHub ↗', labelKo: 'GitHub ↗', url: 'https://github.com/paperhwi/pediatric_glioma_immuneprofiling' }
      ]
    },
    {
      id: 'zic3-gbm',
      num: '06',
      pillar: 'neuro-oncology',
      titleEn: 'ZIC3 Developmental Transcriptional Axis in IDH-Wildtype Glioblastoma',
      titleKo: 'IDH-야생형 교모세포종에서의 ZIC3 발생 전사 축',
      status: 'published',
      statusEn: 'Published · Neurochirurgie 2026',
      statusKo: '출판 · Neurochirurgie 2026',
      modalityEn: 'TCGA · scRNA-seq · Clinical Survival',
      modalityKo: 'TCGA · scRNA-seq · 임상 생존',
      summaryEn: 'Identified ZIC3 expression as an independent favorable prognostic marker bridging neural-lineage programs and hypoxia-adaptive metabolic states across bulk TCGA and single-cell IDH-wildtype glioblastoma cohorts.',
      summaryKo: 'TCGA 및 단일세포 IDH-야생형 교모세포종 코호트에서 ZIC3 발현이 신경 계통 프로그램과 저산소 적응 대사 상태를 가르는 독립적 예후 인자임을 규명했습니다.',
      links: [
        { labelEn: 'Paper (DOI) ↗', labelKo: '논문 (DOI) ↗', url: 'https://doi.org/10.1016/j.neuchi.2026.101864' },
        { labelEn: 'PubMed ↗', labelKo: 'PubMed ↗', url: 'https://pubmed.ncbi.nlm.nih.gov/42562067/' }
      ]
    },
    {
      id: 'meningioma-positional',
      num: '07',
      pillar: 'neuro-oncology',
      titleEn: 'Axial HOX Methylation & Cranial ALX3 Positional Programs in Meningioma',
      titleKo: '수막종의 축 방향 HOX 메틸화 및 두개골 ALX3 위치 프로그램',
      status: 'review',
      statusEn: 'Submitted · J. Neuro-Oncology',
      statusKo: '투고 진행 · J. Neuro-Oncology',
      modalityEn: 'DNA Methylation · Transcriptomics · CNV',
      modalityKo: 'DNA 메틸화 · 전사체 · CNV',
      summaryEn: 'Characterizing developmental positional memory in meningioma — showing axial HOX methylation gradients, focal cranial ALX3 regionalization, and beyond-dosage anterior ALX3 attenuation emerging downstream of chr1p loss.',
      summaryKo: '수막종에서 발생학적 위치 기억(축 방향 HOX 메틸화 구배와 국소 두개골 ALX3 영역화) 및 1p 결실 이후 나타나는 유전자 용량 이상의 전방 ALX3 감쇠를 멀티오믹스로 규명한 연구입니다.',
      links: [
        { labelEn: 'GitHub ↗', labelKo: 'GitHub ↗', url: 'https://github.com/paperhwi/Meningioma_Positional_Programs' }
      ]
    },
    {
      id: 'gpx4-lineage',
      num: '08',
      pillar: 'neuro-oncology',
      titleEn: 'Lineage & Melanocytic State Governing Basal GPX4 Dependency in GBM & Melanoma',
      titleKo: '교모세포종과 흑색종의 기저 GPX4 의존성을 결정하는 계통·멜라닌세포 상태',
      status: 'review',
      statusEn: 'Submitted · Cancers',
      statusKo: '투고 진행 · Cancers',
      modalityEn: 'DepMap CRISPR · CTRPv2 · Pharmacogenomics',
      modalityKo: 'DepMap CRISPR · CTRPv2 · 약물유전체',
      summaryEn: 'Cross-lineage pharmacogenomic analysis of DepMap CRISPR and CTRPv2 screens demonstrating that developmental lineage and melanocytic differentiation state — rather than BRAF V600E mutation alone — govern basal GPX4 ferroptosis dependency.',
      summaryKo: 'DepMap CRISPR 및 CTRPv2 약물 스크리닝 데이터를 통합 분석해, BRAF V600E 변이 단독이 아닌 세포 계통과 멜라닌세포 분화 상태가 기저 GPX4 의존성을 결정함을 규명한 연구입니다.',
      links: [
        { labelEn: 'GitHub ↗', labelKo: 'GitHub ↗', url: 'https://github.com/paperhwi/BRAF_pigmentation_GPX4_lineage' }
      ]
    },
    {
      id: 'ovx-ethanol',
      num: '09',
      pillar: 'immunology-multiorgan',
      titleEn: 'Four-Organ Transcriptomic & Metabolomic Axis Under Estrogen Loss and Ethanol',
      titleKo: '에스트로겐 결핍과 만성 알코올 노출의 4-장기 전사체·대사체 축',
      status: 'review',
      statusEn: 'Submitted · JCSM',
      statusKo: '투고 진행 · JCSM',
      modalityEn: 'Multi-Organ RNA-seq · Targeted Metabolomics',
      modalityKo: '다장기 RNA-seq · 표적 대사체학',
      summaryEn: 'Integrative 2×2 factorial multi-organ profiling across whole bone, skeletal muscle, visceral adipose tissue, and liver with strict analytical range auditing, sensitivity modeling, and cross-organ axis testing.',
      summaryKo: '뼈·골격근·내장지방·간 4개 장기를 대상으로 2×2 요인 설계 전사체·표적 대사체 데이터를 엄격한 분석 범위 감사와 민감도 검증 하에 통합 분석한 연구입니다.',
      links: [
        { labelEn: 'GitHub ↗', labelKo: 'GitHub ↗', url: 'https://github.com/paperhwi/OVXE_WholeBone_Muscle_axis' }
      ]
    },
    {
      id: 'mammary-bcell',
      num: '10',
      pillar: 'immunology-multiorgan',
      titleEn: 'Post-Translational Surface IgD Silencing in Mammary Gland B Lymphocytes',
      titleKo: '유선 조직 특이적 B 림프구의 번역 이후 표면 IgD 침묵 기전 연구',
      status: 'active',
      statusEn: 'In Progress · Wet + Dry',
      statusKo: '연구 진행 중 · Wet + Dry',
      modalityEn: 'BD Rhapsody scRNA-seq · BAM Splicing Audit · FACS',
      modalityKo: 'BD Rhapsody scRNA-seq · BAM 스플라이싱 감사 · FACS',
      summaryEn: 'Profiling tissue-imprinted, non-class-switched B220low IgM+ IgD− conventional B2 cells in murine mammary gland via BD Rhapsody scRNA-seq, read-level BAM splicing/poly(A) auditing, empty-droplet decontamination, and cross-lab 10x replication to dissect post-translational surface IgD silencing.',
      summaryKo: '마우스 유선의 non-class-switched B220low IgM+ IgD− 성숙 B2 림프구를 대상으로 BD Rhapsody scRNA-seq, 원본 BAM 스플라이싱·poly(A) 감사, 빈 드롭렛 보정 및 3개 연구실 10x 교차 검증을 결합해 번역 이후 표면 IgD 침묵 기전을 규명 중인 연구입니다.',
      links: [
        { labelEn: 'Study Summary →', labelKo: '연구 요약 보기 →', url: '../publications/#ms-mammary-bcell-igd' }
      ]
    },
    {
      id: 'devcell-alveologenesis',
      num: '11',
      pillar: 'stem-cell',
      titleEn: 'Lobulo-Alveologenesis Requires Focal Fusion with Haematopoietic Stem Cells',
      titleKo: '조혈줄기세포 국소 융합에 의한 유선 소엽-폐포 형성',
      status: 'prep',
      statusEn: 'In Prep · Developmental Cell',
      statusKo: '투고 준비 중 · Developmental Cell',
      modalityEn: 'Murine Wet Lab · Lineage & Imaging',
      modalityKo: '마우스 Wet Lab · 계통 추적 · 이미징',
      summaryEn: 'Investigates the non-haematopoietic developmental role of hormone-recruited haematopoietic stem cells forming focal interactions with mammary luminal epithelial cells to drive lobulo-alveologenesis (2nd author; manuscript in preparation for Developmental Cell).',
      summaryKo: '호르몬 조절 하에 유선으로 유입된 조혈줄기세포가 내강 상피세포와의 국소 융합을 통해 유선 분지와 소엽-폐포 형성을 이끄는 비조혈 발생 기능을 규명한 연구입니다 (제2저자 · Developmental Cell 투고 준비 중).',
      links: [
        { labelEn: 'Manuscript Summary →', labelKo: '원고 요약 보기 →', url: '../publications/#ms-devcell-alveologenesis' }
      ]
    },
    {
      id: 'mito-progenitor-rejuvenation',
      num: '12',
      pillar: 'stem-cell',
      titleEn: 'Mitochondria Transfer-Mediated Progenitor Proliferation',
      titleKo: '미토콘드리아 전달 매개 전구세포 증식 연구',
      status: 'active',
      statusEn: 'In Progress · Wet Lab',
      statusKo: '연구 진행 중 · Wet Lab',
      modalityEn: 'Primary Co-Culture · FACS · Live Imaging',
      modalityKo: '일차 공배양 · FACS · 라이브 이미징',
      summaryEn: 'Mechanistic wet-lab study examining how intercellular mitochondrial transfer from haematopoietic stem cells regulates progenitor cell proliferation and tissue remodeling potential in primary murine co-culture systems (unpublished; mechanistic targets embargoed).',
      summaryKo: '조혈줄기세포 유래 세포 간 미토콘드리아 전달이 조직 전구세포의 증식과 리모델링 잠재력을 조절하는 기전을 일차 마우스 공배양 모델로 규명하는 wet-lab 연구입니다 (미출판 · 세부 기전 비공개).',
      links: [
        { labelEn: 'Study Summary →', labelKo: '연구 요약 보기 →', url: '../publications/#ms-mito-progenitor-proliferation' }
      ]
    },
    {
      id: 'medibiodraft-platform',
      num: '13',
      pillar: 'research-platform',
      titleEn: 'MediBioDraft — Clinical & Multi-Omics Research Analysis Platform',
      titleKo: 'MediBioDraft — 임상·멀티오믹스 연구 분석 플랫폼',
      status: 'live',
      statusEn: 'Live Platform',
      statusKo: '플랫폼 운영 중',
      modalityEn: 'Clinical Biostatistics · Omics · AI-Verified QA',
      modalityKo: '임상 생물통계 · 오믹스 · AI 검증 파이프라인',
      summaryEn: 'End-to-end clinical biostatistics, spatial/single-cell/bulk RNA-seq pipelines, publication-ready vector figures, and reproducible manuscript consulting platform built for clinicians, graduate researchers, and academic labs.',
      summaryKo: '임상의·대학원생·연구실을 위해 임상 생물통계, 공간·단일세포·Bulk RNA-seq 표준 파이프라인, 출판용 벡터 Figure, 논문 전략 자문을 원스톱으로 제공하는 연구 분석 플랫폼입니다.',
      links: [
        { labelEn: 'Open MediBioDraft →', labelKo: 'MediBioDraft 바로가기 →', url: '../consulting/' }
      ]
    }
  ],

  publications: [
    {
      id: 'cancers-2026-phgg',
      year: '2026',
      group: 'published',
      category: 'neuro-oncology',
      categoryLabelEn: 'Neuro-Oncology',
      categoryLabelKo: '신경종양학',
      venue: 'Cancers',
      venueMeta: '2026; 18(22): 3680',
      statusEn: 'Published',
      statusKo: '출판',
      title: 'Transcriptomic Immune States and Survival in Pediatric Diffuse High-Grade Gliomas',
      authorsHtml: 'Suhmi Chung, <strong>Jong Hwi Kim</strong>, Young Hyun Cho†',
      roleEn: '2nd Author',
      roleKo: '제2저자',
      links: [
        { labelEn: 'Original paper ↗', labelKo: '원문 보기 ↗', url: 'https://doi.org/10.3390/cancers18223680' },
        { labelEn: 'Code (GitHub) ↗', labelKo: '코드 (GitHub) ↗', url: 'https://github.com/paperhwi/pediatric_glioma_immuneprofiling' }
      ],
      pls: {
        questionEn: 'Do pediatric diffuse high-grade gliomas fall into distinct immune microenvironments, and does immune infiltration truly predict survival once technical confounders are accounted for?',
        questionKo: '소아 미만성 고등급 신경교종은 뚜렷한 면역 미세환경 상태로 구분되는가? 그리고 기술적 교란변수를 보정한 뒤에도 면역 침윤이 실제 생존을 예측하는가?',
        bodyEn: 'Analyzing 343 pediatric diffuse high-grade gliomas from OpenPedCan v15, we resolved an ordered transcriptomic continuum spanning Immune-high (n = 122), Immune-intermediate (n = 144), and Immune-low (n = 77) states across diagnoses. Molecular classification explained ~6.1% and tumor location ~1.0% of immune variance. Importantly, while baseline models suggested lower mortality in Immune-high tumors (adjusted HR 0.62), accounting for post-mortem specimen inclusion and RNA library preparation attenuated the effect (HR 0.76) — highlighting why uniform diagnostic tissue processing is essential before translating immune signatures into clinical prognostication.',
        bodyKo: 'OpenPedCan v15 코호트의 소아 미만성 고등급 신경교종 343례를 분석한 결과, 진단을 가로질러 Immune-high(122례), Immune-intermediate(144례), Immune-low(77례)로 이어지는 연속적 전사체 스펙트럼을 확인했습니다. 분자 진단 아형이 면역 변동의 약 6.1%, 종양 위치가 약 1.0%를 설명했습니다. 특히 초기 모형에서 관찰된 Immune-high 군의 생존 이점(보정 HR 0.62)은 부검 검체 포함 여부와 RNA 라이브러리 차이를 추가 보정하자 크게 약화(HR 0.76)되었으며, 이는 임상 예후 지표 적용 전 균일한 진단 조직 기반의 전향적 검증이 필수적임을 보여줍니다.',
        takeawayEn: 'Key takeaway: Immune states in pediatric diffuse HGG form a diagnosis-modulated continuum, and rigorous confounder auditing prevents overstating prognostic claims.',
        takeawayKo: '핵심 요약: 소아 미만성 고등급 신경교종의 면역 상태는 분자 진단에 의해 조절되는 연속체이며, 엄격한 교란변수 감사가 예후 과장 해석을 막습니다.'
      }
    },
    {
      id: 'neurochirurgie-2026-zic3',
      year: '2026',
      group: 'published',
      category: 'neuro-oncology',
      categoryLabelEn: 'Neuro-Oncology',
      categoryLabelKo: '신경종양학',
      venue: 'Neurochirurgie',
      venueMeta: '2026; 101864 · PMID: 42562067',
      statusEn: 'Published',
      statusKo: '출판',
      title: 'ZIC3 expression identifies a developmental transcriptional axis in IDH-wildtype glioblastoma',
      authorsHtml: 'Suhmi Chung*, Seungjoo Lee*, <strong>Jong Hwi Kim</strong>, Jeong Hoon Kim, Seok Ho Hong, Chang-Ki Hong, Young-Hoon Kim, Sang Woo Song, Sangjoon Chong, Young Hyun Cho†',
      roleEn: '2nd Author',
      roleKo: '제2저자',
      links: [
        { labelEn: 'Original paper ↗', labelKo: '원문 보기 ↗', url: 'https://doi.org/10.1016/j.neuchi.2026.101864' },
        { labelEn: 'PubMed ↗', labelKo: 'PubMed ↗', url: 'https://pubmed.ncbi.nlm.nih.gov/42562067/' }
      ],
      pls: {
        questionEn: 'Can a single developmental transcription factor organize the boundary between neural-like and hypoxia-adapted states in IDH-wildtype glioblastoma?',
        questionKo: '단일 발생 전사인자가 IDH-야생형 교모세포종에서 신경 계통 유사 상태와 저산소 적응 상태의 경계를 구분할 수 있는가?',
        bodyEn: 'Integrating genomically confirmed IDH-wildtype glioblastoma cohorts from TCGA with single-cell RNA-seq datasets, we found that elevated ZIC3 expression tracks neural-lineage and blood–brain-barrier-associated transcriptional programs, whereas ZIC3-low tumors align with hypoxia, glycolysis, and metabolic stress. Clinically, higher ZIC3 expression remained independently associated with prolonged overall and progression-free survival after adjustment for age, sex, radiotherapy, and temozolomide treatment.',
        bodyKo: '유전체학적으로 확인된 TCGA IDH-야생형 교모세포종 코호트와 단일세포 RNA-seq 데이터를 통합 분석한 결과, ZIC3 고발현 종양은 신경 계통 및 혈액-뇌장벽 관련 전사 프로그램이 풍부한 반면 ZIC3 저발현 종양은 저산소·해당작용·대사 스트레스 프로그램과 밀접했습니다. 임상적으로도 ZIC3 고발현은 연령, 성별, 방사선 및 테모졸로마이드 치료 보정 후에도 전체 생존 및 무진행 생존의 독립적 양호 예후 인자로 나타났습니다.',
        takeawayEn: 'Key takeaway: ZIC3 marks a clinically meaningful developmental axis linking malignant cell-state identity to patient survival in IDH-wildtype GBM.',
        takeawayKo: '핵심 요약: ZIC3는 IDH-야생형 교모세포종에서 악성 세포 상태와 환자 생존을 연결하는 발생 전사 축의 표지자입니다.'
      }
    },
    {
      id: 'ms-pbisc-diffusion',
      year: 'In Submission / Prep',
      group: 'preprint',
      category: 'generative-ai',
      categoryLabelEn: 'Generative AI',
      categoryLabelKo: '생성형 AI',
      venue: 'Science Advances (Submitted)',
      venueMeta: 'Research Article · Computational Immunology & Systems Biology',
      statusEn: 'Submitted',
      statusKo: '투고 진행',
      title: 'PBiSC: a diffusion model for label-free generation of single-cell profiles from bulk blood RNA-seq',
      authorsHtml: 'Seung Jun Lee*, <strong>Jong Hwi Kim*</strong>, Seongjun Yang, Gyubok Lee, Kyunghoon Hur, Lucy Eunju Lee†, Jason Jungsik Song†',
      roleEn: 'Co-1st Author',
      roleKo: '공동 제1저자',
      links: [
        { labelEn: 'Virtual Human Lab ↗', labelKo: 'Virtual Human Lab ↗', url: 'https://www.virtualhumanlab.com/ko/' },
        { labelEn: 'PBiSC Project Page ↗', labelKo: 'PBiSC 프로젝트 페이지 ↗', url: 'https://www.virtualhumanlab.com/research/pbisc-diffusion/ko/' },
        { labelEn: 'Code (GitHub) ↗', labelKo: '코드 (GitHub) ↗', url: 'https://github.com/paperhwi/PBISC_scRNAseq' }
      ],
      pls: {
        questionEn: 'Can a label-free sparse diffusion model reconstruct realistic single-cell immune profiles directly from bulk blood RNA-seq using only a handful of paired donors?',
        questionKo: '사전 라벨이나 비율 제약 없이, 소수의 페어 도너만으로 bulk 혈액 RNA-seq에서 실제와 같은 단일세포 면역 프로파일을 생성할 수 있는가?',
        bodyEn: 'PBiSC is a label-free, bulk-conditioned sparse diffusion model pretrained on 33.1 million peripheral blood mononuclear cells and adapted to measured bulk RNA-seq via low-rank adaptation (LoRA) using as few as five paired donors per cohort. By jointly modeling gene detection and expression, PBiSC preserves exact zeros and low-expression genes while sampling distinct cells from a single bulk profile. Across paired and bulk-only clinical cohorts, PBiSC outperformed existing generators in expression fidelity and disease-signal recovery, populated 25 of 27 prespecified rare immune states, and doubled severity-linked populations (9 to 18) when augmenting an end-stage kidney disease COVID-19 cohort — externally confirmed across four independent cohorts.',
        bodyKo: 'PBiSC는 3,310만 개의 말초혈액 단핵구(PBMC)로 사전학습하고 코호트당 최소 5명의 페어 도너만으로 LoRA 적응하는 라벨 프리 조건부 희소 확산 모델입니다. 유전자 검출 여부와 발현량을 결합 모델링해 정확한 0(zero) 값과 저발현 유전자를 보존하면서 단일 bulk 프로파일에서 개별 세포를 샘플링합니다. 기존 생성 모델 대비 발현 충실도와 질환 신호 복원력이 뛰어났으며, 사전 정의한 27개 희귀 면역상태 중 25개를 채우고 말기신부전(ESKD) COVID-19 코호트 증강 시 중증도 연관 세포군을 9개에서 18개로 2배 확대했으며 이는 4개 독립 외부 코호트에서 재현되었습니다.',
        takeawayEn: 'One-sentence summary: Label-free sparse diffusion generates single-cell immune profiles from bulk blood RNA-seq with five paired donors.',
        takeawayKo: '한 줄 요약: 라벨 프리 희소 확산 모델로 단 5명의 페어 도너만으로 bulk 혈액 RNA-seq에서 단일세포 면역 프로파일을 생성합니다.'
      }
    },
    {
      id: 'ms-meningioma-hox',
      year: 'In Submission / Prep',
      group: 'preprint',
      category: 'neuro-oncology',
      categoryLabelEn: 'Neuro-Oncology',
      categoryLabelKo: '신경종양학',
      venue: 'Journal of Neuro-Oncology (Submitted)',
      venueMeta: 'Research Article · Neuro-Oncology',
      statusEn: 'Submitted',
      statusKo: '투고 진행',
      title: 'Axial HOX methylation and focal cranial ALX3 regionalization define positional programs in meningioma, with beyond-dosage anterior ALX3 silencing emerging downstream of 1p-loss progression',
      authorsHtml: '<strong>Jong Hwi Kim</strong>, Suhmi Chung, Young Hyun Cho†',
      roleEn: '1st Author',
      roleKo: '제1저자',
      links: [
        { labelEn: 'Code (GitHub) ↗', labelKo: '코드 (GitHub) ↗', url: 'https://github.com/paperhwi/Meningioma_Positional_Programs' }
      ],
      pls: {
        questionEn: 'Do meningiomas retain embryonic spatial coordinates along the craniospinal axis, and how does chromosomal 1p loss alter cranial positional programs?',
        questionKo: '수막종은 두개척수 축을 따른 배아기 위치 좌표를 유지하는가? 그리고 염색체 1p 결실은 두개골 위치 프로그램을 어떻게 변화시키는가?',
        bodyEn: 'Combining DNA methylation, bulk transcriptomics, and copy-number profiles across anatomical sites, this study maps axial HOX methylation patterns alongside focal cranial ALX3 regionalization. Crucially, anterior ALX3 attenuation exceeds simple gene-dosage expectations and emerges temporally downstream of chromosome 1p-loss progression.',
        bodyKo: '해부학적 위치별 DNA 메틸화, 전사체, 복제수 변이(CNV)를 통합해 수막종의 축 방향 HOX 메틸화 패턴과 국소 두개골 ALX3 영역화를 규명했습니다. 특히 전방 ALX3 발현 감소는 단순 유전자 용량 효과를 넘어서며 염색체 1p 결실 진행 이후에 나타남을 확인했습니다.',
        takeawayEn: 'Key takeaway: Meningioma molecular diversity reflects both embryonic positional ancestry and copy-number-driven epigenetic remodeling.',
        takeawayKo: '핵심 요약: 수막종의 분자적 다양성은 배아기 위치 기원과 복제수 변이 이후의 후성유전 재편을 함께 반영합니다.'
      }
    },
    {
      id: 'ms-gpx4-lineage',
      year: 'In Submission / Prep',
      group: 'preprint',
      category: 'neuro-oncology',
      categoryLabelEn: 'Neuro-Oncology',
      categoryLabelKo: '신경종양학',
      venue: 'Cancers (Submitted)',
      venueMeta: 'Research Article · Neuro-Oncology & Pharmacogenomics',
      statusEn: 'Submitted',
      statusKo: '투고 진행',
      title: 'Lineage and melanocytic state govern basal GPX4 dependency across IDH-wildtype glioblastoma and melanoma',
      authorsHtml: '<strong>Jong Hwi Kim</strong>, Suhmi Chung, Young Hyun Cho†',
      roleEn: '1st Author',
      roleKo: '제1저자',
      links: [
        { labelEn: 'Code (GitHub) ↗', labelKo: '코드 (GitHub) ↗', url: 'https://github.com/paperhwi/BRAF_pigmentation_GPX4_lineage' }
      ],
      pls: {
        questionEn: 'Why do melanoma and IDH-wildtype glioblastoma respond differently to ferroptosis-inducing GPX4 inhibition even when sharing oncogenic MAPK alterations?',
        questionKo: '유사한 MAPK 경로 변이를 공유함에도 흑색종과 IDH-야생형 교모세포종은 왜 페롭토시스(GPX4 억제)에 서로 다른 취약성을 보이는가?',
        bodyEn: 'Using DepMap CRISPR gene-effect profiles and CTRPv2 pharmacological screens across melanoma and glioma lineages, we show that baseline GPX4 dependency is governed primarily by developmental lineage and melanocytic differentiation state rather than BRAF V600E mutation status alone — with transparent reporting of validation boundaries across patient biopsy cohorts.',
        bodyKo: 'DepMap CRISPR 유전자 의존성 데이터와 CTRPv2 약물 스크리닝을 교차 분석한 결과, 기저 GPX4 의존성은 BRAF V600E 변이 여부보다 발생학적 세포 계통과 멜라닌세포 분화 상태에 의해 지배적으로 결정됨을 밝혔습니다.',
        takeawayEn: 'Key takeaway: Targeting ferroptosis requires lineage-aware stratification rather than single-mutation biomarkers.',
        takeawayKo: '핵심 요약: 페롭토시스 표적 치료는 단일 변이보다 세포 계통과 분화 상태를 고려한 층화가 필요합니다.'
      }
    },
    {
      id: 'ms-ovx-ethanol',
      year: 'In Submission / Prep',
      group: 'preprint',
      category: 'multi-organ',
      categoryLabelEn: 'Multi-Organ',
      categoryLabelKo: '다장기 생리학',
      venue: 'J. Cachexia Sarcopenia Muscle (Submitted)',
      venueMeta: 'Research Article · Multi-Organ Systems Physiology',
      statusEn: 'Submitted',
      statusKo: '투고 진행',
      title: 'Four-Organ Transcriptomic and Metabolomic Remodeling Across Bone, Skeletal Muscle, Adipose Tissue, and Liver Under Ovariectomy and Chronic Ethanol Exposure',
      authorsHtml: '<strong>Jong Hwi Kim</strong> et al.',
      roleEn: '1st Author',
      roleKo: '제1저자',
      links: [
        { labelEn: 'Code (GitHub) ↗', labelKo: '코드 (GitHub) ↗', url: 'https://github.com/paperhwi/OVXE_WholeBone_Muscle_axis' }
      ],
      pls: {
        questionEn: 'How do estrogen deficiency and chronic ethanol exposure interact across bone, muscle, adipose tissue, and liver — and how should small-n multi-organ omics be audited for rigor?',
        questionKo: '에스트로겐 결핍과 만성 알코올 노출은 뼈·근육·지방·간 4개 장기에서 어떻게 상호작용하며, 소표본 다장기 오믹스는 어떤 기준으로 감사해야 하는가?',
        bodyEn: 'We built a 2×2 factorial multi-organ analysis separating combined exposure, second-hit, and true interaction contrasts across replicated bulk RNA-seq and targeted metabolomics. Every analytical step enforces DESeq2/edgeR sensitivity concordance, strict LLOQ–ULOQ quantitative grading, contamination auditing, and exact sample-intersection cross-organ testing.',
        bodyKo: '반복 측정된 다장기 bulk RNA-seq과 표적 대사체 데이터를 2×2 요인 설계로 분석하며, 복합 노출·이차 타격·상호작용 대조를 엄밀히 분리했습니다. DESeq2/edgeR 민감도 일치성, LLOQ–ULOQ 정량 범위 감사, 오염 검체 배제 및 공통 개체 교차 검증을 전 과정에 적용했습니다.',
        takeawayEn: 'Key takeaway: Forensic statistical auditing transforms noisy small-n multi-organ data into transparent, falsifiable physiological hypotheses.',
        takeawayKo: '핵심 요약: 철저한 통계·정량 범위 감사는 소표본 다장기 데이터를 투명하고 검증 가능한 생리학적 가설로 바꿉니다.'
      }
    },
    {
      id: 'ms-devcell-alveologenesis',
      year: 'In Submission / Prep',
      group: 'preprint',
      category: 'stem-dev',
      categoryLabelEn: 'Stem Cell & Dev.',
      categoryLabelKo: '줄기세포 · 발생',
      venue: 'Target: Developmental Cell',
      venueMeta: 'Manuscript in preparation',
      statusEn: 'In Preparation',
      statusKo: '투고 준비 중',
      title: 'Lobulo-alveologenesis requires focal fusion with haematopoietic stem cells',
      authorsHtml: 'In-Wook Song, <strong>Jong-Hwi Kim</strong>, Hyun-Young Woo, Kyusang Yoo, Ji-Hoon Kim, Young-Yun Kong†',
      roleEn: '2nd Author',
      roleKo: '제2저자',
      links: [],
      pls: {
        questionEn: 'Do haematopoietic stem cells play a direct non-haematopoietic role in hormone-regulated mammary gland remodeling and lobulo-alveologenesis?',
        questionKo: '조혈줄기세포(HSC)가 조혈 기능을 넘어, 호르몬에 의해 조절되는 유선 조직의 소엽-폐포 형성(lobulo-alveologenesis)에 직접 기여하는가?',
        bodyEn: 'This collaborative study from the Laboratory of Development and Disease Modeling (SNU) investigates how hormone-regulated recruitment and focal interaction of haematopoietic stem cells with mammary luminal epithelial cells drive physiological mammary branching and lobulo-alveologenesis. Detailed mechanistic data remain embargoed prior to publication.',
        bodyKo: '서울대학교 발생및질환모델연구실에서 진행한 연구로, 호르몬 조절 하에 유선으로 유입된 조혈줄기세포가 유선 내강 상피세포와의 국소적 상호작용·융합을 통해 유선 분지 및 소엽-폐포 형성에 기여하는 비조혈 기능을 규명합니다. 세부 기전 데이터는 출판 전 비공개로 유지합니다.',
        takeawayEn: 'Key takeaway: Reveals a non-haematopoietic, hormone-responsive developmental function of haematopoietic stem cells in mammary gland remodeling.',
        takeawayKo: '핵심 요약: 유선 조직 리모델링 과정에서 조혈줄기세포가 수행하는 새로운 비조혈·발생학적 기능을 제시합니다.'
      }
    },
    {
      id: 'ms-natchembio-lysosome',
      year: 'In Submission / Prep',
      group: 'preprint',
      category: 'chemical-biology',
      categoryLabelEn: 'Chemical Biology',
      categoryLabelKo: '화학생물학',
      venue: 'Target: Nature Chemical Biology',
      venueMeta: 'Manuscript in preparation',
      statusEn: 'In Preparation',
      statusKo: '투고 준비 중',
      title: 'Lysosomal fate is governed by the rate of oxidative damage relative to membrane repair',
      authorsHtml: 'Seongeon Jin*, Gyudong Kim*, Soyeong Jin*, <strong>Jonghwi Kim</strong>, Ji-hoon Kim†, Youngdo Jeong†',
      roleEn: '2nd Author',
      roleKo: '제2저자',
      links: [],
      pls: {
        questionEn: 'How do cells decide whether lysosomal oxidative stress resolves via compensatory membrane repair or crosses into irreversible collapse and cell death?',
        questionKo: '세포는 리소좀의 산화적 손상이 보상적 막 수선으로 회복될지, 아니면 비가역적 붕괴와 세포 사멸로 이어질지를 어떤 기준으로 결정하는가?',
        bodyEn: 'Using a lysosome-targeted catalytic system that repurposes endogenous glutathione to tune localized reactive oxygen species generation, this collaborative study with KIST shows that lysosomal fate is governed by kinetic competition between the rate of oxidative damage and ESCRT-mediated membrane repair — even when total oxidative input is matched. Cancer cells with accelerated redox turnover preferentially cross this rate threshold toward irreversible collapse.',
        bodyKo: 'KIST 연구진과의 공동연구로, 내인성 글루타티온(GSH)을 활용해 국소 활성산소(ROS) 생성 속도를 정밀 제어하는 리소좀 표적 촉매 시스템을 구축했습니다. 총 산화 자극량이 같더라도 산화 손상 속도가 ESCRT 매개 막 수선 역량을 초과할 때 리소좀이 비가역적 붕괴로 전환되며, 산화·환원 회전율이 빠른 암세포가 이 속도 임계점을 우선적으로 넘어서 세포 사멸에 취약해짐을 규명했습니다.',
        takeawayEn: 'Key takeaway: Lysosomal membrane collapse follows a kinetic rate threshold against ESCRT repair rather than cumulative oxidative dose alone.',
        takeawayKo: '핵심 요약: 리소좀의 운명은 누적 산화량이 아닌 ESCRT 막 수선 대비 산화 손상 속도의 동역학적 경쟁에 의해 결정됩니다.'
      }
    },
    {
      id: 'ms-seq-atac2scrna',
      year: 'Ongoing Research',
      group: 'ongoing',
      category: 'generative-ai',
      categoryLabelEn: 'Generative AI · ATAC→scRNA',
      categoryLabelKo: '생성형 AI · ATAC→scRNA',
      venue: 'Working Manuscript · Track A-1',
      venueMeta: 'ChromBPNet · Peak-Free Cis-Decoding · OSKMChromatinOpener',
      statusEn: 'In Progress',
      statusKo: '연구 진행 중',
      title: 'SeqATAC2scRNA: Monotonic Sequence-Conditioned Chromatin Decoding Enables Zero-Shot Cross-Tissue ATAC-to-scRNA Translation and Peak-Level OSKM Opening Prediction',
      authorsHtml: '<strong>Jong Hwi Kim</strong>',
      roleEn: '1st Author',
      roleKo: '제1저자',
      links: [
        { labelEn: 'Code (GitHub · Private) ↗', labelKo: '코드 (GitHub · 비공개) ↗', url: 'https://github.com/paperhwi/SeqATAC2scRNA' }
      ],
      pls: {
        questionEn: 'Why do standard ATAC-to-scRNA models collapse across unseen organs and chromosomes, and can chromatin monotonicity with sequence embeddings unlock both zero-shot translation and peak-level chromatin opening prediction?',
        questionKo: '기존 ATAC→scRNA 모델은 왜 미관측 조직과 염색체에서 붕괴하는가? 크로마틴 단조성 원리와 DNA 서열 임베딩으로 제로샷 번역과 피크 단위 크로마틴 개방 예측까지 구현할 수 있는가?',
        bodyEn: 'Diagnosing fixed peak-vocabulary lock-in and signed-attention OOD sign inversion across five zero-leakage OOD regimes, we developed SeqATAC2scRNA: a peak-vocabulary-free and gene-ID-free architecture combining pure-PyTorch ENCODE 4 ChromBPNet embeddings (six germ-layer models), an 8-channel MonotoneCisHead, a static DNA basal head, and bounded non-negative attention. Trained solely on 69,249 human BMMC cells (excluding chr18/19), it ingests 100% native human skin peaks and predicts differential expression across 2,522 shared genes (5-seed log2FC R = 0.5056), 4,459 unseen skin-only genes (R = 0.5157), and 16/16 canonical skin markers across all 5 seeds. Extending to continuous-time chromatin opening on GSE242421 (88,415 cells, 75,000 peaks), OSKMChromatinOpener boosts Double-OOD (chr18/19 × held-out D4/D8/D14/iPSC) De Novo Closed-D0 AUROC from 0.5642 to 0.8149 (BH q = 2.95e-6) and achieves D14 R = 0.8981, powering an end-to-end D0+DNA+OSKM → ΔATAC → ΔscRNA cascade (35/35 manuscript claims programmatically verified; 8 FP16 bundles totaling 139.43 MB).',
        bodyKo: '5단계 무누수 OOD 벤치마크로 고정 피크 어휘와 양방향 부호 어텐션의 OOD 부호 반전 결함을 규명하고, ENCODE 4 ChromBPNet 서열 임베딩·8채널 단조 시스 헤드·정적 DNA 기저 헤드·비음수 제한 어텐션을 결합한 SeqATAC2scRNA를 구축했습니다. 혈액(69,249세포, chr18/19 제외) 단독 학습만으로 인간 피부 100% 네이티브 피크에서 2,522개 공유 유전자(5-seed log2FC R = 0.5056), 4,459개 피부 전용 미관측 유전자(R = 0.5157), 16/16 마커 방향을 전 시드에서 맞췄습니다. 나아가 GSE242421(88,415세포·75,000피크) 기반 OSKMChromatinOpener로 Double-OOD(chr18/19 × 미관측 시점) De Novo 폐쇄→개방 AUROC를 0.5642→0.8149(BH q = 2.95e-6), D14 외삽 R = 0.8981까지 끌어올려 D0+DNA+OSKM → ΔATAC → ΔscRNA 인과 연쇄와 8종 FP16 번들(35/35 수치 검증)을 완성했습니다.',
        takeawayEn: 'Key takeaway: Strict chromatin monotonicity paired with ChromBPNet DNA syntax enables compact, zero-shot cross-tissue ATAC-to-scRNA decoding and peak-level OSKM chromatin-opening prediction.',
        takeawayKo: '핵심 요약: 엄격한 크로마틴 단조성 원리와 ChromBPNet 서열 표현으로 미관측 조직·유전자·염색체 ATAC→scRNA 번역과 피크 단위 OSKM 크로마틴 개방 예측을 통합 구현했습니다.'
      }
    },
    {
      id: 'ms-skinoskm-multiworld',
      year: 'Ongoing Research',
      group: 'ongoing',
      category: 'generative-ai',
      categoryLabelEn: 'Generative AI · Multiome Dynamics',
      categoryLabelKo: '생성형 AI · 멀티오믹스 동역학',
      venue: 'Active Study · Track A-2',
      venueMeta: '196k-Cell Skin Multiome · Coupled Neural SDE · Dual-RL',
      statusEn: 'In Progress',
      statusKo: '연구 진행 중',
      title: 'SkinOSKM-MultiWorld: Dual-Compartment Multiome Partial Reprogramming Dynamics and Constrained Dual-RL Control',
      authorsHtml: '<strong>Jong Hwi Kim</strong>',
      roleEn: '1st Author',
      roleKo: '제1저자',
      links: [
        { labelEn: 'Code (GitHub · Private) ↗', labelKo: '코드 (GitHub · 비공개) ↗', url: 'https://github.com/paperhwi/SeqATAC2scRNA' }
      ],
      pls: {
        questionEn: 'How can we model asynchronous OSKM chromatin-to-RNA dynamics across human epidermal (NHEK) and dermal (HDF) compartments and optimize rejuvenation without pluripotency escape?',
        questionKo: '반응 속도가 다른 인간 피부 표피(NHEK)와 진피(HDF)의 OSKM 크로마틴→전사체 동역학을 동시에 모델링하고, 전분화능 이탈 없이 안전한 부분 리프로그래밍 프로토콜을 최적화할 수 있는가?',
        bodyEn: 'Built on a harmonized 196,291-cell human skin multiome atlas integrating primary dermal fibroblast OSKM timecourses and aged epidermal keratinocyte chromatin (GSE242419, GSE242423, GSE130973, GSE207335), this study pairs a multi-horizon 5-ensemble FiLM Coupled Neural SDE (CoupledSDE v2) with manifold-aware epistemic uncertainty calibration and Dual-RL (trajectory GRPO + joint CMDP/MOPO). Across held-out OOD dynamics splits, CoupledSDE v2 outperforms Waddington-OT, CellFlow, and CellOracle on Sinkhorn W2, Sliced W2 (−22.8% vs W-OT), and MMD, while Dual-RL reduces fibroblast pluripotency tail risk (CVaR95) by 12.6× and flags 40× epistemic uncertainty on unseen keratinocyte perturbation states.',
        bodyKo: '진피 섬유아세포(HDF) OSKM 시계열과 노화 표피 각질형성세포(NHEK) 크로마틴을 통합한 196,291세포 인간 피부 멀티오믹스 아틀라스 위에서 다중 시점 5-앙상블 FiLM 결합 Neural SDE(CoupledSDE v2), 매니폴드 기반 불확실성 보정, 그리고 Dual-RL(GRPO + CMDP/MOPO)을 통합했습니다. 홀드아웃 OOD 동역학 평가에서 Sinkhorn W2·Sliced W2(Waddington-OT 대비 −22.8%)·MMD 전 지표 1위를 달성했고, Dual-RL은 전분화능 꼬리 위험(CVaR95)을 12.6배 낮추며 미관측 표피 섭동 구간의 불확실성을 40배 경보합니다.',
        takeawayEn: 'Key takeaway: Coupled multiome neural SDEs and constrained Dual-RL establish an uncertainty-aware control framework for dual-compartment partial reprogramming.',
        takeawayKo: '핵심 요약: 결합 멀티오믹스 Neural SDE와 제약 조건부 Dual-RL로 표피·진피 이질적 반응 속도를 고려한 불확실성 인지형 부분 리프로그래밍 제어 프레임워크를 구축했습니다.'
      }
    },
    {
      id: 'ms-dna2autocrine',
      year: 'Ongoing Research',
      group: 'ongoing',
      category: 'cancer-genomics',
      categoryLabelEn: 'Cancer Genomics · AI',
      categoryLabelKo: '암 유전체 · AI',
      venue: 'Working Manuscript · Track B',
      venueMeta: 'Strict DNA-Only MonotoneCisDNA · 46/46 Audited · 4.02 MB FP16 CLI',
      statusEn: 'In Progress',
      statusKo: '연구 진행 중',
      title: 'DNA2Autocrine: Strict DNA-Only Monotonic Cis-DNA and Epigenetic Modeling of Cancer Growth-Factor Autonomy, Genome-Wide Amplicon Hitchhikers, and Targeted Dependencies',
      authorsHtml: '<strong>Jong Hwi Kim</strong>',
      roleEn: '1st Author',
      roleKo: '제1저자',
      links: [
        { labelEn: 'Code (GitHub · Private) ↗', labelKo: '코드 (GitHub · 비공개) ↗', url: 'https://github.com/paperhwi/DNA2Autocrine' }
      ],
      pls: {
        questionEn: 'Can tumor-intrinsic growth-factor autonomy, silent genome-wide amplicon hitchhikers, and targeted drug/CRISPR dependencies be predicted strictly from DNA alterations, methylation, and cis-sequence syntax with zero RNA input?',
        questionKo: '추론 시 RNA 없이 종양 DNA의 변이·복제수 문맥·CIMP 보정 메틸화·시스 서열 정보만으로 암세포의 성장인자 자립성, 전유전체 침묵 앰플리콘 히치하이커, 그리고 표적 약물/CRISPR 의존성을 예측할 수 있는가?',
        bodyEn: 'Extending the Chromatin Monotonicity Principle to oncology, DNA2Autocrine integrates 51 curated somatic drivers, PureCN focal CNA and ±2.5 Mb amplicon context, CIMP-disentangled HM450 promoter methylation, and pure-PyTorch GRCh38 ENCODE 4 ChromBPNet + HOCOMOCO v12 motifs through an autograd-verified globally monotone MonotoneCisDNAHead (46/46 claims audited). Across 774 pure solid cell lines (5-fold patient-grouped CV), DNA2Autocrine achieves Core-5 autocrine ρ = 0.6807 (+LightGBM ensemble 0.7052, 24/24 BH q < 0.05) and ranks #1 across all three unseen GI organs under strict leave-one-lineage-out evaluation. It elevates amplicon hitchhiker discrimination from CNA-only AUROC 0.520 (RSPO2 FPR 100%) to 0.973–0.975 (RSPO2/FGF19 FPR 0.0–0.3%) and generalizes genome-wide across 15,527 genes × 2.66M amplified pairs (unseen-gene LOGO & Double-OOD AUROC 0.89–0.91). Zero-shot external validation holds across TCGA Pan-GI (n = 1,104; 23/24 genes BH q < 0.05), premalignant methylation-only cohorts (IM WNT-Brake AUROC = 0.8938; baseline DNA predicts 4-day −Wnt-3A EGF/ADAM17 surge ρ = +0.830), and Sanger+Broad CRISPR / CCLE drugs (EGFR ρ = −0.5066, Afatinib −0.4784, all BH q < 1e-4), distilled into a 4.02 MB FP16 CLI retaining 95.3%–97.9% performance on targeted clinical panels.',
        bodyKo: '크로마틴 단조성 원리를 암 유전체로 확장해 51개 드라이버 변이, PureCN 국소 CNA·±2.5 Mb 앰플리콘 문맥, CIMP 분리 HM450 프로모터 메틸화, ENCODE 4 ChromBPNet·HOCOMOCO v12 시스 서열을 전역 단조 MonotoneCisDNAHead로 통합했습니다(46/46 수치 자동 감사). 774개 순수 고형암 세포주 5-fold 환자군 교차검증에서 Core-5 자율 성장인자 ρ = 0.6807(+LightGBM 0.7052, 24/24 BH q < 0.05) 및 미관측 소화기 3개 장기 LOLO 전 부문 1위를 달성했습니다. 앰플리콘 히치하이커 판별 AUROC를 CNA 단독 0.520(RSPO2 FPR 100%)에서 0.973–0.975(FPR 0.0–0.3%)로 끌어올렸으며, 전유전체 15,527유전자×266만 증폭 쌍에서도 미관측 유전자·염색체 Double-OOD AUROC 0.89–0.91을 검증했습니다. 외부 TCGA Pan-GI(1,104례, 23/24 BH q < 0.05), 전암 메틸화 단독 제로샷(장상피화생 WNT-Brake AUROC 0.8938, −Wnt-3A EGF 급증 ρ = +0.830), CRISPR·약물 검증(EGFR ρ = −0.5066, Afatinib −0.4784, BH q < 1e-4)을 통과했고, 표적 임상 패널 증류(95.3%–97.9% 유지) 기반 4.02 MB FP16 CLI까지 패키징했습니다.',
        takeawayEn: 'Key takeaway: Globally monotone cis-DNA + epigenetic modeling predicts cancer growth-factor autonomy, genome-wide amplicon hitchhikers, and targeted drug/CRISPR vulnerabilities strictly from DNA.',
        takeawayKo: '핵심 요약: 전역 단조 시스-DNA·후성유전 모델링으로 RNA 없이 암세포의 성장인자 자립성, 전유전체 침묵 앰플리콘 히치하이커, 그리고 표적 약물·CRISPR 취약성을 정밀 예측합니다.'
      }
    },
    {
      id: 'ms-mito-progenitor-proliferation',
      year: 'Ongoing Research',
      group: 'ongoing',
      category: 'stem-dev',
      categoryLabelEn: 'Stem Cell & Dev.',
      categoryLabelKo: '줄기세포 · 발생',
      venue: 'Active Study · Wet Lab',
      venueMeta: 'Primary Co-Culture · FACS · Intercellular Organelle Transfer',
      statusEn: 'In Progress',
      statusKo: '연구 진행 중',
      title: 'Mitochondria Transfer-Mediated Progenitor Proliferation in Physiological Mammary Tissue Remodeling',
      authorsHtml: '<strong>Jong Hwi Kim</strong> et al.',
      roleEn: '1st Author',
      roleKo: '제1저자',
      links: [],
      pls: {
        questionEn: 'How does intercellular mitochondrial transfer from extravascular haematopoietic stem cells regulate epithelial progenitor proliferation during physiological mammary remodeling?',
        questionKo: '혈관 외 유선 조혈줄기세포로부터 상피 전구세포로의 세포 간 미토콘드리아 전달이 생리적 조직 리모델링 과정에서 전구세포 증식을 어떻게 조절하는가?',
        bodyEn: 'Building on our finding of focal haematopoietic stem cell interactions in the mouse mammary gland, this wet-lab study uses primary murine co-culture, multiparameter FACS, and organelle-fate imaging to dissect how contact-dependent mitochondrial transfer couples organelle quality control with epithelial progenitor proliferation and remodeling competence. Specific molecular mediators, perturbation targets, and unpublished assay readouts remain strictly embargoed prior to patent filing and publication.',
        bodyKo: '마우스 유선에서의 조혈줄기세포-상피세포 국소 상호작용 연구를 확장해, 일차 마우스 공배양·다색 유세포 분석·세포소기관 이미징으로 접촉 의존적 미토콘드리아 전달이 세포소기관 품질 관리와 상피 전구세포 증식 및 리모델링 역량을 연결하는 기전을 규명하고 있습니다. 세부 매개 인자와 미출판 실험 수치는 특허 출원 및 논문 투고 전까지 비공개로 유지합니다.',
        takeawayEn: 'Key takeaway: Investigates how contact-dependent intercellular mitochondrial transfer links organelle handling to epithelial progenitor proliferation (embargoed prior to publication).',
        takeawayKo: '핵심 요약: 접촉 의존적 세포 간 미토콘드리아 전달이 상피 전구세포의 증식과 조직 리모델링을 촉진하는 생리적 기전을 탐구합니다 (출판 전 세부 비공개).'
      }
    },
    {
      id: 'ms-mammary-bcell-igd',
      year: 'Ongoing Research',
      group: 'ongoing',
      category: 'immunology',
      categoryLabelEn: 'Tissue Immunology',
      categoryLabelKo: '조직 면역학',
      venue: 'Working Manuscript · Wet + Dry',
      venueMeta: 'BD Rhapsody scRNA-seq · BAM Splicing Audit · Cross-Lab 10x · FACS',
      statusEn: 'In Progress',
      statusKo: '연구 진행 중',
      title: 'Post-Translational Surface IgD Silencing and Niche Imprinting in Mature Mammary Gland B Lymphocytes',
      authorsHtml: '<strong>Jong Hwi Kim</strong> et al.',
      roleEn: '1st Author',
      roleKo: '제1저자',
      links: [],
      pls: {
        questionEn: 'How do mature, non-class-switched mammary gland B2 lymphocytes extinguish surface IgD and B220 while retaining intact membrane-bound Ighd transcripts?',
        questionKo: '마우스 유선에 자리 잡은 non-class-switched 성숙 B2 림프구는 온전한 막형 Ighd mRNA를 유지하면서도 어떻게 표면 IgD와 B220 발현을 선택적으로 침묵시키는가?',
        bodyEn: 'Using gentle enzymatic dissociation validated on splenic controls (preserving splenic surface IgD), BD Rhapsody scRNA-seq, empty-droplet ambient decontamination (≤0.8% ambient Ighd), 80.1 GB raw BAM read-level splicing/poly(A) auditing (99.54% δM membrane isoform, 98.1–98.3% Ptprc exon 4–6 inclusion, 100% polyclonal germline IGH CDR3), and cross-laboratory replication across three independent labs (BD Rhapsody + two 10x cohorts), we show that mammary B220low IgM+ IgD− B cells bypass all classical pre-translational IgD-silencing pathways. Instead, conserved post-translational BCR-remodeling signatures — including selective Cd79b and Ptprcap depletion, glycosphingolipid/glycosylation remodeling, and Nr4a1/Satb1/Rel transcriptional axes — are currently undergoing staged wet-lab functional validation.',
        bodyKo: '비장 대조군에서 표면 IgD가 보존됨을 확인한 온화한 해리 프로토콜, BD Rhapsody scRNA-seq, 빈 드롭렛 보정(≤0.8% ambient), 80.1 GB 원본 BAM 리드 단위 스플라이싱·poly(A) 감사(99.54% 막형 δM, 98.1–98.3% Ptprc 엑손 4–6 포함, 100% 다클론 germline IGH CDR3), 그리고 3개 독립 연구실(BD Rhapsody + 10x 2종) 교차 검증을 결합해, 유선 B220low IgM+ IgD− B2 세포에서 번역 이전 단계의 IgD 소실 가설을 모두 배제했습니다. 현재 보존된 번역 이후 BCR 재편 축(Cd79b·Ptprcap 선택 고갈, 지질 뗏목·당화 재편, Nr4a1/Satb1/Rel 축)에 대한 단계적 wet-lab 검증을 진행 중입니다.',
        takeawayEn: 'Key takeaway: Defines a ZFP318-independent, non-class-switched post-translational surface IgD silencing program imprinted by the mammary niche.',
        takeawayKo: '핵심 요약: 유선 미세환경이 각인하는 ZFP318-비의존적·비전환형 번역 이후 표면 IgD 침묵 프로그램을 단일세포·원본 BAM 감사와 단계적 실험으로 규명하고 있습니다.'
      }
    }
  ],

  updates: [
    {
      date: 'Dec 2026',
      kind: 'project',
      kindEn: 'SUBMISSION',
      kindKo: '논문 투고',
      htmlEn: '<strong>PBiSC</strong> — a label-free sparse diffusion model for bulk-to-single-cell blood profiles (<a class="text-link" href="https://www.virtualhumanlab.com/ko/" target="_blank" rel="noopener">Virtual Human Lab ↗</a>) — was submitted to <em>Science Advances</em> (co-1st author). Code is public on <a class="text-link" href="https://github.com/paperhwi/PBISC_scRNAseq" target="_blank" rel="noopener">GitHub ↗</a>.',
      htmlKo: '<a class="text-link" href="https://www.virtualhumanlab.com/ko/" target="_blank" rel="noopener">Virtual Human Lab ↗</a>에서 진행한 <strong>PBiSC</strong>(bulk 혈액 RNA-seq 기반 라벨 프리 단일세포 생성 희소 확산 모델) 논문을 <em>Science Advances</em>에 투고했습니다 (공동 제1저자). 코드는 <a class="text-link" href="https://github.com/paperhwi/PBISC_scRNAseq" target="_blank" rel="noopener">GitHub ↗</a>에 공개되어 있습니다.'
    },
    {
      date: 'Nov 17, 2026',
      kind: 'pub',
      kindEn: 'PUBLICATION',
      kindKo: '논문 출판',
      htmlEn: 'Our pediatric diffuse high-grade glioma immune-state study was published in <em>Cancers</em> (2nd author). <a class="text-link" href="https://doi.org/10.3390/cancers18223680" target="_blank" rel="noopener">DOI ↗</a> · <a class="text-link" href="publications/#cancers-2026-phgg">summary →</a>',
      htmlKo: '소아 미만성 고등급 신경교종의 전사체 면역 상태와 생존에 관한 논문이 <em>Cancers</em>에 출판되었습니다 (제2저자). <a class="text-link" href="https://doi.org/10.3390/cancers18223680" target="_blank" rel="noopener">DOI ↗</a> · <a class="text-link" href="publications/#cancers-2026-phgg">요약 →</a>'
    },
    {
      date: 'Sep 2026',
      kind: 'pub',
      kindEn: 'PUBLICATION',
      kindKo: '논문 출판',
      htmlEn: 'Collaborative glioblastoma study on the <strong>ZIC3</strong> developmental transcriptional axis was published in <em>Neurochirurgie</em> (2nd author). <a class="text-link" href="https://doi.org/10.1016/j.neuchi.2026.101864" target="_blank" rel="noopener">DOI ↗</a> · <a class="text-link" href="https://pubmed.ncbi.nlm.nih.gov/42562067/" target="_blank" rel="noopener">PubMed ↗</a>',
      htmlKo: 'IDH-야생형 교모세포종에서의 <strong>ZIC3</strong> 발생 전사 축에 관한 공동연구가 <em>Neurochirurgie</em>에 출판되었습니다 (제2저자). <a class="text-link" href="https://doi.org/10.1016/j.neuchi.2026.101864" target="_blank" rel="noopener">DOI ↗</a> · <a class="text-link" href="https://pubmed.ncbi.nlm.nih.gov/42562067/" target="_blank" rel="noopener">PubMed ↗</a>'
    },
    {
      date: '2026',
      kind: 'note',
      kindEn: 'COMMUNITY',
      kindKo: '학술 기획',
      htmlEn: 'Serving as Chair of the SNU School of Biological Sciences Graduate Student Council and Lead Organizer of the <strong>SNU Bio Symposium</strong>, alongside building <a class="text-link" href="consulting/">MediBioDraft →</a>.',
      htmlKo: '서울대학교 생명과학부 대학원 자치회장 및 <strong>SNU Bio Symposium</strong> 총괄기획을 맡으며, 임상·오믹스 연구 분석 플랫폼 <a class="text-link" href="consulting/">MediBioDraft →</a>를 운영하고 있습니다.'
    }
  ]
};
