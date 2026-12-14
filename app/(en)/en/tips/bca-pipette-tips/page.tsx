import type { Metadata } from "next";
import { ArticleLayout, Callout, H2, SourceBadge, Steps, type Reference, type TocItem } from "@/components/Article";
import { CarryoverDiagram } from "@/components/Diagrams";
import { getPage } from "@/lib/pages";
import { articleMetadata, type Faq } from "@/lib/meta";

const page = getPage("/en/tips/bca-pipette-tips");
export const metadata: Metadata = articleMetadata(page);

const toc: TocItem[] = [
  { id: "when", label: "When changing a tip for every sample is the bottleneck" },
  { id: "idea", label: "Why low to high concentration, and not the reverse" },
  { id: "how", label: "Working through the samples" },
  { id: "never", label: "When to change the tip whatever the order" },
  { id: "cautions", label: "When not to use this" },
  { id: "summary", label: "Summary: trading tips against accuracy" },
];

const faqs: Faq[] = [
  { q: "So I can stop changing tips?",
    a: "No. This applies to samples of the same kind, dispensed from dilute to concentrated. Going the other way, or moving between reagents and standards, still needs a fresh tip." },
  { q: "Does it work for a standard curve?",
    a: "Standards define the curve everything else is measured against, so carryover there propagates into every result. Use a fresh tip for each standard." },
  { q: "How much is actually carried over?",
    a: "It depends on the tip, the liquid and how you aspirate and dispense, so there is no single number. Decide by how much accuracy the measurement needs, not by a figure you can quote." },
  { q: "Does the same logic apply to serial dilutions?",
    a: "A serial dilution runs concentrated to dilute by construction, which is the direction where carryover matters most. Change the tip between steps." },
  { q: "Why are my BCA absorbance readings scattered?",
    a: "Several causes overlap: variation in dispensed volume, carry-over on the tip from the previous sample, uneven incubation time or temperature, and bubbles in the wells. Tip carry-over, the subject of this article, tends to show up at the low-concentration end. Making the dispensing routine consistent is the first thing to fix." },
  { q: "Should I change the tip every time?",
    a: "As a rule, yes. What this article describes is narrower: that working from low to high concentration can reduce the effect of carry-over in some situations. The cases where the tip must be changed — between different samples, between standards and unknowns, after handling reagent — are set out in the text." },
];

const references: Reference[] = [
  { title: "Pierce BCA Protein Assay Kit User Guide (MAN0011430)", publisher: "Thermo Fisher Scientific",
    url: "https://assets.thermofisher.com/TFS-Assets/LSG/manuals/MAN0011430_Pierce_BCA_Protein_Asy_UG.pdf",
    note: "Standard BCA procedure: preparing standards, reagent volumes and incubation conditions." },
  { title: "How to Pipette Small Volumes with Handheld Manual Pipettes", publisher: "Eppendorf Lab Academy",
    url: "https://www.eppendorf.com/es-en/lab-academy/topics-methods-technology/pipetting-dispensing/how-to-pipette-small-volumes-with-handheld-manual-pipettes/",
    note: "How tip wetting and technique affect what is actually delivered." },
];

export default function Page() {
  return (
    <ArticleLayout page={page} toc={toc} faqs={faqs} references={references} badge={<SourceBadge kind="lab" locale="en" />}
      lead={<>
        <p>Dispensing a plate of protein samples for a BCA assay means a tip per sample, and a box of tips per plate.</p>
        <p>Order them from dilute to concentrated and, within limits, you can reuse a tip between samples.</p>
      </>}>

      <Callout kind="warn" title="The limits, first">
        <p>This is about the order in which you dispense <strong>samples of the same kind</strong>. It is not permission to reuse a tip between BCA reagent, standards and samples. Those always get a fresh tip.</p>
      </Callout>

      <H2 id="when">When changing a tip for every sample is the bottleneck</H2>
      <ul>
        <li>You are dispensing many samples of differing concentration in the same operation.</li>
        <li>You want to cut down on tips and on the time spent changing them.</li>
        <li>Carryover between samples is small compared with the accuracy you need.</li>
      </ul>

      <H2 id="idea">Why low to high concentration, and not the reverse</H2>
      <p>A tip never comes away completely empty. A film of the previous sample stays on the inside wall and goes into the next one.</p>
      <p>Take that film from a concentrated sample into a dilute one and it can shift the dilute sample measurably — a small absolute amount of protein, but a large fraction of what was there.</p>
      <p>Go the other way and the same film is a small addition to a sample that already contains much more. The absolute carryover is the same; its relative effect is not.</p>
      <CarryoverDiagram locale="en" />

      <H2 id="how">Working through the samples</H2>
      <Steps steps={[
        { title: "Order the samples from low to high concentration." },
        { title: "Confirm you are dispensing samples of the same kind throughout." },
        { title: "Avoid leaving more of the previous sample in the tip than you have to." },
        { title: "Satisfy yourself that the carryover is small relative to the accuracy you need." },
      ]} />
      <p>If you do not know the concentrations well enough to order them, you do not know enough to skip tip changes either. Use a fresh tip each time.</p>

      <H2 id="never">When to change the tip whatever the order</H2>
      <ul>
        <li>Moving from a concentrated sample to a dilute one.</li>
        <li>Moving between different reagents or solutions — BCA reagent, standards, samples.</li>
        <li>Quantification that has to be accurate, or samples where material is scarce.</li>
        <li>Any time you are unsure of the concentration order.</li>
        <li>Whenever the kit instructions specify a tip change.</li>
      </ul>

      <H2 id="cautions">When not to use this</H2>
      <Callout kind="warn">
        <ul>
          <li>This does not mean tip changes can generally be skipped.</li>
          <li>Going from high to low concentration, change the tip as a matter of course.</li>
          <li>Never reuse a tip between BCA reagent, standards and samples.</li>
          <li>For accurate quantification, and for small or precious samples, use a fresh tip for every sample.</li>
          <li>Where the kit instructions specify tip changes, follow them.</li>
          <li>Do not use this approach where cross-contamination itself is the problem — anything involving nucleic acid amplification, for instance.</li>
        </ul>
      </Callout>

      <H2 id="summary">Summary: trading tips against accuracy</H2>
      <p>Dispensing from dilute to concentrated keeps carryover small relative to the sample receiving it. That is a reason it is sometimes acceptable to reuse a tip, not a reason it always is.</p>
      <p>When the measurement has to be right, change the tip. The rest of the time, the order costs nothing and saves a box of tips.</p>
      <p className="hint">This describes a practical habit, not a standard procedure valid for every BCA assay.</p>
    </ArticleLayout>
  );
}
