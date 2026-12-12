import type { Metadata } from "next";
import SectionIndex from "@/components/SectionIndex";
import { sectionMetadata } from "@/lib/meta";

export const metadata: Metadata = sectionMetadata("guide", "en");

export default function Page() {
  return (
    <SectionIndex section="guide" locale="en" intro={<>
      <p>The arithmetic behind preparing a protein complex, worked through step by step: getting from a molar ratio to a mass and a pipetting volume, getting a concentration out of an A280 reading, and diluting a stock so you are not trying to pipette a fraction of a microlitre.</p>
    </>} />
  );
}
