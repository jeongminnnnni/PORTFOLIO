# PORTFOLIO

박정민 포트폴리오 사이트. Next.js (App Router) + Tailwind CSS v4 + Framer Motion.

## 개발

```bash
npm install
npm run dev
```

http://localhost:3000

## 구조

- `src/content/portfolio.ts` — 모든 문구와 데이터. 텍스트 수정은 이 파일만 건드리면 됩니다.
- `src/app/page.tsx` — 메인: 히어로 → 메인 프로젝트 2개 → 카테고리 카드 3개 → About 카드 → 연락처
- `src/app/projects/[category]/page.tsx` — 카테고리 페이지 (`/projects/ai`, `/projects/ax`, `/projects/product`). `#프로젝트id`로 들어오면 해당 항목이 펼쳐집니다.
- `src/app/about/page.tsx` — About, Skills, Experience, Education
- `src/components/ui/` — Section(4:8 그리드 + 페이드), Pill, InlineLink, Reveal
- `src/components/sections/` — 페이지 섹션 (Header, Hero, MainProjects, CategoryCards, AboutCard, Contact, About, Skills, Experience, Education, Footer)
- `src/components/project/` — 프로젝트 본문(ProjectBody)과 카테고리 페이지용 펼침 목록(ProjectAccordion)
- `src/app/globals.css` — 디자인 토큰 (`@theme`)과 타입 스케일 유틸리티
- `docs/portfolio_design_system.md` — 디자인 시스템 명세

## 배포

Vercel에 저장소를 연결하면 추가 설정 없이 빌드됩니다.
