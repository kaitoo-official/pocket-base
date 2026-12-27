"use client";

import { usePathname } from "next/navigation";

/**
 * 利用者に見えるパス(/ja・/en無し)を返す。
 * 静的生成の時のusePathname()は/ja/packsのような内部パスになり、ブラウザ側の/packsと
 * 食い違う(ハイドレーションエラーになる)ので、現在地の判定にはこちらを使う。
 */
export function useAppPathname(): string {
  return usePathname().replace(/^\/(ja|en)(?=\/|$)/, "") || "/";
}
