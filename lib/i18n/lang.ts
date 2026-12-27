import { lang } from "next/root-params";
import type { Lang } from "@/lib/i18n/langTypes";

export type { Lang };

/**
 * 今表示しているページの言語を返す(サーバーコンポーネント専用)。
 * 値はURLの先頭 app/[lang] から読む。利用者に見えるURLには/ja・/enは付かず、
 * next.config.tsのrewritesがCookieを見て振り分けている。
 * ここでcookies()を読むと全ページが動的レンダリングになりCDNキャッシュが効かなくなるので使わないこと。
 */
export async function getLang(): Promise<Lang> {
  return (await lang()) === "en" ? "en" : "ja";
}
