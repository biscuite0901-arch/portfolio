import type { Metadata } from "next";
import { getContent, type Locale } from "@/lib/i18n";

const base = new URL(
  process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000",
);

// 언어별 공유 정보(제목·설명·썸네일)
export function siteMetadata(locale: Locale): Metadata {
  const en = locale === "en";
  const title = en ? "Baekbin Ko | PM Portfolio" : "고백빈 | PM 포트폴리오";
  return {
    metadataBase: base,
    title,
    description: en
      ? "Portfolio of Baekbin Ko, a planner who turns ideas stuck at the hypothesis stage into businesses ready to launch."
      : "가설에 머무는 아이디어를 넘어, 시작할 수 있는 비즈니스로 만드는 기획자 고백빈의 포트폴리오입니다.",
    alternates: { languages: { ko: "/", en: "/en" } },
    openGraph: {
      title,
      description: en ? "Data-driven service planning · PM portfolio" : "데이터 기반 서비스 기획 · PM 포트폴리오",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: en ? "Baekbin Ko portfolio" : "고백빈 포트폴리오" }],
      locale: en ? "en_US" : "ko_KR",
      type: "website",
    },
    twitter: { card: "summary_large_image", images: ["/og.png"] },
  };
}

// 두 언어가 같이 쓰는 문서 뼈대 (맨 위로 버튼, 슬라이더 스크립트)
export default function Shell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const { t } = getContent(locale);
  return (
    <html lang={locale}>
      <body>
        {children}
        <button type="button" className="to-top" aria-label={t.toTop}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 19V5M5 12l7-7 7 7" />
          </svg>
        </button>
        <script src="/site.js" defer></script>
      </body>
    </html>
  );
}
