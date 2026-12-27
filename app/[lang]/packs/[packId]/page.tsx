import type { Metadata } from "next";
import { getAllExpansions } from "@/lib/data";
import { PackDetailView } from "@/components/PackDetailView";

export function generateStaticParams() {
  return getAllExpansions().flatMap((expansion) => expansion.packs.map((pack) => ({ packId: pack.id })));
}

// 正規URLはクエリ無しの /packs/{packId}(絞り込みや並び替え・戻り先のクエリ違いは重複ページ扱いにする)
export async function generateMetadata({ params }: { params: Promise<{ packId: string }> }): Promise<Metadata> {
  const { packId } = await params;
  return { alternates: { canonical: `/packs/${packId}` } };
}

export default async function PackDetailPage({ params }: { params: Promise<{ packId: string }> }) {
  const { packId } = await params;
  return <PackDetailView packId={packId} page={1} />;
}
