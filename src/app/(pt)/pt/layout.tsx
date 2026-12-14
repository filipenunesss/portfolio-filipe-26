import type { ReactNode } from "react";
import RootShell from "@/components/root-shell";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("pt");

export default function Layout({ children }: { children: ReactNode }) {
  return <RootShell locale="pt">{children}</RootShell>;
}
