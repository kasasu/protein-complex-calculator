import RootShell, { buildRootMetadata, rootViewport } from "@/components/RootShell";
import type { Metadata, Viewport } from "next";

export const metadata: Metadata = buildRootMetadata("ja");
export const viewport: Viewport = rootViewport;

export default function JaLayout({ children }: { children: React.ReactNode }) {
  return <RootShell locale="ja">{children}</RootShell>;
}
