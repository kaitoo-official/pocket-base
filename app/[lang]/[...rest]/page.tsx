import { notFound } from "next/navigation";

// 存在しないURLも、ヘッダー・フッター付きの404を表示言語で出すための受け皿
export function generateStaticParams() {
  return [];
}

export default function UnknownPage() {
  notFound();
}
