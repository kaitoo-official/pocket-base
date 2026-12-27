import type { Metadata } from "next";
import { PacksView } from "@/components/PacksView";

export const metadata: Metadata = { alternates: { canonical: "/packs" } };

export default function PacksPage() {
  return <PacksView direction="asc" />;
}
