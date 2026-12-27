import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PackDetailView } from "@/components/PackDetailView";

// URLは /packs/{packId}?page=N。next.config.tsがこのページに振り分ける。
// 最初のアクセスで生成してCDNに残す
export function generateStaticParams() {
  return [];
}

// 正規URLはクエリ無しの /packs/{packId}(絞り込みや並び替え・戻り先のクエリ違いは重複ページ扱いにする)
export async function generateMetadata({ params }: { params: Promise<{ packId: string }> }): Promise<Metadata> {
  const { packId } = await params;
  return { alternates: { canonical: `/packs/${packId}` } };
}

export default async function PackDetailNumberedPage({
  params,
}: {
  params: Promise<{ packId: string; page: string }>;
}) {
  const { packId, page } = await params;
  // 内部URLを直接開いた場合の/page/abcなどは、1ページ目の重複を作らず404にする
  if (!/^\d{1,3}$/.test(page)) notFound();
  return <PackDetailView packId={packId} page={Number(page)} />;
}
