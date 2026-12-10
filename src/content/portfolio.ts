/*
  모든 문구는 이 파일에서만 관리합니다.
*/

export type HeroPiece = { text: string; box?: boolean };

/** 히어로 헤드라인. box: true 인 조각은 박스 안에서 글자가 차례로 올라옵니다. */
const heroLines: HeroPiece[][] = [
  [
    { text: "AI의 연산", box: true },
    { text: "과" },
  ],
  [
    { text: "인간의 직관", box: true },
    { text: "이" },
  ],
  [
    { text: "만나는 " },
    { text: "접점", box: true },
    { text: "을" },
  ],
  [
    { text: "설계", box: true },
    { text: "합니다." },
  ],
];

export const profile = {
  name: "박정민",
  nameEn: "Jeongmin Park",
  headline: "AI의 연산과 인간의 직관이 만나는 접점을 설계합니다.",
  heroLines,
  /** 메타 description에 씁니다. */
  sub: "현업의 반복 업무에서 병목을 찾아 AI로 자동화하고, 오류를 직접 찾아 고치고, 실제로 쓰이게 배포하는 AX 실행가 박정민입니다.",
  email: "pjm010429@naver.com",
  /** 자기소개 사진. public/ 기준 경로와 원본 픽셀 크기 */
  photo: { src: "/profile.webp", width: 640, height: 823 },
  links: [
    { label: "GitHub", href: "https://github.com/jeongminnnnni" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/jeong-min-park-60566139a",
    },
  ],
};

/** 헤더 내비. sections: 스크롤 스파이에서 이 항목을 활성화할 섹션 id 목록 */
export const nav = [
  { id: "about", label: "About", sections: ["about"] },
  { id: "work", label: "Work", sections: ["work", "categories"] },
  { id: "contact", label: "Contact", sections: ["contact"] },
];

export const about = {
  lead: "비즈니스 기획, AI, 개발을 한 흐름으로 연결합니다.",
  body: [
    "일상의 불편부터 기업의 문제까지, AI를 활용해 해결할 수 있는 방법을 고민하며 아이디어 → 문제 정의 → 서비스 설계 → 구현의 전 과정을 경험했습니다. 기획, AI, 개발, 디자인 등 서로 다른 역할의 언어를 이해하고 각자의 관점을 연결해 하나의 결과물로 만드는 데 강점이 있습니다.",
  ],
  philosophyLabel: "Design Philosophy",
  philosophy:
    "AI의 창의적 생성과 생산성을 극대화하고 최종 판단은 도메인 지식과 규칙 기반 구조로 통제해 틀려도 정답이 살아남는 시스템을 구축합니다.",
};

export type SkillGroup = { title: string; items: string[] };

export const skills: SkillGroup[] = [
  {
    title: "AI / AX",
    items: [
      "RAG 진단과 고도화: 청킹 정책, 하이브리드 검색, RRF",
      "Guardrail 기반 LLM + Rule 하이브리드 구조 설계",
      "QLoRA 기반 SFT 파인튜닝",
    ],
  },
  {
    title: "데이터",
    items: [
      "Python 기반 통계, ML 비교 실험",
      "시계열 예측 방법론 비교"
    ],
  },
  {
    title: "개발",
    items: [
      "React / Next.js / TypeScript 기반 프론트엔드 개발",
      "REST API 기반 콘텐츠 구조 구현",
      "FastAPI, Flask 기반 백엔드 구축",
      "Figma 와이어프레임 및 UI/UX 디자인",
    ],
  },
  {
    title: "기획 / PM",
    items: [
      "PRD 작성, 화면설계",
      "P0 / P1 / P2 우선순위 전략",
      "C-level을 포함한 이해관계자 커뮤니케이션",
    ],
  },
];

export type ExperienceItem = {
  org: string;
  role: string;
  period: string;
  ongoing?: boolean;
  bullets: string[];
};

export const experience: ExperienceItem[] = [
  {
    org: "한국능률협회컨설팅(KMAC) AI·빅데이터본부",
    role: "AX 컨설팅 프로젝트 어시스턴트",
    period: "2026.07 — 현재",
    ongoing: true,
    bullets: [
      "중소기업 대상 AX 및 데이터 컨설팅 프로젝트에서 사내 RAG 챗봇 고도화, 거래량 예측 적용가능성 진단 참여",
      "정부 지원 DX 적용지원 사업 참여 기업의 C-level 대상 요구사항 정의, 집체교육 현장 지원",
      "교육 영상 후처리 자동화 파이프라인을 단독 구축해 게시용 영상 6편 제작, 실시간 강의 미참여 51개 기업이 포털로 교육 참여",
    ],
  },
];

/** 수상과 선정. 자기소개 카드에 한 줄씩 나옵니다. */
export const awards: string[] = [
  "2025 AI·SW융합 우수성괴 발표 대회 우수상",
  "AI 융합 기획자 양성과정 우수상",
  "9th UMC Hackathon 우수상",
  "하나 청년 금융인재 양성 프로젝트 221팀 중 13팀 최종 선발",
  "「2026 데이터 문제해결은행 우수사례집」 컨설팅 참여 프로젝트 6건 수록",
];

/** 자기소개 카드의 주요 프로젝트. id는 projects의 id, result는 한 줄 성과. */
export const highlights: { id: string; result: string }[] = [
  { id: "video-pipeline", result: "녹화본 1편당 사람 작업 12~14시간 → 30분" },
  { id: "logistics-rag", result: "후속 질문 정답률 47% → 97%" },
  { id: "motion-report", result: "핵심 소견 재현율 50% → 89%" },
  { id: "festival-chatbot", result: "실제 방문객 문의 68% 자체 응대" },
  { id: "enoughu-draft", result: "근거 없는 숫자 초안 8.7% → 0.9%" },
  { id: "menu-ai", result: "Guardrail 구조로 마진 위반율 0%" },
];

export type EducationRow = { title: string; detail: string };

export const education: EducationRow[] = [
  { title: "중앙대학교 예술공학부 (컴퓨터·정보통신 계열, 공학사)", detail: "4학년 재학, 졸업 예정, 학점 4.09" },
  { title: "Google Analytics Certification", detail: "Google" },
  { title: "TOEIC Speaking", detail: "Intermediate High" },
  { title: "AI for Future Workforce", detail: "AI 기술 구조와 이를 활용한 서비스 기획 방법론 학습"},
  { title: "하나 청년 금융인재 양성 프로젝트 소프트웨어 교육", detail: "금융 서비스 개발에 필요한 소프트웨어 전반 교육과정 이수"}
];

export type CategoryId = "ai" | "ax" | "product";

export type ProjectBlock = { label: string; body: string[] };

/** 숫자 타일. value 안의 "→"는 전후 비교로 그려집니다. */
export type Metric = { value: string; label: string };

/**
 * 아키텍처·프로세스 도식의 한 단계.
 * data: 원통(데이터 소스, items가 있으면 원통 여러 개) / base: 흰 박스 / gray·blue·green: 묶음 박스
 * outline: 강조 테두리 / dark: 결과·산출물
 */
export type FlowTone = "data" | "base" | "gray" | "blue" | "green" | "outline" | "dark";
export type FlowStep = { title: string; tone: FlowTone; note?: string; items?: string[] };
/** rows: 줄마다 왼쪽 → 오른쪽으로 흐르고, 다음 줄로 이어집니다. 한 줄에 3~4단계까지. */
export type Diagram = { title: string; rows: FlowStep[][]; footnote?: string };

/**
 * 프로젝트 사진·영상. src는 public/ 기준 경로, width·height는 원본 픽셀 크기.
 * at: lead = 도식 앞(시연, 화면) / result = 본문 뒤(결과 차트). 기본 lead.
 * frame: browser = 데스크톱 창 / phone = 휴대폰 / none = 테두리만. 기본 none.
 */
export type Media = {
  kind: "video" | "image";
  src: string;
  poster?: string;
  width: number;
  height: number;
  caption: string;
  frame?: "browser" | "phone" | "none";
  at?: "lead" | "result";
  /** 휴대폰 목업이 여러 개 나란히 놓일 때 화면 위에 붙는 짧은 꼬리표 */
  label?: string;
};

export type Project = {
  id: string;
  title: string;
  meta: string;
  summary: string;
  role: string;
  blocks: ProjectBlock[];
  stack: string[];
  /** 프로젝트는 카테고리 하나에만 속합니다. */
  category: CategoryId;
  metrics?: Metric[];
  diagram?: Diagram;
  media?: Media[];
};

export const projects: Project[] = [
  {
    id: "video-pipeline",
    title: "교육 영상 후처리 자동화 파이프라인",
    meta: "KMAC AX 컨설팅 / 업무 자동화 / 단독 수행",
    summary: "녹화본 하나에 사람 작업 12~14시간 → 약 30분",
    role: "설계, 구현, 검증, 문서화까지 단독으로 수행했습니다.",
    blocks: [
      {
        label: "목표",
        body: [
          "실시간 교육에 불참한 기업도 이수할 수 있도록 강의 녹화본을 사업 포털에 게시하는데, 편당 6~7시간 걸리던 후처리를 담당자가 바뀌어도 반복 사용할 수 있는 구조로 자동화",
        ],
      },
      {
        label: "한 일",
        body: [
          "쉬는시간 확정과 자막 교정 채택처럼 사람이 판단할 지점만 남기고 구간 탐지, 음성 인식 자막, 웹캠 마스킹, 분할을 단일 FFmpeg 파이프라인으로 통합",
          "자막 오인식 후보를 AI가 전수 탐지하고 사람은 채택만 판정하는 검증 단계 구축",
          "검증 중 자막이 최대 25초간 남는 표시시간 결함을 직접 발견해 수정",
          "영상별 설정을 JSON으로 분리하고 인수인계 문서 작성",
        ],
      },
      {
        label: "결과",
        body: [
          "녹화본 하나(게시본 2편)에 사람 작업 약 30분 + 무인 처리 약 1.5시간",
          "녹화본 3편 → 게시용 6편",
          "실시간 강의에 참여하지 못한 51개 기업이 포털로 교육에 참여(사업 보고자료 기준)",
        ],
      },
    ],
    stack: ["Python", "faster-whisper large-v3", "FFmpeg"],
    category: "ai",
    metrics: [
      { value: "12~14h → 30m", label: "녹화본 1편당 사람 작업" },
      { value: "3 → 6편", label: "녹화본 → 게시용 영상" },
      { value: "51개", label: "포털로 교육에 참여한 기업" },
    ],
    diagram: {
      title: "영상 후처리 파이프라인",
      rows: [
        [
          { title: "입력", tone: "data", items: ["강의 녹화본", "영상별 설정 JSON"] },
          { title: "자동 분석", tone: "gray", items: ["쉬는시간 구간 탐지", "음성 인식 자막 (faster-whisper)"] },
          { title: "AI 전수 검증", tone: "blue", items: ["자막 오인식 후보 탐지", "자막 표시시간 점검"] },
        ],
        [
          { title: "사람 판단", tone: "green", items: ["쉬는시간 확정", "교정안 채택"] },
          { title: "단일 FFmpeg 렌더링", tone: "outline", note: "웹캠 마스킹 · 자막 합성 · 분할" },
          { title: "게시용 영상", tone: "dark", note: "무인 처리 약 1.5시간" },
        ],
      ],
      footnote: "사람은 판단이 필요한 두 지점만 맡고, 나머지는 담당자가 바뀌어도 같은 설정으로 다시 돌립니다.",
    },
  },
  {
    id: "logistics-rag",
    title: "해운물류기업 사내 지식검색 RAG 챗봇 고도화",
    meta: "KMAC AX 컨설팅 / 고객사 프로젝트",
    summary: "후속 질문 정답률 47% → 97%",
    role: "문제 정의, 검증 설계, 구현, 고객 보고를 맡았습니다. 최종 방향은 시니어가 결정했습니다.",
    blocks: [
      {
        label: "목표",
        body: [
          "검색 대상 메일을 직원 1명분 2.2만 통에서 3명분 5.4만 통으로 넓혀도 정확도를 지키고, \"그 사람 회사는?\" 같은 후속 질문에도 답하는 챗봇",
        ],
      },
      {
        label: "한 일",
        body: [
          "대화 이력 토큰을 늘려 달라는 고객 요청대로 숫자부터 바꾸지 않고, 시스템 구조를 먼저 파악해 원인이 대화 처리 구조에 있음을 확인",
          "실제 실패 사례 기반 평가셋으로 수정마다 회귀 검증",
          "메일 원문의 56%가 반복 인용임을 측정해 청킹 재설계",
          "답변 문장별 출처칩과 근거 카드 추가",
        ],
      },
      {
        label: "결과",
        body: [
          "토큰 예산 그대로 구조 6건만 수정해 정답 15 → 26턴",
          "실패 사례 평가셋 기준 연속 대화 정답률 약 60% → 97%, 후속 질문 정답률 47% → 97%",
          "답변 생성 시간 14.8초 → 7.4초",
          "메일당 청크 약 69% 감소, 근거 카드 LLM 비용 추가 0",
        ],
      },
    ],
    stack: [
      "bge-m3",
      "ChromaDB",
      "BM25 + RRF",
      "gpt-oss:120b",
      "Ollama",
      "FastAPI",
      "Open WebUI",
    ],
    category: "ai",
    metrics: [
      { value: "47 → 97%", label: "후속 질문 정답률" },
      { value: "14.8 → 7.4초", label: "답변 생성 시간" },
      { value: "−69%", label: "메일당 청크 수" },
      { value: "0원", label: "근거 카드 추가 LLM 비용" },
    ],
    diagram: {
      title: "사내 메일 지식검색 RAG 구조",
      rows: [
        [
          { title: "데이터", tone: "data", items: ["메일 5.4만 통", "직원 3명분"] },
          { title: "인덱싱", tone: "gray", items: ["반복 인용 제거 청킹", "bge-m3 임베딩 → ChromaDB"] },
          { title: "대화 처리", tone: "blue", items: ["후속 질문 맥락 반영", "토큰 예산 그대로 구조 6건 수정"] },
        ],
        [
          { title: "하이브리드 검색", tone: "gray", items: ["BM25 + 벡터 검색", "RRF 순위 결합"] },
          { title: "답변 생성", tone: "green", items: ["gpt-oss:120b (Ollama)", "문장별 출처칩 · 근거 카드"] },
          { title: "사내 채팅 화면", tone: "dark", note: "FastAPI · Open WebUI" },
        ],
      ],
      footnote: "모든 수정은 실제 실패 사례로 만든 평가셋으로 회귀 검증했습니다.",
    },
    media: [
      {
        kind: "video",
        src: "/media/logistics-rag-demo.mp4",
        poster: "/media/logistics-rag-demo-poster.webp",
        width: 1600,
        height: 832,
        frame: "browser",
        caption: "질문하면 규정 표와 함께 답하고, 출처칩을 누르면 근거 메일 원문이 열립니다. (고객사 정보 마스킹)",
      },
    ],
  },
  {
    id: "motion-report",
    title: "운동역학 측정 데이터 AI 리포트 자동 생성 — 스포츠 헬스케어 기업",
    meta: "KMAC AX 컨설팅 / 고객사 프로젝트 / 공식 우수사례 수록",
    summary: "핵심 소견 재현율 50% → 89%, 리포트당 해석 오류 10.5건 → 0.5건",
    role: "측정 데이터 정제, 교차분석 규칙과 프롬프트 설계, 비교 평가를 맡았습니다.",
    blocks: [
      {
        label: "상황",
        body: [
          "선수의 근력 검사, 3D 동작, 지면반력을 측정해 AI 리포트로 전달하는 기업이었는데, 근력과 동작을 따로 해석해 둘의 연관성을 설명하지 못했습니다.",
          "55개 시트의 측정 원자료를 정리 없이 AI에 넣는 구조라, 왼쪽과 오른쪽을 혼동하거나 근거가 불분명한 수치를 쓰는 오류가 반복됐습니다.",
        ],
      },
      {
        label: "한 일",
        body: [
          "통합 워크북(18MB)의 측정 항목 7,686개를 선수별 분석용 데이터(68KB)로 정리했습니다. 좌우 혼동의 원인이던 힘판 명칭을 통일하고, 다시 계산한 평균값을 원본과 대조해 전 항목 일치를 확인했습니다.",
          "전문가가 손으로 하던 근력–동작 교차 해석을 6개 규칙으로 정의했습니다. 근력 좌우 차이와 추진 출력, 최대 토크 각도와 점프 관절 각도, 근지구력과 착지 부하를 연결합니다.",
          "소견(방향, 근거 수치, 주의사항)은 코드가 규칙대로 뽑고, LLM은 그것을 쉬운 문장으로 옮기기만 하도록 역할을 나눴습니다. 읽기·해석·표현 규칙 35개를 프롬프트에 반영했습니다.",
          "정답 소견 9개와 오류 유형 9개를 기준으로 기존 방식, 데이터 정리만 한 방식, 개선안을 비교 평가했습니다.",
        ],
      },
      {
        label: "결과",
        body: [
          "「2026 데이터 문제해결은행 우수사례집」에 우수사례로 공식 수록",
          "데이터 정리만으로 리포트당 해석 오류 10.5건 → 6.25건, 배율 과장 표현 25건 → 1건",
          "개선안 핵심 소견 재현율 50% → 89%, 근력–동작 통합 소견 0% → 100%, 해석 오류 0.5건, 근거 없는 수치 0%",
          "오픈소스 모델에서도 재현율 100%, 해석 오류 0건. AI 입력 데이터 약 92% 감소, 건당 비용 약 68% 절감",
        ],
      },
    ],
    stack: ["Python", "pandas", "LLM 프롬프트 설계"],
    category: "ai",
    metrics: [
      { value: "50 → 89%", label: "핵심 소견 재현율" },
      { value: "10.5 → 0.5건", label: "리포트당 해석 오류" },
      { value: "−92%", label: "AI 입력 데이터 양" },
      { value: "−68%", label: "리포트 건당 비용" },
    ],
    diagram: {
      title: "AI 운동 분석 리포트 생성 구조",
      rows: [
        [
          { title: "데이터 수집", tone: "data", items: ["등속성 근력 데이터", "3D 동작 · 지면반력"] },
          { title: "데이터 정제", tone: "gray", items: ["55개 시트 18MB → 선수별 68KB", "힘판 좌우 명칭 통일", "측정 시점 오검출 제외", "7,686개 항목 원본 대조"] },
          { title: "근력–동작 교차분석 (6개 규칙)", tone: "blue", items: ["근력 좌우차 ↔ 추진 출력", "최대 토크 각도 ↔ 점프 관절 각도", "근지구력 ↔ 착지 부하"] },
        ],
        [
          { title: "소견 추출 (코드)", tone: "dark", note: "방향 · 근거 수치 · 주의사항" },
          { title: "프롬프트 규칙 35개", tone: "green", items: ["데이터 읽기 · 해석 규칙", "표현 · 서술 규칙"] },
          { title: "LLM 리포트 생성", tone: "outline", note: "소견을 선수 눈높이 문장으로" },
        ],
      ],
      footnote: "판정은 코드가, 문장은 LLM이 맡아 모델을 바꿔도 같은 소견이 나옵니다.",
    },
    media: [
      {
        kind: "image",
        src: "/media/yscan-report-ui.webp",
        width: 1600,
        height: 865,
        frame: "browser",
        caption: "생성된 리포트 화면. 근력과 실제 점프 동작을 연결한 우선순위 소견을 보여 줍니다. (측정값 마스킹)",
      },
      {
        kind: "image",
        src: "/media/yscan-result-chart.webp",
        width: 1400,
        height: 1295,
        at: "result",
        caption: "기존 방식 · 데이터 정리 · 개선안의 리포트 정확도와 오류 비교",
      },
    ],
  },
  {
    id: "menu-ai",
    title: "신메뉴 추천 AI — 마진 제약 보장 소상공인 신메뉴 추천",
    meta: "2인 팀 / 시스템 설계, SFT, Guardrail",
    summary:
      "\"생성은 LLM, 신뢰성은 Guardrail\"이라는 하이브리드 구조로, 마진 위반 메뉴를 구조적으로 차단한 AI 시스템",
    role: "2인 팀에서 시스템 설계, SFT 학습, Guardrail 구현, 실험까지 전 과정을 단독으로 수행했습니다.",
    blocks: [
      {
        label: "문제",
        body: [
          "LLM이 생성하는 메뉴 제안은 창의적이지만 원가와 마진 조건을 지키지 못하는 경우가 잦습니다. 소상공인에게는 마진을 위반하는 제안이 하나라도 섞이면 신뢰할 수 없는 도구가 됩니다.",
        ],
      },
      {
        label: "구조 설계",
        body: [
          "Qwen3-4B를 QLoRA로 SFT하여 생성 결과가 실제 원가에 근접하도록 학습했습니다.",
          "생성 결과를 규칙 기반 Guardrail이 마진 조건으로 검사해 위반 메뉴를 구조적으로 차단합니다. 모델이 틀려도 최종 출력에서 위반이 살아남지 않습니다.",
        ],
      },
      {
        label: "검증",
        body: [
          "SFT로 원가 근접율 7.5% → 35%",
          "Guardrail 구조로 마진 위반율 0%",
        ],
      },
    ],
    stack: ["Qwen3-4B", "QLoRA", "Python"],
    category: "ai",
    metrics: [
      { value: "0%", label: "최종 출력 마진 위반율" },
      { value: "7.5 → 35%", label: "SFT 후 원가 근접율" },
    ],
    diagram: {
      title: "생성은 LLM, 신뢰성은 Guardrail",
      rows: [
        [
          { title: "입력", tone: "data", items: ["가게 · 메뉴 정보", "재료 원가"] },
          { title: "메뉴 생성", tone: "green", items: ["Qwen3-4B", "QLoRA SFT로 원가 근접 학습"] },
          { title: "Guardrail", tone: "blue", items: ["마진 조건 규칙 검사", "위반 메뉴 차단"] },
          { title: "최종 추천", tone: "dark", note: "마진 위반 0%" },
        ],
      ],
      footnote: "모델이 틀려도 규칙이 마지막에 걸러, 위반 메뉴가 최종 출력에 남지 않습니다.",
    },
  },
  {
    id: "skin-diagnosis",
    title: "화장품 기업 피부 상태 진단 모델",
    meta: "KMAC 고도화 컨설팅 / 부산테크노파크 주관 / 4차 활용 컨설팅 단독 수행",
    summary:
      "한 사람의 여러 사진이 피부가 아니라 얼굴 형상을 학습시키지 않도록, 1인 1장 원칙으로 학습 데이터를 설계한 이미지 분류 모델",
    role: "4차 활용 컨설팅에서 피부 상태 진단 모델의 데이터 구성, 학습, 보고를 단독으로 수행했습니다.",
    blocks: [
      {
        label: "문제",
        body: [
          "고객사 요청으로 이미지 기반 피부 상태 진단 모델이 과업에 추가되었습니다. 학습에는 성인 1,072명의 얼굴 부위별 사진과 측정 수분값을 담은 AI Hub 공개 데이터 「한국인 피부상태 측정 데이터」를 사용했습니다.",
        ],
      },
      {
        label: "데이터 설계",
        body: [
          "한 사람을 여러 각도로 찍은 데이터라 모델이 피부가 아니라 얼굴 형상을 외울 수 있다고 판단했습니다. 그래서 한 사람당 대표 이미지 1장만 쓰는 1인 1장 원칙을 세우고, 부족한 양은 증강으로 보완했습니다.",
          "수분값 분포의 하위 30%를 건조, 상위 30%를 촉촉으로 라벨링하고 중간 40%는 제외했습니다.",
          "턱 부위 수분값은 턱 전체에 해당하는 측정값이라, 측정 단위에 맞춰 224×224px 격자로 분할했습니다.",
        ],
      },
      {
        label: "보고",
        body: [
          "검증 정확도 66%, 그리고 건조 72%와 촉촉 58%로 갈린 클래스별 비대칭을 숨기지 않고 그대로 보고했습니다. 정확도보다 먼저 \"모델이 무엇을 외울 수 있는가\"를 확인하는 것이 이 과제의 핵심이었습니다.",
        ],
      },
    ],
    stack: ["Python", "이미지 분류 모델", "Image Augmentation"],
    category: "ai",
    metrics: [
      { value: "1,072명", label: "학습 데이터 (AI Hub)" },
      { value: "66%", label: "검증 정확도" },
      { value: "72 / 58%", label: "건조 / 촉촉 클래스별 정확도" },
    ],
    diagram: {
      title: "피부 상태 진단 모델 데이터 설계",
      rows: [
        [
          { title: "데이터", tone: "data", items: ["피부상태 측정 데이터", "부위별 사진 + 수분값"] },
          { title: "샘플 설계", tone: "gray", items: ["1인 1장 대표 이미지", "부족한 양은 증강"] },
          { title: "라벨링", tone: "blue", items: ["하위 30% 건조 · 상위 30% 촉촉", "중간 40% 제외", "턱 부위 224px 격자 분할"] },
        ],
        [
          { title: "이미지 분류 학습", tone: "green", note: "얼굴 형상 암기 방지" },
          { title: "결과 보고", tone: "dark", note: "클래스별 비대칭까지 공개" },
        ],
      ],
    },
  },
  {
    id: "data-bank",
    title: "AI 데이터 문제해결은행 참여 기업 과제 정의",
    meta: "KMAC / 정부 지원사업 / 팀 프로젝트",
    summary:
      "참여 기업 50개의 대표 및 임원급 중심의 담당자와 기업별 AI 활용 과제를 정의하고, 교육 현장에서 업무 상황별 AI 도구를 안내한 정부 지원사업",
    role: "팀 프로젝트에서 담당 PA를 맡았습니다.",
    blocks: [
      {
        label: "목표",
        body: ["정부 지원사업 참여 기업의 AI 활용 과제 정의와 현장 지원"],
      },
      {
        label: "한 일",
        body: [
          "참여 기업 50개의 대표 및 임원급 중심의 담당자와 기업별 과제 정의",
          "교육 현장에서 Excel MCP, Claude 크롬 확장, Python 크롤링 같은 AI 도구를 업무 상황별로 1대1 안내",
        ],
      },
      {
        label: "결과",
        body: [
          "데이터 상태를 기준으로 선별해 권유한 2개 기업 모두 심화 과정 참여",
        ],
      },
    ],
    stack: [],
    category: "ax",
  },
  {
    id: "enoughu-draft",
    title: "상담 답변 초안 도구 PoC — 영유아 이유식 기업 상담사용",
    meta: "KMAC AX 컨설팅 / 고객사 프로젝트 / 단독 수행 / 공식 우수사례 수록",
    summary:
      "상담사 1명이 맡던 반복 문의에, 부모 문의와 아이 정보로 상담사가 검수해 보낼 답변 초안을 만드는 도구. 챗봇은 부모에게 직접 답하지 않습니다.",
    role: "범위·구조·평가 설계와 구현을 단독으로 수행했습니다.",
    blocks: [
      {
        label: "상황",
        body: [
          "상담사 1명이 채널톡·네이버 톡톡 문의를 모두 맡아 비슷한 질문에 매번 새로 답하고 있었습니다(기업 데이터).",
          "기업이 제공한 채널톡 상담 1,028건을 정제해 근거 데이터로 썼습니다.",
        ],
      },
      {
        label: "범위",
        body: [
          "챗봇은 부모에게 직접 답하지 않고, 주문·환불 처리와 진단·처방성 안내는 하지 않도록 범위를 정했습니다.",
          "\"먹고 토했어요\" 같은 증상·이상 반응 문의는 모델보다 규칙이 먼저 걸러 상담사 판단으로 넘깁니다. 자동 초안으로 잘못 가면 되돌릴 수 없기 때문입니다.",
        ],
      },
      {
        label: "한 일",
        body: [
          "답변 규칙 5개 버전을 비교 실험했습니다. \"숫자를 만들지 말라\"를 세게 쓰면 근거에 답이 있는 질문까지 넘겨 버려서, 답은 적극적으로 하게 두고 근거 밖 숫자는 코드가 거르게 했습니다. 근거 없는 숫자가 든 초안 비율 8.7% → 0.9%(평가 115문항).",
          "기업이 \"근거에 근거가 없는 느낌\"이라고 했을 때 화면을 직접 보며 원인을 진단했습니다. 근거가 문서 단위로만 표시돼 초안의 어느 문장이 어느 줄에서 왔는지 알 수 없었습니다. 개선 방향을 제시했고, 이후 초안 문장마다 근거 줄을 표시하도록 요청해 적용했습니다.",
          "유형 분류가 목표에 못 미쳐 틀린 문항을 열어 보니 대부분 두 유형에 걸친 경계 문의였습니다. 이 기준은 모델이 아니라 상담을 운영하는 기업이 정할 일이라고 판단해, 분류기를 더 고치지 않고 경계 규칙안을 기업의 결정 안건으로 넘겼습니다.",
          "상담사가 초안을 복사·평가하면 수정 여부와 처리 시간이 자동으로 기록되게 해, 운영하면서 KPI가 쌓이도록 설계했습니다.",
          "기업이 PoC를 써 본 뒤 실사용 의사를 밝혀, 관리 화면과 외부 LLM API 선택 기능 확장도 맡았습니다. 받는 쪽에 개발자가 없다는 전제에서 API 키는 화면에서 입력해 암호화 저장하고, 외부로 보내기 전에 개인정보를 가리도록 정했습니다.",
        ],
      },
      {
        label: "결과",
        body: [
          "「2026 데이터 문제해결은행 우수사례집」에 우수사례로 공식 수록",
          "기업이 경계 기준을 확정한 뒤 재측정한 유형 분류 87.8%(목표 85%, 사례집 기준)",
          "기업 담당자 평가 답변 정상 90%(목표 80%, 사례집 기준)",
        ],
      },
    ],
    stack: ["Python", "Flask", "SQLite", "ChromaDB", "BM25 + RRF", "bge-m3", "gpt-oss:120b"],
    category: "product",
    metrics: [
      { value: "8.7 → 0.9%", label: "근거 없는 숫자가 든 초안" },
      { value: "87.8%", label: "유형 분류 (목표 85%)" },
      { value: "90%", label: "답변 정상 (목표 80%)" },
    ],
    diagram: {
      title: "상담 답변 초안 도구 구조",
      rows: [
        [
          { title: "입력", tone: "data", items: ["부모 문의 + 아이 정보", "상담 1,028건 지식베이스"] },
          { title: "규칙 우선 분기", tone: "blue", items: ["증상 · 이상 반응 문의", "→ 상담사가 직접 판단"] },
          { title: "분류 · 근거 검색", tone: "gray", items: ["문의 유형 분류", "BM25 + bge-m3 · RRF"] },
        ],
        [
          { title: "초안 생성", tone: "green", items: ["gpt-oss:120b", "근거 밖 숫자는 코드가 거름", "문장마다 근거 줄 표시"] },
          { title: "상담사 검수", tone: "outline", note: "복사 · 평가 시 KPI 자동 기록" },
          { title: "부모에게 발송", tone: "dark", note: "챗봇은 직접 답하지 않음" },
        ],
      ],
    },
    media: [
      {
        kind: "video",
        src: "/media/enoughu-draft-demo.mp4",
        poster: "/media/enoughu-draft-demo-poster.webp",
        width: 1600,
        height: 838,
        frame: "browser",
        caption: "상담사 화면. 부모 문의를 넣으면 유형을 분류하고, 초안에 쓰인 근거 줄을 형광펜으로 표시합니다. (고객사 정보 마스킹)",
      },
    ],
  },
  {
    id: "festival-chatbot",
    title: "축제 방문객 안내 RAG 챗봇 PoC와 현장 테스트 대응",
    meta: "KMAC AX 컨설팅 / 고객사 프로젝트 / 현장 테스트 완료 / 공식 우수사례 수록",
    summary:
      "축제 기획안을 바탕으로 방문객 문의에 답하는 챗봇. 실제 축제 기간에 방문객 문의를 받으며 로그를 보고 고쳤고, 바뀐 정보를 개발자 없이 운영 담당자가 고칠 수 있게 했습니다.",
    role: "팀이 정한 큰 방향 아래에서 지식베이스 구축, 세부 설계, 구현, 검증을 맡았습니다.",
    blocks: [
      {
        label: "사용자",
        body: [
          "바뀐 정보를 모르는 방문객, 그리고 정보를 고칠 권한이 없던 운영 담당자 두 사람을 사용자로 봤습니다.",
        ],
      },
      {
        label: "구조",
        body: [
          "스캔 PDF 기획안을 LLM 기반 OCR로 텍스트화하고 날짜·시간·수량을 원문과 대조 검수해 표준 문서로 만들었습니다. 입력을 표준 문서로 고정해, 파일 3개만 바꾸면 다른 축제에 적용되게 했습니다.",
          "미아·응급·화재 문의는 AI가 판단하지 않고 정해진 안내 문구와 안내팀 번호로 바로 연결합니다.",
          "기획안에 없는 정보와 서로 어긋나는 정보는 고객사 확인 요청 목록으로 정리했습니다.",
        ],
      },
      {
        label: "현장 테스트",
        body: [
          "제26회 최남단방어축제(2026.11.19~22) 기간에 실제 방문객 문의를 받았습니다. 일정과 운영 방식이 몇 시간 단위로 바뀌어, 로그를 보며 3차례 수정·재배포했습니다.",
          "기획안보다 최신 운영 공지를 먼저 안내하도록 기준을 세웠습니다. 기획안 기준 정보는 바뀐 뒤에는 방문객에게 틀린 정보가 되기 때문입니다.",
          "정보를 고칠 때마다 개발자가 서버에 접속해야 했던 구조를 바꾸기 위해, 운영 담당자가 관리자 화면에서 FAQ를 바로 등록하는 기능을 기획했습니다. 급하게 연 기능이라 위험 요소와 보완 계획은 로드맵에 정리했습니다.",
        ],
      },
      {
        label: "결과",
        body: [
          "「2026 데이터 문제해결은행 우수사례집」에 우수사례로 공식 수록",
          "실제 방문객 문의 약 287건 중 68%를 담당자 연결 없이 챗봇 응대로 마침(목표 60%)",
          "최남단방어축제 기준 문의 유형 분류 90.6%(목표 85%), 답변 정확도 86%(자체 검증 질문 79문항, 목표 80%)",
          "예약·접수 질문에 \"정보 없음\"이나 \"본부 문의\"로 끝난 답: 수정 전 8건 중 약 6건 → 수정 후 31건 중 3건",
          "대신 정보를 더 말하게 하자 대화 맥락을 놓친 답이 늘었습니다(3건 → 21건). 다음 과제로 남겼습니다.",
        ],
      },
    ],
    stack: ["Python", "Flask", "SQLite", "ChromaDB", "BM25 + RRF", "SSE", "gpt-oss"],
    category: "ax",
    metrics: [
      { value: "68%", label: "실제 방문객 문의 자체 응대 (287건)" },
      { value: "90.6%", label: "문의 유형 분류" },
      { value: "86%", label: "답변 정확도" },
      { value: "3회", label: "축제 기간 수정 · 재배포" },
    ],
    diagram: {
      title: "축제 안내 챗봇 구조",
      rows: [
        [
          { title: "입력", tone: "data", items: ["스캔 PDF 기획안", "운영 공지 · 관리자 FAQ"] },
          { title: "표준 문서화", tone: "gray", items: ["LLM 기반 OCR", "날짜 · 시간 · 수량 원문 대조"] },
          { title: "안전 문의 분기", tone: "blue", items: ["미아 · 응급 · 화재", "→ 정해진 안내와 번호로 바로 연결"] },
        ],
        [
          { title: "검색", tone: "gray", items: ["BM25 + 벡터 · RRF", "최신 운영 공지 우선"] },
          { title: "답변 생성", tone: "green", note: "SSE 스트리밍 · 참고 자료 표시" },
          { title: "방문객 모바일 웹", tone: "dark", note: "현장 QR로 접속" },
        ],
      ],
      footnote: "입력을 표준 문서로 고정해, 파일 3개만 바꾸면 다른 축제에 적용됩니다.",
    },
    media: [
      {
        kind: "video",
        src: "/media/festival-chatbot-demo.mp4",
        poster: "/media/festival-chatbot-demo-poster.webp",
        width: 556,
        height: 1216,
        frame: "phone",
        caption: "방문객 화면. 추천 질문, 참고 자료 페이지, 예약 링크까지 한 번에 안내합니다.",
      },
    ],
  },
  {
    id: "medical-ad",
    title: "의료광고 데이터 정비와 심의 규칙 점검 — 병·의원 마케팅 기업",
    meta: "KMAC AX 컨설팅 / 고객사 프로젝트 / 단독 수행 / 공식 우수사례 수록",
    summary:
      "의료광고 사전심의 AI가 실제 심의와 같은 방향으로 판정하는지 확인할 수 있도록, 흩어진 광고 데이터를 검증용으로 정리하고 AI의 채점 기준인 심의 규칙을 점검했습니다.",
    role: "고객사 미팅부터 문제 정의, 분석 설계, 데이터 통합 구현, 보고까지 단독으로 진행했습니다.",
    blocks: [
      {
        label: "상황",
        body: [
          "검증용 광고 데이터가 매체마다 형식이 달라 그대로는 AI에 넣을 수 없었고, 규칙에 중복과 모순이 섞여 같은 광고가 통과와 감점을 오갈 수 있었습니다.",
        ],
      },
      {
        label: "한 일",
        body: [
          "네이버 파워링크, 메타 광고, 당근 소식 글 7,523행을 AI 입력 형식(병원 종류, 매체, 제목, 문구, 태그)에 맞춰 통합하고 진료과 이름을 통일했습니다.",
          "심의 규칙 66개를 하나씩 분류해 42개가 11가지 내용의 반복이고 서로 반대되는 규칙이 2쌍 있다는 것을 찾아, 66개 → 37개 정비안을 냈습니다.",
          "이미 심의를 통과한 광고가 띄어쓰기 때문에 불합격되는 오류를 추적했습니다. 통보서 하나의 지적 사항이 모든 광고에 적용되는 규칙으로 잘못 등록된 것이 원인이었습니다.",
        ],
      },
      {
        label: "결과",
        body: [
          "「2026 데이터 문제해결은행 우수사례집」에 우수사례로 공식 수록",
          "7,523행 → 중복 제거 후 4,310건 → 바로 입력할 수 있는 3,650건(85%), 진료과 미상 비율 20% → 4%",
          "시장 광고의 약 31%를 차지하는 치과·한의원 광고에 적용할 규칙이 없다는 공백을 보고",
        ],
      },
    ],
    stack: ["Python", "pandas"],
    category: "ax",
    metrics: [
      { value: "66 → 37개", label: "심의 노하우 규칙 정비" },
      { value: "7,523 → 4,310건", label: "중복 광고 통합" },
      { value: "0 → 85%", label: "AI에 바로 입력 가능한 광고" },
      { value: "20 → 4%", label: "진료과를 알 수 없는 광고" },
    ],
    diagram: {
      title: "의료광고 데이터 정비와 심의 규칙 점검",
      rows: [
        [
          { title: "데이터 수집", tone: "data", items: ["외부 채널 광고 7,523행", "심의 노하우 규칙 66개"] },
          { title: "광고 데이터 정리", tone: "gray", items: ["같은 광고 통합", "진료과 · 심의번호 표기 정리", "메타 광고 이미지 1,295장 추출"] },
          { title: "노하우 규칙 점검", tone: "blue", items: ["같은 말 하는 규칙 통합", "반대로 말하는 규칙 정리", "금지 · 필수 · 참고 기준 통일", "서류 · 절차 규칙 분리"] },
        ],
        [
          { title: "검증 표본 구축", tone: "dark", note: "심의번호가 붙은 실제 광고 100건" },
          { title: "심의 AI 직접 검증", tone: "green", items: ["잘못된 불합격(오탐) 확인", "원인 규칙 추적"] },
          { title: "한계 진단", tone: "outline", note: "규칙 범위 · 진료과 · 위반 유형 공백" },
          { title: "정비안 · 데이터셋 제공", tone: "dark", note: "규칙 66 → 37개" },
        ],
      ],
    },
    media: [
      {
        kind: "image",
        src: "/media/medical-ad-channel-chart.webp",
        width: 1000,
        height: 914,
        at: "result",
        caption: "채널별 위반 소지 단어 포함 광고 비율. 규칙이 없던 치료 후기 · 할인 · 최상급 표현이 당근 광고의 59%에 있었습니다.",
      },
    ],
  },
  {
    id: "roasting-prediction",
    title: "대체커피 원료 로스팅 조건 예측 — 대체식품 원료 제조 기업",
    meta: "KMAC AX 컨설팅 / 고객사 프로젝트 / 공식 우수사례 수록",
    summary: "새 원료 1종당 관능 채점 200회 → 30회, 8종 모두 추천 3개 안에 실제 최고 조건",
    role: "분석 설계와 예측 모델, 새 원료 적용 절차와 엑셀 도구, 보고를 맡았습니다.",
    blocks: [
      {
        label: "상황",
        body: [
          "식물 원료로 커피 향미를 내는 기업으로, 원료마다 온도 5가지 × 시간 4가지 = 20개 조건으로 볶고 패널 5명이 맛을 봐 표준 조건을 정해 왔습니다.",
          "시험하지 않은 조건 사이의 결과를 알 수 없어 공정이 조금 어긋났을 때 판단할 근거가 없었고, 새 원료마다 관능 채점 200회를 반복해야 했습니다.",
        ],
      },
      {
        label: "한 일",
        body: [
          "원료 8종의 스크리닝 320건과 관능평가 240건을 160개 조건으로 정리했습니다. 원료가 달라도 볶은 뒤 갈변도가 비슷하면 커피 유사도도 비슷하다는 점을 찾아, 갈변도를 공통 최적값 대비 배율로 환산한 기준 곡선을 만들었습니다.",
          "같은 원료의 측정값으로 조건 사이 갈변도를 추정(크리깅)하고, 기준 곡선에서 가까운 다른 원료 사례로 유사도를 예측했습니다. 정답을 가리고 160개를 하나씩 맞혀 선형 보간과 비교하고, 가우시안 프로세스로 교차 확인했습니다.",
          "새 원료는 10개 조건만 볶아 갈변도를 재면 엑셀 도구가 유사도 높은 3개 조건을 추천하도록 5단계 절차를 설계하고, 8종을 하나씩 처음 보는 원료로 가정해 모의 적용했습니다.",
        ],
      },
      {
        label: "결과",
        body: [
          "「2026 데이터 문제해결은행 우수사례집」에 우수사례로 공식 수록",
          "유사도 예측 평균 오차 0.73점, 선형 보간(1.17점) 대비 38% 감소. 갈변도 R² 0.95",
          "새 원료 1종당 맛보는 조건 20 → 3개(관능 채점 85% 감소), 갈변도 측정 20 → 10개. 8종 모두 실제 최고 조건이 추천 3개 안에 포함",
          "7점 이상 예측의 절반은 실제 5.4~6.9점이라, 추천 조건은 맛을 보고 확정하도록 절차에 넣었습니다.",
        ],
      },
    ],
    stack: ["Python", "크리깅", "가우시안 프로세스", "Excel"],
    category: "ax",
    metrics: [
      { value: "200 → 30회", label: "새 원료 1종당 관능 채점" },
      { value: "8 / 8", label: "추천 3개 안에 실제 최고 조건" },
      { value: "−38%", label: "유사도 예측 오차 (선형 보간 대비)" },
      { value: "20 → 10개", label: "갈변도 측정 조건" },
    ],
    diagram: {
      title: "로스팅 조건 예측 분석 프로세스",
      rows: [
        [
          { title: "데이터 수집", tone: "data", items: ["원료 8종 스크리닝 320건", "관능평가 240건"] },
          { title: "지표 환산", tone: "base", note: "160개 조건, 갈변도는 공통 최적값 대비 배율" },
          { title: "예측 모델", tone: "gray", items: ["① 조건 사이 갈변도 추정 (크리깅)", "② 갈변도–유사도 기준 곡선", "③ 유사 사례 가중 평균"] },
        ],
        [
          { title: "정확도 검증", tone: "blue", items: ["정답 가리고 맞히기", "가우시안 프로세스 교차 확인", "원료별 허용 범위 산출"] },
          { title: "엑셀 추천 도구", tone: "green", items: ["10개 조건 갈변도 입력", "→ 상위 3개 조건 추천"] },
          { title: "모의 적용 검증", tone: "dark", note: "8종을 처음 보는 원료로 가정" },
        ],
      ],
    },
    media: [
      {
        kind: "image",
        src: "/media/roasting-problem.webp",
        width: 1800,
        height: 493,
        caption: "기존 방식. 원료 하나에 20개 조건을 모두 볶고 맛봐야 했고, 시험한 조건 사이의 결과는 알 수 없었습니다.",
      },
      {
        kind: "image",
        src: "/media/roasting-result-chart.webp",
        width: 1800,
        height: 519,
        at: "result",
        caption: "왼쪽: 원료 1종당 시험 조건 수. 오른쪽: 8종 공통 갈변도–커피 유사도 기준 곡선과 관리 범위 후보(0.90~1.13배)",
      },
    ],
  },
  {
    id: "uwb-precision",
    title: "UWB 실내 측위 구간별 정밀도 분석 — 측위 솔루션 기업",
    meta: "KMAC AX 컨설팅 / 고객사 프로젝트 / 공식 우수사례 수록",
    summary: "온실 현장 측위 로그로 정밀도를 구간별로 정량화하고, 실무자가 직접 돌리는 검증 도구로 넘겼습니다.",
    role: "측위 데이터 분석 설계와 수행, 검증 도구 제작, 보고를 맡았습니다.",
    blocks: [
      {
        label: "상황",
        body: [
          "당도 측정기에 붙은 UWB 태그가 과실 측정 위치를 자동 기록하는 시스템으로, 위치 정밀도가 곧 온실 품질 지도의 신뢰도였습니다.",
          "철골·비닐·수목이 전파를 가리는 실제 온실에서 위치가 얼마나 안정적인지 검증할 기준이 없었고, 현장 측정 당시 지점별 기록도 남아 있지 않았습니다.",
        ],
      },
      {
        label: "한 일",
        body: [
          "현장 측정 412회 중 좌표가 산출된 268회(65%)의 X·Y·Z를 정리하고, 기존 실내 시험 결과를 같은 방식으로 다시 계산해 소수점 셋째 자리까지 일치함을 확인했습니다.",
          "지점 기록이 없어 좌표 군집, 측정 시간 순서, 높이 차이로 태그가 머문 정지 구간 11개를 추정하고 구간별 표준편차를 산출했습니다.",
          "구간 설정 방식, 정확도 미검증 등 분석 한계 5가지와 보완 방안, 합격 기준안 방향을 함께 정리했습니다.",
        ],
      },
      {
        label: "결과",
        body: [
          "「2026 데이터 문제해결은행 우수사례집」에 우수사례로 공식 수록",
          "수평(X·Y) 표준편차 대부분 5~10cm로 나무 단위 구분 가능. 가장 안정적인 구간은 세 축 모두 약 6cm",
          "높이(Z)는 6~20cm로 변동이 커, 같은 나무 위·아래 과실 구분에는 추가 검증이 필요하다고 보고",
          "측정의 35%는 응답 앵커가 4개 미만이라 좌표가 나오지 않았고, 45회 연속 미산출 구간을 찾아 설치 조건 점검 대상으로 넘겼습니다.",
          "분석 Python 코드와 코드 경험이 없는 실무자용 실행 파일(exe)을 함께 제공",
        ],
      },
    ],
    stack: ["Python", "pandas", "PyInstaller"],
    category: "ax",
    metrics: [
      { value: "412회", label: "현장 측정 기록" },
      { value: "65%", label: "좌표 산출률" },
      { value: "11개", label: "추정한 정지 구간" },
      { value: "≈6cm", label: "최고 안정 구간 표준편차" },
    ],
    diagram: {
      title: "UWB 위치측위 정밀도 분석 프로세스",
      rows: [
        [
          { title: "데이터 수집", tone: "data", items: ["UWB 측위 로그", "농가 현장 실측 412회"] },
          { title: "좌표 추출 · 정리", tone: "base", note: "X·Y·Z 268회 산출 (65%)" },
          { title: "산출 방식 검증", tone: "gray", items: ["표본표준편차 · 이상점 제외", "기존 시험 결과 재현"] },
        ],
        [
          { title: "정지 구간 추정 (11개)", tone: "blue", items: ["좌표 군집", "측정 시간 순서", "높이(Z) 차이"] },
          { title: "구간별 정밀도", tone: "green", items: ["수평(X·Y) 5~10cm", "높이(Z) 6~20cm"] },
          { title: "검증 도구 제공", tone: "dark", note: "보고서 · Python 코드 · exe" },
        ],
      ],
    },
    media: [
      {
        kind: "image",
        src: "/media/uwb-field.webp",
        width: 1800,
        height: 493,
        caption: "온실 현장 측위 데이터 수집",
      },
      {
        kind: "image",
        src: "/media/uwb-precision-chart.webp",
        width: 1600,
        height: 740,
        at: "result",
        caption: "정지 구간별 X·Y·Z 표준편차(cm). 표본이 가장 많은 S7 구간에서 세 축 모두 약 6cm",
      },
    ],
  },
  {
    id: "seafood-forecast",
    title: "수산물 유통 회사 거래량 예측",
    meta: "거래량 데이터 분석 / 시계열 예측 방법론 비교",
    summary:
      "Naive 베이스라인부터 통계 모델과 ML 모델까지 동일 조건에서 비교해, 이 데이터로 예측이 성립하는 해상도와 대상을 먼저 특정한 분석 프로젝트",
    role: "방법론 비교 실험 설계와 결과 보고를 담당했습니다.",
    blocks: [
      {
        label: "접근",
        body: [
          "무거래일이 28%라 일별 예측은 부적합하다고 판단하고, 발주 주기에 맞춘 2주 누적 판매량으로 예측 단위를 재정의했습니다.",
          "Naive를 기준선으로 통계 모델과 ML 모델을 Walk-forward 방식으로 같은 조건에서 비교했습니다.",
        ],
      },
      {
        label: "결론",
        body: [
          "전체 합산에서는 2주 단위 WAPE 21.7%로 예측이 성립했지만, 제품군별로 전수 검증하자 8개 중 실무 적용이 가능한 것은 1개뿐이었습니다. 이 결론을 그대로 보고했습니다.",
          "전체 집계에서 성립한 결론이 실제 의사결정 단위에서도 성립하는지는 따로 검증해야 합니다.",
        ],
      },
    ],
    stack: ["Python", "시계열 예측", "Walk-forward 검증"],
    category: "ax",
    metrics: [
      { value: "28%", label: "무거래일 비율 (일별 예측 부적합)" },
      { value: "21.7%", label: "전체 합산 2주 단위 WAPE" },
      { value: "1 / 8", label: "실무 적용 가능한 제품군" },
    ],
    diagram: {
      title: "예측 방법론 비교 설계",
      rows: [
        [
          { title: "데이터", tone: "data", items: ["거래량 이력", "제품군 8개"] },
          { title: "예측 단위 재정의", tone: "gray", items: ["일별 → 2주 누적", "발주 주기에 맞춤"] },
          { title: "Walk-forward 비교", tone: "blue", items: ["Naive 기준선", "통계 모델", "ML 모델"] },
        ],
        [
          { title: "전체 합산 검증", tone: "outline", note: "WAPE 21.7%로 성립" },
          { title: "제품군별 전수 검증", tone: "dark", note: "8개 중 1개만 실무 적용 가능" },
        ],
      ],
    },
  },
  {
    id: "doody",
    title: "AI 금융 자립 플랫폼 - DOODY",
    meta: "하나 청년 금융 인재양성 프로젝트 / 221팀 중 13팀 최종 선발",
    summary:
      "은둔 청년의 심리적 장벽에 주목해 위로 → 작은 행동 → 큰 행동 → 자립의 단계적 회복 구조를 설계한 AI 금융 자립 플랫폼",
    role: "서비스 기획과 UI/UX 디자인을 맡았습니다. v1에서는 PRD, 캐릭터, UX 설계와 Next.js 목업 사이트 개발을, v2에서는 PRD, 화면 설계와 UI/UX 설계, 판단 엔진의 설계 철학 제안을 담당했습니다.",
    blocks: [
      {
        label: "문제 재정의",
        body: [
          "설문 데이터에서 자립 욕구는 높지만 대면 공포가 크다는 모순을 발견했습니다. '금융 지식 부족'이 아니라 '행동을 시작하지 못하게 하는 심리적 진입 장벽'이 진짜 문제라고 재정의했습니다.",
        ],
      },
      {
        label: "v1",
        body: [
          "PRD 작성, 캐릭터 및 UX 설계, Next.js 목업 사이트 직접 개발.",
          "위로에서 작은 행동으로 넘어가는 단계별 회복 구조를 화면 흐름으로 구체화했습니다.",
        ],
      },
      {
        label: "v2",
        body: [
          "LLM 생성과 규칙 기반 판단을 결합한 하이브리드 판단 엔진의 설계 철학을 제안했습니다.",
          "PRD와 화면 설계를 맡았고, UX 100%, UI 80~90%를 직접 설계했습니다.",
        ],
      },
    ],
    stack: ["Next.js", "Figma"],
    category: "product",
    media: [
      {
        kind: "video",
        src: "/media/doody-evening.mp4",
        poster: "/media/doody-evening-poster.webp",
        width: 480,
        height: 1048,
        frame: "phone",
        label: "위로",
        caption: "저녁에는 두디에게 하루를 한마디로 남기면, 그 마음을 받아 주는 답장이 돌아옵니다.",
      },
      {
        kind: "video",
        src: "/media/doody-morning.mp4",
        poster: "/media/doody-morning-poster.webp",
        width: 480,
        height: 1048,
        frame: "phone",
        label: "작은 행동",
        caption: "아침 기분을 숫자 하나로 기록하면 하나머니가 쌓입니다.",
      },
      {
        kind: "video",
        src: "/media/doody-connect.mp4",
        poster: "/media/doody-connect-poster.webp",
        width: 480,
        height: 1048,
        frame: "phone",
        label: "큰 행동",
        caption: "지도에서 가까운 청년센터와 하나은행을 찾아가, 도착하면 카메라로 두디를 잡습니다.",
      },
    ],
  },
  {
    id: "cau-web",
    title: "중앙대 예술공학대학 웹사이트 리뉴얼",
    meta: "UX Lead / 인터뷰 기반 IA 재설계",
    summary:
      "학생 5명과 교수 2명을 인터뷰해 기술 오작동 → 구식 디자인 → 콘텐츠 미갱신 → 방문 안 함이라는 악순환 구조를 발견하고 IA부터 재설계한 프로젝트",
    role: "UX Lead로 인터뷰 설계와 IA 재구성, Figma 와이어프레임, Next.js 구현을 담당했습니다.",
    blocks: [
      {
        label: "문제",
        body: [
          "개별 불만은 제각각이었지만 하나의 순환 구조로 정리되었습니다. 기술 오작동이 구식 디자인 인상을 만들고, 관리자는 갱신 의욕을 잃고, 사용자는 방문하지 않습니다.",
        ],
      },
      {
        label: "구조 설계",
        body: [
          "IA를 재설계한 뒤 Figma 와이어프레임을 거쳐 Next.js로 구현했습니다.",
          "REST API 기반 콘텐츠 자동 갱신 구조로 '콘텐츠 미갱신' 고리를 끊는 데 집중했습니다.",
        ],
      },
      {
        label: "배운 점",
        body: [
          "개선 효과를 측정하기 위해 GA 삽입을 시도했으나 정책상 기각되었습니다. 측정 없이는 개선을 주장할 수 없다는 문제의식이 Google Analytics Certification 취득으로 이어졌습니다.",
        ],
      },
    ],
    stack: ["Next.js", "REST API", "Figma"],
    category: "product",
  },
  {
    id: "dumndum",
    title: "덤앤덤",
    meta: "9th UMC Hackathon 우수상 / 6인 팀 PM",
    summary:
      "'멍청비용'이라는 추상적 키워드를 24시간 안에 작동하는 MVP로 구체화한 6인 팀 PM 프로젝트",
    role: "PM으로 기획, 디자인, 개발 간 소통을 총괄했습니다.",
    blocks: [
      {
        label: "구조 설계",
        body: [
          "P0 / P1 / P2 우선순위 전략으로 24시간 안에 반드시 작동해야 하는 범위만 P0로 고정하고, 나머지는 시간이 남을 때만 다루도록 팀 합의를 만들었습니다.",
        ],
      },
    ],
    stack: ["Figma", "Notion"],
    category: "product",
  },
  {
    id: "next-career",
    title: "Next Career",
    meta: "AI 융합 기획자 양성과정 우수상",
    summary: "음성 인터뷰 기반 AI 채용 플랫폼",
    role: "AI 파이프라인 설계를 맡았습니다.",
    blocks: [
      {
        label: "구조 설계",
        body: [
          "Whisper → KoBERT/KoAlpaca → RAG로 이어지는 파이프라인을 설계했습니다.",
        ],
      },
    ],
    stack: ["Whisper", "KoBERT", "KoAlpaca", "RAG"],
    category: "product",
  },
  {
    id: "barkit",
    title: "BarKit",
    meta: "Frontend Lead",
    summary: "초기 아키텍처부터 핵심 기능까지 구현하고 데모데이에서 라이브 시연한 프로젝트",
    role: "Frontend Lead",
    blocks: [
      {
        label: "결과",
        body: [
          "초기 아키텍처부터 핵심 기능까지 구현했고, 데모데이에서 70~80명을 대상으로 라이브 시연했습니다.",
        ],
      },
    ],
    stack: [],
    category: "product",
  },
];

/** 메인 페이지에 길게 펼쳐 보여 줄 프로젝트. 카테고리 페이지에도 함께 들어갑니다. */
export const mainProjectIds = ["video-pipeline", "logistics-rag"];

export type Category = {
  id: CategoryId;
  name: string;
  capability: string;
  /** 카테고리 페이지 맨 위에 오는 대표 프로젝트 */
  featuredId: string;
  /** 카드 아이콘. public/ 기준 경로 (투명 배경 정사각형) */
  icon: string;
};

export const categories: Category[] = [
  {
    id: "ai",
    name: "AI 구현과 검증",
    capability: "모델과 AI 기능을 직접 만들고, 기준을 세워 결과를 검증합니다.",
    featuredId: "menu-ai",
    icon: "/icons/ai.webp",
  },
  {
    id: "ax",
    name: "현장 AX와 고객 커뮤니케이션",
    capability: "고객사와 과제를 함께 정의하고, 현장에서 AI가 실제로 쓰이게 만듭니다.",
    featuredId: "data-bank",
    icon: "/icons/ax.webp",
  },
  {
    id: "product",
    name: "서비스 기획과 UX",
    capability: "사용자 리서치에서 정보 구조와 화면 설계까지, 서비스의 형태를 만듭니다.",
    featuredId: "doody",
    icon: "/icons/product.webp",
  },
];

export function getProject(id: string): Project {
  const project = projects.find((p) => p.id === id);
  if (!project) throw new Error(`Unknown project: ${id}`);
  return project;
}

export function projectsIn(category: CategoryId): Project[] {
  return projects.filter((p) => p.category === category);
}

/** 프로젝트 제목에서 " — " 앞부분만 (목차, 카드용) */
export function shortTitle(project: Project): string {
  return project.title.split(" — ")[0];
}

/* ───────────── 모드별 UX 라이팅 ─────────────
  지원 방향에 따라 문구를 바꿉니다. /admin 에서 모드를 고르고 공유 링크(?mode=pm)를 복사합니다.
  모드에 없는 문구(프로젝트 본문, 경력, 학력 등)는 두 모드가 같이 씁니다.
*/

export type Mode = "ax" | "pm";

/** 링크에 ?mode= 가 없고 저장된 모드도 없을 때 쓰는 모드. 메타 태그(검색·공유 미리보기)도 이 모드 기준입니다. */
export const defaultMode: Mode = "ax";

export type ModeCopy = {
  label: string;
  /** 어드민 화면에서 보이는 설명 */
  description: string;
  heroLines: HeroPiece[][];
  aboutLead: string;
  /** 메인에 길게 펼쳐 보여 줄 프로젝트 */
  mainProjectIds: string[];
  /** 메인 All Projects 카드 순서 */
  categoryOrder: CategoryId[];
};

export const modeCopy: Record<Mode, ModeCopy> = {
  ax: {
    label: "AX",
    description: "AX 컨설팅·AI 도입 직무 지원용",
    heroLines: profile.heroLines,
    aboutLead: about.lead,
    mainProjectIds,
    categoryOrder: ["ai", "ax", "product"],
  },
  pm: {
    label: "PM",
    description: "서비스 기획·PM 직무 지원용",
    heroLines: [
      [{ text: "문제", box: true }, { text: "를 찾고," }],
      [{ text: "범위", box: true }, { text: "를 정해 만들고," }],
      [{ text: "실사용 로그", box: true }, { text: "를 보고" }],
      [{ text: "다시 고칩니다", box: true }, { text: "." }],
    ],
    aboutLead: "고객 문의 데이터에서 문제를 찾고, 범위를 정해 만들고, 실사용 로그를 보고 다시 고칩니다.",
    mainProjectIds: ["enoughu-draft", "festival-chatbot"],
    categoryOrder: ["product", "ax", "ai"],
  },
};

export function isMode(value: unknown): value is Mode {
  return value === "ax" || value === "pm";
}
