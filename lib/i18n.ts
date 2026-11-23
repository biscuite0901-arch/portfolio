// 언어별 문구 묶음. 한국어는 data.ts, 영어는 data.en.ts에서 고칩니다.
import * as ko from "./data";
import * as en from "./data.en";

export type Locale = "ko" | "en";
export const locales: Locale[] = ["ko", "en"];

const ui = {
  ko: {
    intro: "소개",
    photoAlt: "고백빈 프로필 사진",
    workLead: "데이터를 이용한 대표 프로젝트입니다. 판단의 근거는 각 프로젝트 페이지에 정리했습니다.",
    moreLead: "대표 프로젝트 외의 기획 경험입니다.",
    judge: "판단",
    role: "역할",
    details: "자세히 보기",
    detailsOf: (t: string) => `${t} 자세히 보기`,
    contactLead: "채용 · 협업 관련 연락은 이메일로 부탁드립니다.",
    backToWork: "대표 프로젝트 목록",
    deck: "기획서",
    summary: "요약",
    background: "배경",
    execution: "실행",
    results: "결과",
    lessons: "배운 점",
    otherProjects: "다른 프로젝트",
    prev: "이전 프로젝트",
    next: "다음 프로젝트",
    all: "전체 프로젝트 목록",
    footRole: "서비스 기획 · PM",
    toTop: "맨 위로",
    langLabel: "언어 선택",
    slider: {
      deckOf: (t: string) => `${t} 기획서`,
      slideAlt: (t: string, n: number) => `${t} 기획서 ${n}번째 장`,
      viewSlide: (n: number) => `${n}번째 장 보기`,
      zoom: "원본 크기",
      prev: "이전 장",
      next: "다음 장",
      fullView: "원본 크기로 보기",
      close: "닫기",
    },
  },
  en: {
    intro: "Introduction",
    photoAlt: "Profile photo of Baekbin Ko",
    workLead: "Selected data-driven projects. The reasoning behind each decision is on its project page.",
    moreLead: "Other planning experience beyond the selected work.",
    judge: "Decision",
    role: "Role",
    details: "View details",
    detailsOf: (t: string) => `View details: ${t}`,
    contactLead: "For hiring or collaboration, please reach out by email.",
    backToWork: "Selected work",
    deck: "Project deck",
    summary: "Summary",
    background: "Background",
    execution: "Execution",
    results: "Results",
    lessons: "Lessons",
    otherProjects: "Other projects",
    prev: "Previous project",
    next: "Next project",
    all: "All projects",
    footRole: "Service Planning · PM",
    toTop: "Back to top",
    langLabel: "Language",
    slider: {
      deckOf: (t: string) => `${t} project deck`,
      slideAlt: (t: string, n: number) => `${t} project deck, slide ${n}`,
      viewSlide: (n: number) => `View slide ${n}`,
      zoom: "Full size",
      prev: "Previous slide",
      next: "Next slide",
      fullView: "View full size",
      close: "Close",
    },
  },
};

export function getContent(locale: Locale) {
  const d = locale === "en" ? en : ko;
  return {
    locale,
    site: d.site,
    hero: d.hero,
    profile: d.profile,
    skills: d.skills,
    howIWork: d.howIWork,
    recognition: d.recognition,
    projects: d.projects,
    t: ui[locale],
  };
}

// 언어별 주소: 한국어는 그대로, 영어는 /en 아래
export const homePath = (l: Locale) => (l === "en" ? "/en" : "/");
export const projectPath = (l: Locale, slug: string) => `${l === "en" ? "/en" : ""}/projects/${slug}`;
export const workPath = (l: Locale) => (l === "en" ? "/en#work" : "/#work");
