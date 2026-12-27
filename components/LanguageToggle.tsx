"use client";

import { useLang } from "@/lib/i18n/LanguageProvider";
import { LANG_COOKIE_NAME, type Lang } from "@/lib/i18n/langTypes";

/**
 * JA/EN切り替えボタン。押すとCookieに保存してからページを読み込み直す。
 * (言語ごとの静的ページは同じURLで配信しているため、router.refresh()だと
 * ブラウザ側に残った前の言語のキャッシュが混ざりうる。再読み込みなら確実に切り替わる)
 */
export function LanguageToggle() {
  const lang = useLang();

  function setLang(next: Lang) {
    if (next === lang) return;
    document.cookie = `${LANG_COOKIE_NAME}=${next}; path=/; max-age=31536000`;
    window.location.reload();
  }

  return (
    <div className="inline-flex items-center rounded-full border border-line bg-surface p-0.5 text-xs font-semibold">
      <button
        type="button"
        onClick={() => setLang("ja")}
        aria-pressed={lang === "ja"}
        className={`rounded-full px-2.5 py-1 transition-colors ${
          lang === "ja" ? "bg-accent text-white" : "text-muted hover:text-foreground"
        }`}
      >
        JA
      </button>
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={`rounded-full px-2.5 py-1 transition-colors ${
          lang === "en" ? "bg-accent text-white" : "text-muted hover:text-foreground"
        }`}
      >
        EN
      </button>
    </div>
  );
}
