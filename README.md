# 장가은 | 프론트엔드 개발자 포트폴리오

React와 Next.js를 중심으로 사용자와 맞닿는 화면을 만드는 프론트엔드 개발자 장가은의 포트폴리오입니다. 소개, 기술, 경력, 학력, 프로젝트를 한 페이지에서 확인할 수 있습니다.

## 주요 기능

- 소개, 기술, 경력, 학력, 프로젝트, FAQ, 연락처 섹션
- 프로젝트 상세 정보를 확인할 수 있는 모달
- 별 배경과 스크롤 기반 시각 효과
- 화면 크기에 맞춰 동작하는 반응형 UI

## 기술 스택

- Next.js, React, TypeScript
- Tailwind CSS
- Framer Motion, Three.js

## 시작하기

Node.js가 설치되어 있는지 확인한 뒤, 의존성을 설치하고 개발 서버를 실행합니다.

```bash
npm install
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 엽니다.

## 주요 명령어

```bash
npm run dev    # 개발 서버 실행
npm run build  # 프로덕션 빌드
npm run start  # 프로덕션 서버 실행
npm run lint   # TypeScript 타입 검사
```

## 포트폴리오 내용 수정

프로필, 기술, 경력, 학력, 프로젝트 정보는 [`src/data/portfolio.ts`](./src/data/portfolio.ts)에서 수정할 수 있습니다.
