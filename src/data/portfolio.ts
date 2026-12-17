/**
 * 포트폴리오 내용은 이 파일 하나만 수정하면 됩니다.
 * 컴포넌트는 여기 있는 데이터만 읽어서 화면을 그립니다.
 */

export const profile = {
  name: "장가은",
  nameEn: "Jang Gaeun",
  role: "프론트엔드 개발자",
  email: "ganiyam13@gmail.com",
  github: "https://github.com/ganiyam",
  headline: ["사용자가 직접 만나는 화면,", "구조부터 성능까지 함께 고민해요"],
  intro:
    "React와 Next.js를 주무기로 사용자가 직접 맞닿는 화면을 만드는 프론트엔드 개발자입니다. 디자인을 구현하는 데 그치지 않고 컴포넌트 구조와 상태 관리, 렌더링 성능까지 함께 고민합니다. 사용자가 자연스럽게 이용할 수 있는 UI를 만드는 것을 중요하게 생각합니다.",
  siteTitle: "장가은 | 프론트엔드 개발자 포트폴리오",
  siteDescription:
    "React와 Next.js로 사용자가 직접 맞닿는 화면을 만드는 프론트엔드 개발자 장가은의 포트폴리오입니다.",
};

/** 소개 문장에서 뽑은 일하는 방식 3가지 */
export const strengths = [
  {
    title: "컴포넌트 구조",
    desc: "디자인을 구현하는 데서 그치지 않고, 재사용하고 유지보수하기 좋은 컴포넌트 구조를 함께 고민해요.",
  },
  {
    title: "상태 관리",
    desc: "화면이 복잡해져도 흐름이 흔들리지 않도록 상태가 어디서 어떻게 바뀌는지를 먼저 생각해요.",
  },
  {
    title: "렌더링 성능",
    desc: "보이는 것만큼 중요한 건 얼마나 매끄럽게 동작하는지. 렌더링 성능까지 챙겨요.",
  },
];

export type SkillGroup = {
  id: string;
  label: string;
  caption: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    label: "프론트엔드",
    caption: "가장 많이 사용하는 핵심 스택",
    items: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js"],
  },
  {
    id: "styling",
    label: "스타일링·라이브러리",
    caption: "화면을 빠르고 일관되게 만드는 도구",
    items: ["Sass", "Bootstrap", "Tailwind CSS", "Styled Components"],
  },
  {
    id: "collab",
    label: "협업·배포",
    caption: "팀과 함께 일할 때 쓰는 도구",
    items: ["GitHub", "GitLab"],
  },
  {
    id: "experience",
    label: "프로젝트·교육 경험",
    caption: "프로젝트와 교육 과정에서 다룬 기술",
    items: [
      "Java",
      "JSP",
      "Spring MVC",
      "Oracle",
      "Kotlin",
      "Android",
      "Node.js",
      "MongoDB",
    ],
  },
];

export type Career = {
  company: string;
  position: string;
  period: string;
  bullets: string[];
};

export const careers: Career[] = [
  {
    company: "코퍼스랩",
    position: "프론트엔드 · 교재 제작",
    period: "2026.04 – 2026.12",
    bullets: ["파인애플앱 교재 제작 및 콘텐츠 구성", "학회 웹사이트 프론트엔드 개발 참여"],
  },
  {
    company: "(주)비엔시스템",
    position: "퍼블리셔 · React 프론트엔드",
    period: "2024.06 – 2026.03",
    bullets: [
      "React.js, Next.js, TypeScript 기반 개발 및 유지보수",
      "디지털 교과서 프론트엔드 개발",
      "영상 강의 서비스의 Next.js 관리자 페이지 개발",
      "성형외과 채팅 관리 사이트 React UI 퍼블리싱",
    ],
  },
];

export const educations = [
  {
    school: "대진대학교 컴퓨터공학 전공",
    period: "2020.03 – 2024.08",
    desc: "웹 프로그래밍, 스마트앱 개발, React 기반 프론트엔드 학습",
  },
  {
    school: "코리아IT 노원점 웹 개발 과정",
    period: "2022.05 – 2024.02 수료",
    desc: "Java, JSP, JavaScript, Spring MVC, Database",
  },
];

export type Project = {
  id: string;
  title: string;
  summary: string;
  highlights: string[];
  tags: string[];
  image: string;
  /** 카드 썸네일 색상 (hue 0~360) */
  hue: number;
};

export const projects: Project[] = [
  {
    id: "mirae-n",
    title: "미래엔 디지털 교과서",
    summary: "학습 콘텐츠 조회와 문제 풀이 등 교육 인터페이스 개발",
    highlights: ["학습 콘텐츠 조회", "문제 풀이 등 교육 인터페이스 개발"],
    tags: ["React", "TypeScript", "GitLab"],
    image: "/textbook_back.png",
    hue: 335,
  },
  {
    id: "coachme",
    title: "코치미",
    summary:
      "사용자·관리자 페이지, 회원·코치·매출 관리와 데이터 리스트·필터·페이지네이션 구현",
    highlights: [
      "사용자·관리자 페이지",
      "회원·코치·매출 관리",
      "데이터 리스트·필터·페이지네이션 구현",
    ],
    tags: ["React", "Next.js"],
    image: "/coachmi_back.png",
    hue: 265,
  },
  {
    id: "yalolza",
    title: "yaLoLza",
    summary: "소환사 전적·챔피언 통계·커뮤니티 기능 구현",
    highlights: ["소환사 전적", "챔피언 통계", "커뮤니티 기능 구현"],
    tags: ["HTML", "CSS", "Spring", "Oracle"],
    image: "/yalolza_back.png",
    hue: 215,
  },
  {
    id: "o-o",
    title: "O_O",
    summary: "토픽·스포츠 커뮤니티, 메인 상점·마이페이지 UI 구현",
    highlights: ["토픽·스포츠 커뮤니티", "메인 상점·마이페이지 UI 구현"],
    tags: ["React", "Node.js", "MongoDB"],
    image: "/oo_back.png",
    hue: 165,
  },
  {
    id: "baby-dog",
    title: "Baby dog",
    summary: "강아지 용품 쇼핑 앱의 상품 탐색·상세 UI 구현",
    highlights: ["강아지 용품 쇼핑 앱", "상품 탐색·상세 UI 구현"],
    tags: ["Kotlin", "Android"],
    image: "/babydog_back.png",
    hue: 35,
  },
  {
    id: "dalba",
    title: "달바 글로벌",
    summary: "화장품 브랜드 웹사이트 퍼블리싱 및 반응형 UI 구현",
    highlights: ["화장품 브랜드 웹사이트 퍼블리싱", "반응형 UI 구현"],
    tags: ["퍼블리싱", "반응형"],
    image: "/dalba_back.png",
    hue: 350,
  },
  {
    id: "winnerd",
    title: "위너드 케어",
    summary: "의료 예약 웹사이트 반응형 퍼블리싱",
    highlights: ["의료 예약 웹사이트", "반응형 퍼블리싱"],
    tags: ["퍼블리싱", "반응형"],
    image: "/wenerd_back.png",
    hue: 190,
  },
  {
    id: "aisa",
    title: "아이사",
    summary: "이사 서비스 웹사이트 반응형 UI 구현",
    highlights: ["이사 서비스 웹사이트", "반응형 UI 구현"],
    tags: ["퍼블리싱", "반응형"],
    image: "/aisa_back.png",
    hue: 120,
  },
  {
    id: "sodong",
    title: "소동",
    summary: "소모임 웹서비스 모바일 중심 퍼블리싱",
    highlights: ["소모임 웹서비스", "모바일 중심 퍼블리싱"],
    tags: ["퍼블리싱", "모바일"],
    image: "/sodong_back.png",
    hue: 20,
  },
  {
    id: "b2b",
    title: "B2B 사이트",
    summary: "여러 버전의 반응형 홈페이지 퍼블리싱",
    highlights: ["여러 버전의 반응형 홈페이지 퍼블리싱"],
    tags: ["퍼블리싱", "반응형"],
    image: "/b2b_back.png",
    hue: 300,
  },
];

/** 프로젝트 필터 버튼. match는 tags에 포함되어야 하는 값 */
export const projectFilters: { label: string; match: string | null }[] = [
  { label: "전체", match: null },
  { label: "React", match: "React" },
  { label: "Next.js", match: "Next.js" },
  { label: "퍼블리싱", match: "퍼블리싱" },
  { label: "Spring", match: "Spring" },
  { label: "Node.js", match: "Node.js" },
  { label: "Android", match: "Android" },
];

/** 히어로의 인터랙티브 대화 카드: 버튼을 누르면 답이 나옵니다 */
export const heroChat = [
  {
    q: "어떤 일을 하나요?",
    a: "React와 Next.js로 사용자가 직접 만나는 화면을 만들어요. 컴포넌트 구조, 상태 관리, 렌더링 성능까지 함께 고민해요.",
  },
  {
    q: "주로 쓰는 기술은요?",
    a: "HTML5, CSS3, JavaScript, TypeScript, React, Next.js가 핵심이에요. 스타일링은 Tailwind CSS, Styled Components, Sass를 써요.",
  },
  {
    q: "최근에는 뭘 했나요?",
    a: "비엔시스템에서 디지털 교과서 프론트엔드와 Next.js 관리자 페이지를 개발했고, 코퍼스랩에서는 파인애플앱 교재의 학생용 인터랙션과 학회 웹사이트 프론트엔드를 개발했어요.",
  },
];

export const faqs = [
  {
    q: "어떤 기술을 가장 많이 쓰나요?",
    a: "React, Next.js, TypeScript를 중심으로 작업해요. 스타일링은 Tailwind CSS, Styled Components, Sass, Bootstrap을 프로젝트에 맞게 사용했어요.",
  },
  {
    q: "프론트엔드 말고 다른 경험도 있나요?",
    a: "교육 과정과 프로젝트에서 Java, JSP, Spring MVC, Oracle, Kotlin, Android, Node.js, MongoDB를 다뤄 봤어요. 서버와 데이터가 어떻게 화면으로 이어지는지 이해하는 데 도움이 됐어요.",
  },
  {
    q: "퍼블리싱과 반응형 작업도 해 보셨나요?",
    a: "네. 달바 글로벌, 위너드 케어, 아이사, 소동, B2B 사이트 등 여러 웹사이트의 반응형 퍼블리싱을 진행했어요.",
  },
  {
    q: "관리자 페이지나 데이터 화면도 만들 수 있나요?",
    a: "영상 강의 서비스의 Next.js 관리자 페이지를 개발했고, 코치미에서는 회원·코치·매출 관리와 데이터 리스트·필터·페이지네이션을 구현했어요.",
  },
  {
    q: "어떻게 연락하면 되나요?",
    a: "아래 연락처 섹션의 이메일 복사 버튼이나 GitHub 링크로 편하게 연락해 주세요.",
  },
];

export const navItems = [
  { id: "about", label: "소개" },
  { id: "skills", label: "기술" },
  { id: "career", label: "경력" },
  { id: "projects", label: "프로젝트" },
  { id: "contact", label: "연락처" },
];
