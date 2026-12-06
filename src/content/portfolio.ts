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
  philosophyLabel: "설계 철학",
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

export type Project = {
  id: string;
  title: string;
  meta: string;
  summary: string;
  role: string;
  blocks: ProjectBlock[];
  stack: string[];
  categories: CategoryId[];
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
    stack: ["Python", "faster-whisper large-v3", "FFmpeg", "Claude Code"],
    categories: ["ai"],
  },
  {
    id: "logistics-rag",
    title: "해운물류기업 사내 지식검색 RAG 챗봇 고도화",
    meta: "KMAC AX 컨설팅 / 고객사 프로젝트",
    summary: "후속 질문 정답률 47% → 97%",
    role: "문제 정의, 검증 설계, 고객 보고를 맡았습니다. 구현은 AI 코딩 에이전트가 했고, 최종 방향은 시니어가 결정했습니다.",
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
          "대화 이력 토큰을 늘려 달라는 고객 요청대로 숫자부터 바꾸지 않고, AI 코딩 에이전트에 시스템 구조를 먼저 파악시켜 원인이 대화 처리 구조에 있음을 확인",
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
      "Claude Code",
    ],
    categories: ["ai"],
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
    categories: ["ai"],
  },
  {
    id: "skin-diagnosis",
    title: "화장품 기업 피부 상태 진단 모델",
    meta: "KMAC 고도화 컨설팅 / 부산테크노파크 주관 / 4차 활용 컨설팅 단독 수행",
    summary:
      "한 사람의 여러 사진이 피부가 아니라 얼굴 형상을 학습시키지 않도록, 1인 1장 원칙으로 학습 데이터를 설계한 이미지 분류 모델",
    role: "진행 중인 컨설팅을 중간에 이어받아, 4차 활용 컨설팅에서 피부 상태 진단 모델의 데이터 구성, 학습, 보고를 단독으로 수행했습니다.",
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
    categories: ["ai"],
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
    categories: ["ax"],
  },
  {
    id: "enoughu-draft",
    title: "상담 답변 초안 도구 PoC — 영유아 이유식 기업 상담사용",
    meta: "KMAC AX 컨설팅 / 고객사 프로젝트 / 단독 위임 / 공식 우수사례 수록",
    summary:
      "상담사 1명이 맡던 반복 문의에, 부모 문의와 아이 정보로 상담사가 검수해 보낼 답변 초안을 만드는 도구. 챗봇은 부모에게 직접 답하지 않습니다.",
    role: "이전 PoC 결과를 보고 사수가 데이터와 함께 단독으로 맡긴 과제입니다. 범위·구조·평가 설계를 맡았고, 구현은 AI 코딩 에이전트가 했습니다.",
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
    stack: ["Python", "Flask", "SQLite", "ChromaDB", "BM25 + RRF", "bge-m3", "gpt-oss:120b", "Claude Code"],
    categories: ["ax", "product"],
  },
  {
    id: "festival-chatbot",
    title: "축제 방문객 안내 RAG 챗봇 PoC와 현장 테스트 대응",
    meta: "KMAC AX 컨설팅 / 고객사 프로젝트 / 현장 테스트 완료 / 공식 우수사례 수록",
    summary:
      "축제 기획안을 바탕으로 방문객 문의에 답하는 챗봇. 실제 축제 기간에 방문객 문의를 받으며 로그를 보고 고쳤고, 바뀐 정보를 개발자 없이 운영 담당자가 고칠 수 있게 했습니다.",
    role: "팀이 정한 큰 방향 아래에서 지식베이스 구축, 세부 설계, 검증을 맡았습니다. 구현은 AI 코딩 에이전트가 했습니다.",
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
    stack: ["Python", "Flask", "SQLite", "ChromaDB", "BM25 + RRF", "SSE", "gpt-oss", "Claude Code"],
    categories: ["ax", "product"],
  },
  {
    id: "medical-ad",
    title: "의료광고 데이터 정비와 심의 규칙 점검 — 병·의원 마케팅 기업",
    meta: "KMAC AX 컨설팅 / 고객사 프로젝트 / 단독 수행 / 공식 우수사례 수록",
    summary:
      "의료광고 사전심의 AI가 실제 심의와 같은 방향으로 판정하는지 확인할 수 있도록, 흩어진 광고 데이터를 검증용으로 정리하고 AI의 채점 기준인 심의 규칙을 점검했습니다.",
    role: "고객사 미팅부터 문제 정의, 분석 설계, 보고까지 단독으로 진행했습니다. 데이터 통합 코드는 AI 코딩 에이전트가 구현했습니다.",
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
    stack: ["Python", "pandas", "Claude Code"],
    categories: ["ax"],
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
    categories: ["ax"],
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
    categories: ["product"],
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
    categories: ["product"],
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
    categories: ["product"],
  },
  {
    id: "next-career",
    title: "Next Career",
    meta: "인텔 AI 융합 기획자 양성과정 우수상",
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
    categories: ["product"],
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
    categories: ["product"],
  },
];

/** 메인 페이지에 길게 펼쳐 보여 줄 프로젝트. 카테고리 페이지에도 함께 들어갑니다. */
export const mainProjectIds = ["video-pipeline", "logistics-rag"];

export type Category = {
  id: CategoryId;
  name: string;
  capability: string;
  featuredId: string;
  featuredResult: string;
};

export const categories: Category[] = [
  {
    id: "ai",
    name: "AI 구현과 검증",
    capability: "모델과 AI 기능을 직접 만들고, 기준을 세워 결과를 검증합니다.",
    featuredId: "menu-ai",
    featuredResult: "Guardrail 구조로 마진 위반율 0%",
  },
  {
    id: "ax",
    name: "현장 AX와 고객 커뮤니케이션",
    capability: "고객사와 과제를 함께 정의하고, 현장에서 AI가 실제로 쓰이게 만듭니다.",
    featuredId: "data-bank",
    featuredResult: "권유한 2개 기업 모두 심화 과정 참여",
  },
  {
    id: "product",
    name: "서비스 기획과 UX",
    capability: "사용자 리서치에서 정보 구조와 화면 설계까지, 서비스의 형태를 만듭니다.",
    featuredId: "doody",
    featuredResult: "221팀 중 13팀 최종 선발",
  },
];

export function getProject(id: string): Project {
  const project = projects.find((p) => p.id === id);
  if (!project) throw new Error(`Unknown project: ${id}`);
  return project;
}

export function projectsIn(category: CategoryId): Project[] {
  return projects.filter((p) => p.categories.includes(category));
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
