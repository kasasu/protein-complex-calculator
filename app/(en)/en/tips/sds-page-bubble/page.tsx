import type { Metadata } from "next";
import { ArticleLayout, Callout, H2, SourceBadge, Steps, type Reference, type TocItem } from "@/components/Article";
import { SdsBubbleDiagram, TipAssemblyDiagram } from "@/components/Diagrams";
import { getPage } from "@/lib/pages";
import { articleMetadata, type Faq } from "@/lib/meta";

const page = getPage("/en/tips/sds-page-bubble");
export const metadata: Metadata = articleMetadata(page);

const toc: TocItem[] = [
  { id: "when", label: "When a bubble is stuck between the glass plates" },
  { id: "how", label: "Stacking two tips to aim the stream" },
  { id: "points", label: "Why stacking the tips reaches the bubble" },
  { id: "cautions", label: "Not damaging the gel or the plates" },
  { id: "standard", label: "How this relates to the manufacturer's procedure" },
  { id: "summary", label: "Summary: getting a trapped bubble out" },
];

const faqs: Faq[] = [
  { q: "Does this work for bubbles trapped while casting the gel?",
    a: "No. This is for a cast gel already mounted in the tank with running buffer in place. For bubbles during casting, follow the gel or reagent manufacturer's procedure — pouring to avoid trapping air in the first place." },
  { q: "Will it always get the bubble out?",
    a: "No. It depends on where the bubble sits, how big it is and how the cassette is built. Do not force it with a harder stream; if it will not shift, reseating the cassette according to the instrument manual is a reasonable alternative." },
  { q: "Is there a right combination of tip sizes?",
    a: "There is no standard combination. This is something we do in our lab, adjusted to the tips and the tank we happen to use. Choose a shape that will not scratch the plates or the spacers." },
  { q: "The bubble will not come out — what else can I try?",
    a: "Tilting or tapping the tank often does nothing, because the bubble is held between the plates. Moving it with a stream of running buffer works better: stack tips to aim the outflow at the bubble and push it clear. If it still will not move, pulling the gel and reseating it is usually faster than persisting." },
  { q: "What happens if I run the gel with the bubble still there?",
    a: "It depends where it sits. A bubble in the buffer gap outside the gel obstructs current and can distort the nearby lanes. A bubble in a well or against the gel face affects loading and the run itself. Clear it before running where you can." },
  { q: "There is a bubble in the well — now what?",
    a: "Before loading, flush it out with a gentle stream of running buffer from a pipette. If you only notice after loading, working on it risks dispersing the sample; running the gel and reading the result is often the better call." },
];

const references: Reference[] = [
  { title: "Mini-PROTEAN Tetra Cell Instruction Manual", publisher: "Bio-Rad Laboratories", url: "https://www.bio-rad.com/webroot/web/pdf/lsr/literature/10007296.pdf",
    note: "Assembling the cassette and seating it in the tank — the standard handling procedure for the instrument." },
  { title: "TGX and TGX Stain-Free FastCast Acrylamide Kit and Starter Kit Instruction Manual", publisher: "Bio-Rad Laboratories",
    url: "https://www.bio-rad.com/sites/default/files/webroot/web/pdf/lsr/literature/10033918.pdf", note: "Casting procedure, including pouring the gel solution without trapping bubbles." },
  { title: "Precise Protein Gels User Guide", publisher: "Thermo Fisher Scientific", url: "https://assets.thermofisher.com/TFS-Assets/LSG/manuals/MAN0011499_Precise_Protein_Gels_UG.pdf",
    note: "Includes flushing the wells with running buffer by pipette before loading, to clear air from the wells." },
];

export default function Page() {
  return (
    <ArticleLayout page={page} toc={toc} faqs={faqs} references={references} badge={<SourceBadge kind="lab" locale="en" />}
      lead={<p>A trick for clearing an air bubble trapped between the glass plates of an SDS-PAGE cassette, using nothing but the pipette tips already on the bench.</p>}>

      <H2 id="when">When a bubble is stuck between the glass plates</H2>
      <p>You mount a cast gel in the tank, fill it with running buffer, and a bubble stays put between the plates below the gel, where there is no gel to displace it.</p>
      <p>Buffer cannot reach that region properly while the bubble sits there, so it is worth clearing before the run starts.</p>
      <SdsBubbleDiagram locale="en" />

      <H2 id="how">Stacking two tips to aim the stream</H2>
      <p>An ordinary tip is hard to aim into the narrow gap between the plates: it is too short and too blunt, and the stream goes where the tip points, which is straight down.</p>
      <p>So change the shape of the end. Fit a large tip to the pipette, then <strong>push a medium tip into the opening at its end</strong>. The two tips together make a longer, narrower nose. Bend the end of the medium tip to set the direction the liquid leaves in.</p>
      <TipAssemblyDiagram locale="en" />
      <Steps steps={[
        { title: "Fit a large tip to the pipette." },
        { title: "Push a medium tip into the opening at the end of the large tip." },
        { title: "Bend the end of the medium tip to aim the stream." },
        { title: "Point it near the bubble and dispense running buffer gently." },
        { title: "Push the bubble out from between the plates." },
      ]} />
      <p>Shaping the end this way lets you direct the liquid sideways, into a gap a straight tip cannot address.</p>

      <H2 id="points">Why stacking the tips reaches the bubble</H2>
      <ul>
        <li>No special equipment — ordinary tips do the job.</li>
        <li>Stacking the tips gets the end into a gap that is otherwise out of reach.</li>
        <li>Bending the end lets you choose which way the liquid goes.</li>
        <li>A gentle stream is enough; force risks the gel and the plates.</li>
      </ul>

      <H2 id="cautions">Not damaging the gel or the plates</H2>
      <Callout kind="warn" title="Before you try it">
        <ul>
          <li>This is for a <strong>polymerised</strong> gel already in the tank. It is not for the casting stage; follow the manufacturer&apos;s procedure there.</li>
          <li>Do not touch the gel with the tip or press on it. A polymerised gel damages easily.</li>
          <li>Dispense gently. Do not use a forceful stream.</li>
          <li>Do not scrape the plates or the spacers with the tip.</li>
          <li>It will not always clear every bubble.</li>
          <li>If you are handling unpolymerised acrylamide at any point, wear gloves and eye protection.</li>
        </ul>
      </Callout>
      <Callout kind="lab">
        <p>This is practice from our own lab, not a manufacturer-recommended procedure. Adapt the tip combination to your own equipment, and follow the instrument manual.</p>
      </Callout>

      <H2 id="standard">How this relates to the manufacturer's procedure</H2>
      <p><SourceBadge kind="standard" locale="en" /></p>
      <p>Gel and tank manufacturers document how to cast and mount gels: pour the gel solution without trapping air, and flush the wells with running buffer by pipette before loading (see the references).</p>
      <p>Nothing here replaces that. It addresses one case those procedures do not cover — buffer that needs to reach an awkward spot between the plates, below the gel.</p>

      <H2 id="summary">Summary: getting a trapped bubble out</H2>
      <p>If a bubble is stuck between the plates after you have mounted the gel, a large tip with a medium tip pushed into its end, bent to aim the stream, will often shift it.</p>
      <p>It costs nothing and uses what is already on the bench. Just keep the stream gentle and keep the tip off the gel and the glass.</p>
      <p className="hint">This describes practice from one lab, not a standard procedure valid for every tank and every bubble. Adapt it to your own equipment, and work safely.</p>
    </ArticleLayout>
  );
}
