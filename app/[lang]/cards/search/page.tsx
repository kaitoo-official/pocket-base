import type { Metadata } from "next";
import { CardsView } from "@/components/CardsView";
import type { CardSearchParams } from "@/lib/cardSearchKeys";

// 絞り込み(?type=…)・並び替え・ページ番号付きのURLは、代表を /cards にまとめる
export const metadata: Metadata = { alternates: { canonical: "/cards" } };

// 検索条件の組み合わせは無数にあるため、ここだけはリクエストごとに描画する
export default async function CardSearchPage({
  searchParams,
}: {
  searchParams: Promise<CardSearchParams>;
}) {
  return <CardsView params={await searchParams} />;
}
