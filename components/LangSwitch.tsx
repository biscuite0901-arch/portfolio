import type { Locale } from "@/lib/i18n";

// 상단 KO / EN 전환. 같은 페이지의 다른 언어 주소로 이동합니다.
export default function LangSwitch({ locale, ko, en, label }: { locale: Locale; ko: string; en: string; label: string }) {
  return (
    <nav className="lang" aria-label={label}>
      <a href={ko} hrefLang="ko" lang="ko" aria-current={locale === "ko" ? "true" : undefined}>
        KO
      </a>
      <a href={en} hrefLang="en" lang="en" aria-current={locale === "en" ? "true" : undefined}>
        EN
      </a>
    </nav>
  );
}
