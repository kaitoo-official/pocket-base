import type { Metadata } from "next";
import { CardsView } from "@/components/CardsView";

export const metadata: Metadata = { alternates: { canonical: "/cards" } };

// 条件無しのカード一覧。searchParamsを読まないので静的に生成され、CDNから返る。
// ?q=…などが付いたリクエストは、next.config.tsがsearch/page.tsxに振り分ける。
export default function CardsPage() {
  return <CardsView params={{}} />;
}
