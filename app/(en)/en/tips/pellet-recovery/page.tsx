import type { Metadata } from "next";
import { ArticleLayout, Callout, H2, SourceBadge, Steps, type Reference, type TocItem } from "@/components/Article";
import { PelletDiagram } from "@/components/Diagrams";
import { getPage } from "@/lib/pages";
import { articleMetadata, type Faq } from "@/lib/meta";

const page = getPage("/en/tips/pellet-recovery");
export const metadata: Metadata = articleMetadata(page);

const toc: TocItem[] = [
  { id: "when", label: "When the pellet is invisible, or comes up with the supernatant" },
  { id: "why", label: "Pellet position in a fixed-angle rotor, and hinge orientation" },
  { id: "how", label: "Removing the supernatant without touching the pellet" },
  { id: "cautions", label: "What to watch so the pellet is not lost" },
];

const faqs: Faq[] = [
  { q: "Does the hinge have to face outward?",
    a: "What matters is that every tube goes in the same way round. If your lab or your rotor has a convention, follow it. Once the orientation is consistent, you can predict where the pellet forms." },
  { q: "What if I cannot see the pellet?",
    a: "Small pellets are often invisible. Work out where it should be from the hinge, draw the supernatant off the opposite wall, and leave the last of the liquid behind rather than chasing it." },
  { q: "Does this apply to a swinging-bucket rotor?",
    a: "The orientation trick is less useful there. In a swinging-bucket rotor the tubes swing horizontal during the spin, so material collects at the bottom of the tube rather than on one wall." },
  { q: "How much supernatant should I leave?",
    a: "Enough that you are not disturbing the pellet — usually a small residual volume. If that residue would interfere downstream, a second short spin after removing most of the supernatant lets you take the rest safely." },
];

const references: Reference[] = [
  { title: "Centrifugation Protocol", publisher: "Addgene", url: "https://addgene.org/protocols/centrifugation",
    note: "Describes loading microcentrifuge tubes with the lid tab facing up or outward so that pellets form in the same place in every tube." },
  { title: "When to Use a Fixed-angle Rotor or a Swing-bucket Rotor?", publisher: "Eppendorf Lab Academy",
    url: "https://www.eppendorf.com/sg-en/lab-academy/topics-methods-technology/centrifugation/when-to-use-a-fixed-angle-rotor-or-a-swing-bucket-rotor",
    note: "How pellet position differs between fixed-angle and swinging-bucket rotors." },
];

export default function Page() {
  return (
    <ArticleLayout page={page} toc={toc} faqs={faqs} references={references}
      lead={<p>Taking the supernatant off a pellet you cannot see is a good way to lose it. Line the tubes up the same way before the spin and you will know which side to avoid.</p>}>

      <H2 id="when">When the pellet is invisible, or comes up with the supernatant</H2>
      <ul>
        <li>The pellet is small and hard to see.</li>
        <li>You need the supernatant off without disturbing or aspirating the pellet.</li>
        <li>You are processing several samples and want them all handled the same way.</li>
      </ul>

      <H2 id="why">Pellet position in a fixed-angle rotor, and hinge orientation</H2>
      <p><SourceBadge kind="standard" locale="en" /></p>
      <p>Material does not settle straight down. It moves outward, away from the axis of rotation, so where it ends up depends on how the tube is held during the spin.</p>
      <p>In a fixed-angle rotor the tube stays tilted, and the pellet forms low on the wall facing outward. In a swinging-bucket rotor the tube swings horizontal and the pellet forms at the bottom.</p>
      <p>So with microcentrifuge tubes, check the hinge before you load them and put every tube in the same way round. With the hinge outward in a fixed-angle rotor, the pellet will be on the hinge side.</p>
      <PelletDiagram locale="en" />

      <H2 id="how">Removing the supernatant without touching the pellet</H2>
      <Steps steps={[
        { title: "Check the hinge orientation before loading.", body: <p>Every tube the same way round — outward, for instance.</p> },
        { title: "Know which rotor you are using.", body: <p>Fixed-angle and swinging-bucket rotors put the pellet in different places.</p> },
        { title: "Do not rotate the tube on the way out.", body: <p>Use the hinge as a marker so you keep track of which side the pellet is on.</p> },
        { title: "Draw the supernatant off the opposite wall.", body: <p>Run the tip down the far wall, following the liquid level down as you aspirate.</p> },
        { title: "Leave the last of the supernatant behind.", body: <p>Do not chase the final drops across the pellet.</p> },
      ]} />
      <Callout kind="lab" title="What we do in practice">
        <p><SourceBadge kind="lab" locale="en" /></p>
        <p>Steps 4 and 5 — following the far wall down, and stopping short of the last of the liquid — are habits rather than documented procedure. Adjust them to how much you need to recover and how firmly the pellet is packed.</p>
      </Callout>

      <H2 id="cautions">What to watch so the pellet is not lost</H2>
      <Callout kind="warn">
        <ul>
          <li>Pellet position depends on the rotor, its angle, the tube and the run conditions.</li>
          <li>It will not land in exactly the same place every time.</li>
          <li>A very small pellet may not be visible at all.</li>
          <li>Handle the tube gently coming out of the rotor; a loose pellet resuspends easily.</li>
          <li>For ultracentrifuge tubes and other specialised consumables, follow the manufacturer&apos;s instructions.</li>
        </ul>
      </Callout>
    </ArticleLayout>
  );
}
