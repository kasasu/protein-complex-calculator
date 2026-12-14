import type { Metadata } from "next";
import { ArticleLayout, Callout, DataTable, H2, SourceBadge, Steps, type Reference, type TocItem } from "@/components/Article";
import { getPage } from "@/lib/pages";
import { articleMetadata, type Faq } from "@/lib/meta";

const page = getPage("/en/tips/iodoacetamide");
export const metadata: Metadata = articleMetadata(page);

const toc: TocItem[] = [
  { id: "why", label: "Why reduction alone is not enough" },
  { id: "reaction", label: "What the reaction actually does" },
  { id: "conditions", label: "Conditions people actually use" },
  { id: "dark", label: "Why fresh, and why dark" },
  { id: "quench", label: "What happens to the leftover reagent" },
  { id: "over", label: "Over-alkylation: residues other than cysteine" },
  { id: "caa", label: "How other alkylating reagents compare" },
  { id: "safety", label: "Handling" },
];

const faqs: Faq[] = [
  { q: "Why is iodoacetamide added after DTT rather than before?",
    a: "Reduction leaves free thiols, which re-oxidise back to disulfides once the reducing agent is diluted or air gets in. Iodoacetamide caps those thiols with a carbamidomethyl group that cannot be re-oxidised. Added before reduction it would have nothing to react with, because the disulfides are still closed." },
  { q: "Why does iodoacetamide have to be kept in the dark?",
    a: "Because it is light-sensitive. Suppliers specify storage protected from light and tell you to make the solution immediately before use rather than keeping a stock. Reactions are normally run wrapped in foil or in a drawer." },
  { q: "Can I keep a stock solution of iodoacetamide?",
    a: "Suppliers advise against it. The powder stores at 4 °C or −20 °C, desiccated and protected from light, but the solution should be prepared fresh for each experiment. A solution made the day before can give incomplete alkylation." },
  { q: "How much mass does alkylation add?",
    a: "One carbamidomethyl group per cysteine. Thermo Scientific gives this addition as 57.07 Da. In mass spectrometry it is set as a fixed modification on cysteine in the search parameters; the value to enter is 57.0215 monoisotopic (57.0520 average)." },
  { q: "Does the excess iodoacetamide need to be quenched before digestion?",
    a: "Reducing agent added after alkylation reacts with the leftover iodoacetamide. That property is widely used as the quench: top up with DTT to consume the excess before adding protease. Skipping it leaves reagent free to modify the enzyme or the peptides." },
  { q: "Iodoacetamide or another alkylating reagent — which is better?",
    a: "Systematic studies disagree. One found iodine-containing reagents caused roughly 3- to 10-fold more off-target alkylation and recommended acrylamide; another found iodoacetamide gave the most complete cysteine alkylation with the fewest side reactions and called it the best choice — that one did not include chloroacetamide in its comparison. Which matters depends on what your downstream analysis cannot afford to lose." },
  { q: "Why is alkylated methionine a problem?",
    a: "Alkylated methionine undergoes a neutral loss during mass spectrometry, so methionine-containing peptides often go unidentified. One comparison reported a more than 9-fold difference in methionine-containing PSMs between iodine and non-iodine reagents in in-gel digests." },
  { q: "Do I need to alkylate a protein with no cysteines?",
    a: "If there are no disulfides and no free cysteines, alkylation gains you nothing and leaves only the risk of side reactions. When the sequence is known, skipping it is worth considering." },
];

const references: Reference[] = [
  { title: "Pierce Iodoacetamide, Single-Use (MAN0011661)", publisher: "Thermo Fisher Scientific",
    url: "https://documents.thermofisher.com/TFS-Assets/LSG/manuals/MAN0011661_Iodoacetamide_SgleUse_UG.pdf",
    note: "States that alkylation after cystine reduction covalently adds a carbamidomethyl group (57.07 Da) and prevents disulfide formation, and that reducing agents added after alkylation react with excess iodoacetamide." },
  { title: "Protocols — In-gel digestion / In-solution digestion", publisher: "Proteome Exploration Laboratory, Caltech",
    url: "https://pel.caltech.edu/resources/protocols",
    note: "55 mM iodoacetamide in 100 mM ammonium bicarbonate, made fresh and kept dark, 20 min at room temperature; a separate in-solution protocol uses 250 mM for 15 min in the dark." },
  { title: "Iodoacetamide, PTMScan Qualified #88931", publisher: "Cell Signaling Technology",
    url: "https://www.cellsignal.com/products/88931",
    note: "Store the powder at 4 °C, desiccated and protected from light; prepare the solution fresh before each experiment." },
  { title: "Iodoacetamide — Stability and storage", publisher: "Selleck Chemicals",
    url: "https://www.selleckchem.com/products/iodoacetamide/stability.html",
    note: "Sensitive to light; store protected from light and minimise exposure; prepare solutions fresh, stock-solution storage not recommended." },
  { title: "Systematic Evaluation of Protein Reduction and Alkylation Reveals Massive Unspecific Side Effects by Iodine-containing Reagents", publisher: "Molecular & Cellular Proteomics (PMC5500753)",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5500753/",
    note: "Thirteen conditions across DTT/TCEP/BME and iodoacetamide/iodoacetic acid/acrylamide/chloroacetamide. Concludes that iodine-containing reagents should be avoided." },
  { title: "Evaluation and optimization of reduction and alkylation methods to maximize peptide identification with MS-based proteomics", publisher: "Molecular BioSystems (PMC5698164)",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5698164/",
    note: "Compared four alkylating reagents and reported iodoacetamide gave the highest number of peptides with alkylated cysteine and the lowest incomplete alkylation and side reactions — the opposite conclusion to the study above." },
  { title: "Protocol: In-Gel Digest", publisher: "Advanced Analysis Centre, University of Guelph",
    url: "https://www.uoguelph.ca/aac/system/files/Protocol_In-Gel%20Digest.pdf",
    note: "Explains that alkylation forms S-carboxyamidomethyl-cysteine, which cannot be re-oxidised to form disulfide bonds." },
  { title: "CAMCheck Kit Protocol", publisher: "JPT Peptide Technologies",
    url: "https://www.jpt.com/media/4c/ed/3b/1619087291/Protocol_CAMCheck_Kit.pdf",
    note: "Gives a final concentration of 10 mM iodoacetamide, or 50 mM if chloroacetamide is used instead." },
  { title: "Iodoacetamide — Material Safety Data Sheet (ACC# 50713)", publisher: "Fisher Scientific",
    url: "https://fscimage.fishersci.com/msds/50713.htm",
    note: "Toxic if swallowed; causes eye and skin irritation; mutagenic effects reported in laboratory experiments." },
];

export default function Page() {
  return (
    <ArticleLayout page={page} toc={toc} faqs={faqs} references={references}
      lead={<p>Most protocols say only this: reduce with DTT, add iodoacetamide, keep it dark, 20 minutes at room temperature. Why after the reduction, why in the dark, and what goes wrong if you add too much? Here is what the manufacturers&apos; documents and the comparison studies actually say.</p>}>

      <H2 id="why">Why reduction alone is not enough</H2>
      <p><SourceBadge kind="standard" locale="en" /></p>
      <p>DTT, TCEP and 2-mercaptoethanol break disulfide bonds and leave cysteines as free thiols. Thiols are reactive: once the reducing agent is diluted or air reaches the sample, they oxidise back.</p>
      <p>The trouble is that they do not necessarily find their original partner. Mispaired disulfides lock the protein into a fold it did not start in, and a protease can no longer reach its cleavage sites.</p>
      <p>Iodoacetamide (IAA, 2-iodoacetamide) is added to block those free thiols chemically. <SourceBadge kind="standard" locale="en" />The University of Guelph protocol explains that alkylation forms S-carboxyamidomethyl-cysteine, which cannot be re-oxidised into a disulfide bond, and notes that without this step cysteine-containing peptides are not identified to the same extent.</p>

      <H2 id="reaction">What the reaction actually does</H2>
      <p>The iodine is the leaving group. A thiolate (S⁻) attacks the adjacent carbon, iodide departs, and a –CH₂–CONH₂ (carbamidomethyl) group ends up covalently bound to the sulfur.</p>
      <p>Because the reaction runs on the thiolate rather than the protonated thiol, it stalls at low pH. That is why most protocols work around pH 8, in ammonium bicarbonate or Tris. As the later sections show, that same pH is also where the side reactions live.</p>
      <Callout kind="standard" title="Mass change">
        <p>Thermo Scientific states that alkylation with iodoacetamide after cystine reduction results in the covalent addition of a <strong>carbamidomethyl group (57.07 Da)</strong>. In mass spectrometry this is entered as a fixed modification on cysteine. The value to type is <strong>57.0215</strong> monoisotopic (57.0520 average); 57.07 is a rounded average mass, so do not enter it as-is when searching with a ppm tolerance.</p>
      </Callout>
      <p>Iodoacetic acid is a different reagent: it adds a carboxymethyl group and so introduces a negative charge. Iodoacetamide adds a neutral amide and leaves the charge unchanged. The added masses differ too, so the two are not interchangeable in a search.</p>

      <H2 id="conditions">Conditions people actually use</H2>
      <p><SourceBadge kind="standard" locale="en" /></p>
      <p>Concentrations and times vary widely between protocols. Some published figures:</p>
      <DataTable
        caption="Alkylation conditions as published by each source"
        head={["Source", "Concentration", "Conditions"]}
        rows={[
          ["Caltech PEL (in-gel)", "55 mM in 100 mM ammonium bicarbonate", "20 min, room temperature, dark, made fresh"],
          ["Caltech PEL (in-solution)", "small volume of 250 mM", "15 min, room temperature, dark"],
          ["JPT CAMCheck", "10 mM final", "30 min, 25 °C, dark"],
          ["JPT CAMCheck (chloroacetamide instead)", "50 mM final", "30 min, 25 °C, dark"],
        ]}
      />
      <p>The spread exists because what matters is excess over the total thiol in the tube — protein plus whatever reducing agent is still there. More residual reductant means more iodoacetamide consumed before it reaches your cysteines.</p>
      <Steps steps={[
        { title: "Reduce.", body: <p>DTT, TCEP or 2-mercaptoethanol, to open the disulfides.</p> },
        { title: "Make the iodoacetamide solution fresh.", body: <p>From powder. Do not use a solution made earlier.</p> },
        { title: "Add it, cover, and leave at room temperature.", body: <p>Roughly 15–30 min, wrapped in foil or in a drawer.</p> },
        { title: "Deal with the excess.", body: <p>Add reducing agent to consume what is left, or remove it by desalting or precipitation.</p> },
      ]} />

      <H2 id="dark">Why fresh, and why dark</H2>
      <p><SourceBadge kind="standard" locale="en" /></p>
      <p>Iodoacetamide is light-sensitive. Selleck Chemicals states that it is sensitive to light, that it should be stored protected from light with exposure minimised, and that solutions should be prepared fresh because stock-solution storage is not recommended. Cell Signaling Technology likewise specifies desiccated, light-protected storage of the powder at 4 °C and a fresh solution for each experiment.</p>
      <p>Caltech&apos;s protocol writes it into the method itself: make up FRESH and keep in the dark. The instruction is about reagent stability, not laboratory superstition.</p>
      <Callout kind="warn" title="Where this usually goes wrong">
        <p>Using yesterday&apos;s solution, or leaving the tube under the bench lights for an hour, lets the reagent decay and the alkylation finish incomplete. Incomplete alkylation shows up as lost cysteine-containing peptides in mass spectrometry, or as less clean banding on a gel.</p>
      </Callout>

      <H2 id="quench">What happens to the leftover reagent</H2>
      <p><SourceBadge kind="standard" locale="en" /></p>
      <p>Thermo Scientific states plainly that <strong>reducing agents added after alkylation will react with excess iodoacetamide</strong>. That is a warning and a method at the same time.</p>
      <p>Topping up with DTT once alkylation is done consumes the remaining reagent. Doing that before adding trypsin is the usual sequence.</p>
      <p>If you do not, everything in the next section stays on the table — and the protease itself is a target, since iodoacetamide is used deliberately as an irreversible inhibitor of enzymes that carry an active-site cysteine.</p>

      <H2 id="over">Over-alkylation: residues other than cysteine</H2>
      <p><SourceBadge kind="standard" locale="en" /></p>
      <p>Iodoacetamide reacts fastest with cysteine but it is not specific. Concentration, pH and incubation time decide how much else gets modified.</p>
      <p>Reported sites include lysine, histidine, methionine, tyrosine, threonine, glutamate, aspartate and the peptide N-terminus; which residues a given study counts varies. A systematic comparison searched seven amino acids (Y, S, D, T, H, E, K) plus the N-terminus and found <strong>the N-terminus was modified most often</strong>.</p>
      <Callout kind="warn" title="Why alkylated methionine is the worst case">
        <p>Alkylated methionine undergoes a neutral loss during mass spectrometry, so those peptides go unidentified. In the same comparison, <strong>methionine-containing PSMs differed by more than 9-fold</strong> between iodine and non-iodine reagents in in-gel digests.</p>
      </Callout>
      <p>Over-alkylation is most likely when the reagent is too concentrated, the incubation runs long, the pH is high, or the protein amount was overestimated so the reagent went in at a large excess. Around pH 8 the alkylation works well; raising the pH from there brings in reaction with the amine of lysine (pKa about 10.5).</p>

      <H2 id="caa">How other alkylating reagents compare</H2>
      <p><SourceBadge kind="standard" locale="en" /></p>
      <p>This is genuinely unsettled, so both reports are given here rather than a verdict.</p>
      <p>A systematic evaluation in <em>Molecular &amp; Cellular Proteomics</em> compared thirteen conditions across three reducing agents (DTT, TCEP, BME) and four alkylating reagents (iodoacetamide, iodoacetic acid, acrylamide, chloroacetamide). Iodine-containing reagents produced roughly 3- to 10-fold more off-target alkylation than the others, with chloroacetamide the lowest. For in-gel digests, DTT/iodoacetamide gave 3,193 PSMs against 7,365 for DTT/chloroacetamide, a 131% increase. The authors conclude that iodine-containing reagents should be avoided. What they actually recommend, though, is not chloroacetamide but <strong>acrylamide</strong> — DTT with acrylamide for in-solution digests, BME with acrylamide for in-gel digests. Chloroacetamide comes out lowest for off-target alkylation but is not part of either recommended pairing.</p>
      <p>A study in <em>Molecular BioSystems</em> reached the opposite conclusion. Its four reagents were iodoacetamide, acrylamide, N-ethylmaleimide and 4-vinylpyridine — <strong>chloroacetamide was not among them</strong>. Across those four, iodoacetamide gave the highest number of peptides with alkylated cysteine and the lowest numbers showing incomplete alkylation and side reactions, and the authors judged it still the best choice. They note acrylamide gave similar results and could serve as an alternative.</p>
      <Callout kind="note" title="Reading the disagreement">
        <p>The reagents compared, the conditions, the samples and the identification pipelines all differ, so this is less one study being wrong than the two optimising different things. What is unsettled is whether iodoacetamide is acceptable — not whether chloroacetamide is. If methionine-containing peptide coverage is what you cannot lose, the first result bites. If completeness of cysteine alkylation is the priority, the second applies. Note that the reagent <strong>both</strong> studies put forward as a workable alternative is acrylamide. Choose on what your own experiment would miss.</p>
      </Callout>

      <H2 id="safety">Handling</H2>
      <p><SourceBadge kind="standard" locale="en" /></p>
      <p>The Fisher Scientific MSDS lists iodoacetamide as toxic if swallowed, causing eye and skin irritation, with mutagenic effects reported in laboratory experiments and tumour development reported in animal studies. It also notes that repeated or prolonged exposure may cause allergic reactions in sensitive individuals.</p>
      <p>Wear gloves and eye protection, and weigh the powder with local exhaust. Follow the SDS for the product you hold and your institution&apos;s rules.</p>
      <Callout kind="note" title="About this article">
        <p>Every figure above is quoted from the source named next to it. Suitable conditions depend on the sample and the goal, so follow the protocol supplied with the reagent you are using.</p>
      </Callout>
    </ArticleLayout>
  );
}
