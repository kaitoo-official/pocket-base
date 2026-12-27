"use client";

import { Suspense, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { BackLink } from "@/components/BackLink";
import { sanitizeReturnPath } from "@/lib/returnPath";

// 一覧・パック詳細から来た場合はその呼び出し元(検索条件・ページ番号込み)に戻る。
// 直接URLを開いた場合など文脈が無い/不正な値の場合は/cardsに戻す。
// ?from=をサーバーで読むとカード詳細ページがキャッシュできなくなるため、ブラウザ側で読む。
function LinkFromQuery({ children }: { children: ReactNode }) {
  const from = useSearchParams().get("from");
  return <BackLink href={sanitizeReturnPath(from ?? undefined, "/cards")}>{children}</BackLink>;
}

export function CardBackLink({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<BackLink href="/cards">{children}</BackLink>}>
      <LinkFromQuery>{children}</LinkFromQuery>
    </Suspense>
  );
}
