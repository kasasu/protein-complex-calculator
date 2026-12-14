import type { Metadata } from "next";
import { ArticleLayout, Callout, DataTable, H2, SourceBadge, Steps, type Reference, type TocItem } from "@/components/Article";
import { PrimerDiagram } from "@/components/Diagrams";
import { getPage } from "@/lib/pages";
import { articleMetadata, type Faq } from "@/lib/meta";

const page = getPage("/en/tips/pcr-restriction-site");
export const metadata: Metadata = articleMetadata(page);

const NEB_CLEAVAGE = "https://www.neb.com/en-us/tools-and-resources/usage-guidelines/cleavage-close-to-the-end-of-dna-fragments";

const toc: TocItem[] = [
  { id: "when", label: "When the insert has no usable restriction site" },
  { id: "idea", label: "What adding the site to the primer does" },
  { id: "structure", label: "Anatomy of the primer: extra bases, recognition site, annealing region" },
  { id: "flow", label: "From design to digestion" },
  { id: "design", label: "Why the enzyme fails to cut, and how to design around it" },
  { id: "seamless", label: "How this differs from seamless cloning" },
  { id: "summary", label: "Summary: adding a site after the fact" },
];

const faqs: Faq[] = [
  { q: "How many extra bases should I add?",
    a: "NEB suggest six bases upstream of the recognition site as a rule of thumb. The requirement varies by enzyme, and NEB publish a table of how many base pairs each enzyme needs from the end of a fragment. Check the table for the enzyme you are using." },
  { q: "Can the extra bases be anything?",
    a: "No. NEB advise choosing them so that they do not form a palindrome and do not create primer dimers." },
  { q: "What if the recognition sequence also occurs inside my insert?",
    a: "The digest will cut the insert as well. Check the sequence before you choose the enzyme, and pick one that does not cut internally." },
  { q: "Do I need a restriction site for Gibson Assembly?",
    a: "Normally no. Seamless methods join fragments through homologous overlaps, so there is no recognition sequence to introduce." },
  { q: "Should I purify the PCR product before digesting?",
    a: "Yes, generally. Polymerase, nucleotides and the PCR buffer can interfere with the digest, and the recommended buffer for the restriction enzyme is not the PCR buffer." },
];

const references: Reference[] = [
  { title: "Cleavage Close to the End of DNA Fragments", publisher: "New England Biolabs", url: NEB_CLEAVAGE,
    note: "Experimentally determined table of how many base pairs each enzyme needs between its recognition site and the end of the fragment. For enzymes not listed, six base pairs on either side is given as the general rule." },
  { title: "Restriction Enzyme Digest Protocol: Cutting Close to DNA End", publisher: "New England Biolabs",
    url: "https://www.neb.com/en-us/tools-and-resources/video-library/restriction-enzyme-digest-protocol-cutting-close-to-dna-end",
    note: "The rule of thumb for designing a primer with a restriction site, and how to choose the extra bases." },
];

export default function Page() {
  return (
    <ArticleLayout page={page} toc={toc} faqs={faqs} references={references} badge={<SourceBadge kind="standard" locale="en" />}
      lead={<>
        <p>You want to clone a fragment by restriction digest and ligation, and the fragment has no usable recognition site in the right place.</p>
        <p>You do not have to find a different enzyme or a different strategy. Put the site on the 5&apos; end of the PCR primer, and the product comes out carrying it.</p>
      </>}>

      <H2 id="when">When the insert has no usable restriction site</H2>
      <ul>
        <li>The vector&apos;s cloning site uses enzymes your insert has no sites for.</li>
        <li>You want directional cloning, with a different site at each end.</li>
        <li>You already have a template and want a fragment ready for a digest.</li>
      </ul>

      <H2 id="idea">What adding the site to the primer does</H2>
      <p>A primer does not have to match the template over its whole length. The 3&apos; end has to anneal; the 5&apos; end can carry whatever you like, and it gets copied into the product.</p>
      <p>Add a recognition sequence there, amplify, then digest the product with that enzyme and you have a fragment with the ends you need.</p>

      <H2 id="structure">Anatomy of the primer: extra bases, recognition site, annealing region</H2>
      <p>A primer carrying a restriction site has three parts.</p>
      <PrimerDiagram locale="en" />
      <ol>
        <li><strong>Extra bases at the 5&apos; end</strong> — so the enzyme has something to bind and can cut efficiently near the end.</li>
        <li><strong>The recognition sequence</strong> — for the enzyme you have chosen.</li>
        <li><strong>The annealing region</strong> — the part that binds the template.</li>
      </ol>

      <H2 id="flow">From design to digestion</H2>
      <Steps steps={[
        { title: "Check the vector's cloning site and choose the enzymes." },
        { title: "Confirm that the same recognition sequences do not occur inside the insert." },
        { title: "Add the recognition sequence and the extra bases to the 5' end of each primer." },
        { title: "Amplify the target with the new primers." },
        { title: "Purify the PCR product." },
        { title: "Digest the product and the vector with the chosen enzymes." },
        { title: "Purify the fragments as needed and ligate." },
      ]} />

      <H2 id="design">Why the enzyme fails to cut, and how to design around it</H2>
      <h3>1. Put extra bases in front of the site</h3>
      <p>Many restriction enzymes cut poorly when their recognition sequence sits right at the end of a fragment: there is not enough DNA for the enzyme to bind.</p>
      <p>NEB suggest adding six bases upstream of the recognition site as a rule of thumb. The requirement is enzyme-specific, so check the documentation for yours — NEB publish a <a href={NEB_CLEAVAGE} target="_blank" rel="noopener noreferrer">table of the requirement for each enzyme</a>.</p>
      <Callout kind="warn" title="The extra bases are not arbitrary">
        <p>NEB also advise choosing them so that they do not form a palindrome and do not create primer dimers.</p>
      </Callout>
      <h3>2. Check the insert for internal sites</h3>
      <p>If the recognition sequence also occurs inside the target, the digest will cut the insert in two. Check the sequence first.</p>
      <h3>3. Check the vector side</h3>
      <p>Confirm the vector has suitable sites at the position you want the insert. Using two different enzymes gives you directional cloning, which saves screening for orientation later.</p>
      <h3>4. Watch what the addition does to the primer</h3>
      <p>Adding a site makes the primer substantially longer. The annealing temperature is set by the annealing region, not the whole oligo — but check Tm, GC content, secondary structure and primer dimers before ordering.</p>

      <H2 id="seamless">How this differs from seamless cloning</H2>
      <p>This is preparation for restriction-and-ligation cloning. Gibson Assembly and similar methods work on a different principle.</p>
      <DataTable caption="How the fragments are joined" head={["Method", "How fragments are joined"]} rows={[
        ["Restriction digest and ligation", "complementary ends created by the enzyme"],
        ["Gibson Assembly and similar", "homologous overlap sequences between fragments"],
      ]} />
      <p>With seamless methods you normally have no recognition sequence to introduce — and no scar left behind by one.</p>

      <H2 id="summary">Summary: adding a site after the fact</H2>
      <p>A missing restriction site is not a reason to abandon restriction cloning. Put the site on the 5&apos; end of the primer, with a few extra bases in front of it, and the PCR product comes out ready to digest.</p>
      <p>Check the insert for internal sites and the vector for compatible ones before you order the oligos, and the rest is routine.</p>
      <p className="hint">Recognition sequences, the number of extra bases and digest conditions all vary by enzyme. Follow the current documentation from the supplier of the enzyme you use.</p>
    </ArticleLayout>
  );
}
