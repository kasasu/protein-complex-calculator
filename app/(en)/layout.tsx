import RootShell, { buildRootMetadata, rootViewport } from "@/components/RootShell";
import type { Metadata, Viewport } from "next";

export const metadata: Metadata = buildRootMetadata("en");
export const viewport: Viewport = rootViewport;

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return <RootShell locale="en">{children}</RootShell>;
}
