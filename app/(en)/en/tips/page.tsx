import type { Metadata } from "next";
import SectionIndex from "@/components/SectionIndex";
import { sectionMetadata } from "@/lib/meta";

export const metadata: Metadata = sectionMetadata("tips", "en");

export default function Page() {
  return (
    <SectionIndex section="tips" locale="en" intro={<>
      <p>Short fixes for things that go wrong at the bench.</p>
      <p>Each article separates what we do in our own lab from what the manufacturer's documentation specifies. Results depend on your samples, your instruments and your conditions, so check the manuals for the equipment you use.</p>
    </>} />
  );
}
