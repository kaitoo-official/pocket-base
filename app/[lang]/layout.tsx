import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_JP, Geist_Mono } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { NativeBottomNav } from "@/components/NativeBottomNav";
import { NativeViewportLock } from "@/components/NativeViewportLock";
import { NativeBackButton } from "@/components/NativeBackButton";
import { getLang } from "@/lib/i18n/lang";
import { LanguageProvider } from "@/lib/i18n/LanguageProvider";
import { AuthProvider } from "@/lib/auth/AuthProvider";
import { MigrationGate } from "@/components/MigrationGate";
import "../globals.css";

// 開発中に計測データが混ざらないよう、本番ビルドの時だけGA4を読み込む
const gaId = process.env.NODE_ENV === "production" ? process.env.NEXT_PUBLIC_GA_ID : undefined;

// 英数字はInter、日本語はNoto Sans JPを使う(body { font-family }でこの順に指定)
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // canonical(正規URL)を絶対URLにする基準。sitemap.tsと同じ環境変数を使い、無ければ本番のURLにする
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://pocket-base-delta.vercel.app"),
  title: "Pocket Base",
  description: "Pokémon Trading Card Game Pocketの非公式カード検索・データベースサイト",
  verification: {
    google: "7oPD_y6SwMaa1YOX2PZRMZ4HFM2cmtPdScorjurBiJk",
  },
};

// PWAとしてホーム画面に追加した時のステータスバー/タスク切替画面の色。
// viewportFit: "cover"はiOSでノッチ・ホームバーの領域までWebViewを広げる代わりに、
// CSSのenv(safe-area-inset-*)で実際の余白サイズを取得できるようにする設定
// (これが無いとenv()は常に0を返し、ヘッダーがステータスバーに重なってしまう)。
export const viewport: Viewport = {
  themeColor: "#0a1230",
  viewportFit: "cover",
};

// 日本語版と英語版をそれぞれ静的に生成する
export function generateStaticParams() {
  return [{ lang: "ja" }, { lang: "en" }];
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const lang = await getLang();

  return (
    <html
      lang={lang}
      className={`${inter.variable} ${notoSansJP.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <LanguageProvider lang={lang}>
          <AuthProvider>
            <NativeViewportLock />
            <NativeBackButton />
            <MigrationGate />
            <SiteHeader />
            {/*
              bodyがflexコンテナのため、中身が「縮まない」CSSの癖を防ぐために
              min-w-0を付けている(flexの子要素は、中の文章や横並び要素の分だけ
              幅を広げようとする性質があり、それがページ全体の横スクロールの原因になる)。
            */}
            <div className="min-w-0 flex-1">{children}</div>
            <SiteFooter />
            <NativeBottomNav />
          </AuthProvider>
        </LanguageProvider>
      </body>
      {gaId && <GoogleAnalytics gaId={gaId} />}
    </html>
  );
}
