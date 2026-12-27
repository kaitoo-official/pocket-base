import type { Metadata } from "next";
import { PacksView } from "@/components/PacksView";

export const metadata: Metadata = { alternates: { canonical: "/packs" } };

// URLは /packs?dir=desc。next.config.tsがこのページに振り分ける
export default function PacksDescPage() {
  return <PacksView direction="desc" />;
}
