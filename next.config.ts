import type { NextConfig } from "next";
import { CARD_SEARCH_KEYS } from "./lib/cardSearchKeys";
import { LANG_COOKIE_NAME } from "./lib/i18n/langTypes";

/**
 * 表示言語の振り分け。利用者に見えるURLは変えずに、Cookieを見て静的ページ
 * app/[lang]/… へ内部的に書き換える。Vercelのルーティング層で処理されるので関数は動かない。
 * 上にあるルールほど優先される。
 */
function languageRewrites() {
  const english = { type: "cookie" as const, key: LANG_COOKIE_NAME, value: "en" };
  const variants = [
    { lang: "en", has: [english] },
    { lang: "ja", has: [] },
  ];

  return variants.flatMap(({ lang, has }) => [
    // 検索条件が付いた /cards だけは動的ページへ
    ...CARD_SEARCH_KEYS.map((key) => ({
      source: "/cards",
      // value無しで書くと、Vercelでは行き先に?type=$typeのような値の差し込みが付き、
      // 複数選択(?type=a&type=b)が壊れるおそれがあるため、必ずvalueを指定する
      has: [...has, { type: "query" as const, key, value: ".+" }],
      destination: `/${lang}/cards/search`,
    })),
    {
      source: "/packs",
      has: [...has, { type: "query" as const, key: "dir", value: "desc" }],
      destination: `/${lang}/packs/desc`,
    },
    {
      source: "/packs/:packId",
      has: [...has, { type: "query" as const, key: "page", value: "(?<page>\\d{1,3})" }],
      destination: `/${lang}/packs/:packId/page/:page`,
    },
    // それ以外はすべて言語を付けるだけ
    { source: "/", ...(has.length ? { has } : {}), destination: `/${lang}` },
    // Vercelは画面内遷移の先読み(RSC)で "/" を内部的に "/index" として扱う。
    // このルールが無いと下の /:path* に当たって404になる(next startでは再現しない)
    { source: "/index", ...(has.length ? { has } : {}), destination: `/${lang}` },
    { source: "/:path*", ...(has.length ? { has } : {}), destination: `/${lang}/:path*` },
  ]);
}

const nextConfig: NextConfig = {
  async rewrites() {
    // afterFiles: public/の画像やsitemap.xmlなど実在するファイルは書き換えない
    return { beforeFiles: [], afterFiles: languageRewrites(), fallback: [] };
  },
  // 内部用の /ja・/en を直接開いた場合は、本来のURLへ戻す(重複ページを作らない)
  async redirects() {
    return ["ja", "en"].flatMap((lang) => [
      { source: `/${lang}`, destination: "/", permanent: false },
      { source: `/${lang}/:path*`, destination: "/:path*", permanent: false },
    ]);
  },
  images: {
    // Vercelの画像最適化は「変換した回数」と「キャッシュに書いた回数」で課金される。
    // 回数を抑えるための設定(詳しくは operations/COST_GUARDRAILS.md)。
    //
    // 変換した画像を使い回す期間(31日)。指定しないと4時間で期限切れになり、同じ画像を何度も変換し直す。
    // 同じURLのまま元画像が差し替わった場合は、最大31日古い画像が表示される
    minimumCacheTTL: 2678400,
    // 作る横幅の種類。元画像はカードが367px、パックが最大680pxで、それより大きく指定しても
    // 同じ画像ができるだけなので、上限を640にする
    deviceSizes: [640],
    imageSizes: [64, 128, 256],
    // カード画像・パック画像はGitHub(raw.githubusercontent.com)から配信されているため、
    // このドメインの画像だけをNext.jsのImageコンポーネントで扱えるように許可する。
    remotePatterns: [
      {
        protocol: "https",
        hostname: "raw.githubusercontent.com",
        pathname: "/PocketDecks/pokemon-tcg-pocket-cards/**",
      },
      {
        protocol: "https",
        hostname: "raw.githubusercontent.com",
        pathname: "/chase-manning/pokemon-tcg-pocket-cards/**",
      },
      {
        // インフルエンサー動画セクションのYouTubeサムネイル用
        protocol: "https",
        hostname: "img.youtube.com",
        pathname: "/vi/**",
      },
      {
        // Googleログインのプロフィール画像用
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
      {
        // インフルエンサー動画セクションのYouTubeチャンネルアイコン用
        protocol: "https",
        hostname: "yt3.googleusercontent.com",
      },
    ],
  },
};

export default nextConfig;
