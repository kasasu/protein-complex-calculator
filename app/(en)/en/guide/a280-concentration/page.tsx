import type { Metadata } from "next";
import { ArticleLayout, Callout, DataTable, Eq, ExcelCta, H2, Steps, ToolCta, type Reference, type TocItem } from "@/components/Article";
import { getPage } from "@/lib/pages";
import { articleMetadata, type Faq } from "@/lib/meta";

const page = getPage("/en/guide/a280-concentration");
export const metadata: Metadata = articleMetadata(page);

const toc: TocItem[] = [
  { id: "what", label: "1. What A280 measures" },
  { id: "beer-lambert", label: "2. The Beer-Lambert law" },
  { id: "mg-per-ml", label: "3. Converting molar concentration to mg/mL" },
  { id: "example", label: "4. Worked example" },
  { id: "epsilon", label: "5. Where to get the extinction coefficient" },
  { id: "cautions", label: "6. What to watch for when measuring" },
  { id: "oligomer", label: "7. Monomers, oligomers and particles" },
  { id: "tool", label: "8. Feeding the result into a ratio calculation" },
];

const faqs: Faq[] = [
  { q: "If A280 is 0.5, is the concentration 0.5 mg/mL?",
    a: "Not necessarily. It depends on the extinction coefficient of your protein, the path length of the instrument and any dilution you made. The convenient case where A280 of 1 equals 1 mg/mL applies to a protein whose extinction coefficient happens to equal its molecular weight in Da." },
  { q: "What if I do not know the extinction coefficient?",
    a: "You can compute a theoretical value from the amino acid sequence with a tool such as ProtParam. Bear in mind that the theoretical value assumes the protein you are measuring matches that sequence, and that the sample is not contaminated." },
  { q: "A280 and BCA give me different numbers. Which is right?",
    a: "They measure different things, so they need not agree. A280 responds to aromatic residues; BCA responds to peptide bonds and some side chains, calibrated against a standard protein. Check for nucleic acid contamination, buffer components, and how well your protein resembles the BCA standard." },
  { q: "Can I measure A280 straight through a plastic cuvette?",
    a: "Only if the cuvette is UV-transparent. Standard polystyrene cuvettes absorb strongly at 280 nm. Use quartz, UV-grade plastic, or a microvolume spectrophotometer." },
  { q: "If A280 is 1.0, what is the concentration in mg/mL?",
    a: "There is no single answer, because it depends on the protein. Divide by the mass extinction coefficient — the value ProtParam reports as Abs 0.1%. The Thermo Scientific NanoDrop bulletin lists BSA at ε1% 6.7 (Abs 0.1% = 0.67) and IgG at 13.7 (Abs 0.1% = 1.37). On those values A280 = 1.0 is about 1.5 mg/mL for BSA and about 0.7 mg/mL for IgG — more than a two-fold difference. The same bulletin puts most protein ε1% values between 4.0 and 24.0, which is an A280 of 0.4 to 2.4 for a 1 mg/mL solution — so “A280 = 1.0 means about 1 mg/mL” can be well off." },
  { q: "What is the formula for concentration from absorbance?",
    a: "For molar concentration, c = A ÷ (ε × l), where ε is the molar extinction coefficient in M⁻¹cm⁻¹ and l the path length in cm. For mg/mL it is simpler to use the mass extinction coefficient: concentration (mg/mL) = A280 ÷ Abs 0.1%. Multiply by the dilution factor if you diluted before measuring." },
  { q: "ProtParam gives two extinction coefficients — which one?",
    a: "ProtParam reports one value assuming all cysteines form cystines (disulfides) and one assuming all cysteines are reduced. In a buffer containing reducing agent the reduced value is closer; where disulfides are intact, the oxidised value is. The two are often close, so the important thing is to record which you used." },
];

const references: Reference[] = [
  { title: "How to measure and predict the molar absorption coefficient of a protein (Protein Science, 1995, 4:2411–2423)", publisher: "Pace C.N. et al.",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2143013", note: "The paper behind most sequence-based extinction coefficient predictions, covering the contributions of Trp, Tyr and cystine." },
  { title: "ProtParam", publisher: "Expasy / SIB Swiss Institute of Bioinformatics", url: "https://web.expasy.org/protparam/",
    note: "Computes theoretical molecular weight and extinction coefficient at 280 nm from a sequence." },
  { title: "ProtParam documentation", publisher: "Expasy / SIB Swiss Institute of Bioinformatics", url: "https://web.expasy.org/protparam/protparam-doc.html",
    note: "How the extinction coefficient is calculated, and the caveats for multimeric proteins." },
  { title: "NanoDrop Spectrophotometers: Protein A280 (technical support bulletin)", publisher: "Thermo Fisher Scientific",
    url: "https://assets.thermofisher.com/TFS-Assets/CAD/manuals/ts-nanodrop-a280-r2.pdf", note: "Basics and troubleshooting for A280 on a microvolume instrument." },
  { title: "Blanking with high absorbing buffers such as RIPA negatively affects Protein A280 measurements (T145)", publisher: "Thermo Fisher Scientific",
    url: "https://assets.thermofisher.com/TFS-Assets/MSD/Technical-Notes/blanking-high-absorbing-buffers-T145.pdf", note: "What a strongly UV-absorbing buffer does to the measurement." },
  { title: "Measuring Concentration", publisher: "Center for Macromolecular Interactions, Harvard Medical School", url: "https://cmi.hms.harvard.edu/measuring-concentration",
    note: "A280 compared with BCA, Bradford and other assays." },
];

export default function Page() {
  return (
    <ArticleLayout page={page} toc={toc} faqs={faqs} references={references}
      lead={<>
        <p>Absorbance at 280 nm is the quickest way to put a number on a protein concentration: it needs no reagents, no standard curve and no incubation, and the sample can usually be recovered.</p>
        <p>It works because tryptophan and tyrosine absorb in the near UV. Given an extinction coefficient, the Beer-Lambert law turns the reading into a concentration.</p>
        <p>This guide covers the arithmetic — molar concentration and mg/mL — and the conditions under which the number you get is worth trusting.</p>
      </>}>

      <H2 id="what">1. What A280 measures</H2>
      <p>A280 is the absorbance of the sample at 280 nm.</p>
      <p>Tryptophan (Trp) and tyrosine (Tyr) absorb near 280 nm; cystine contributes a little as well. The more of those a protein contains, the more it absorbs at a given molar concentration, which is why the extinction coefficient is protein-specific.</p>
      <p>The flip side is that A280 does not distinguish your protein from anything else in the cuvette that absorbs at 280 nm. It suits reasonably pure preparations. Nucleic acid contamination in particular will inflate the reading.</p>

      <H2 id="beer-lambert">2. The Beer-Lambert law</H2>
      <Eq label="A equals epsilon times l times c"><var>A</var> = <var>ε</var> × <var>l</var> × <var>c</var></Eq>
      <DataTable caption="Symbols" head={["Symbol", "Meaning", "Unit"]} rows={[
        ["A", "absorbance", "(dimensionless)"],
        ["ε", "molar extinction coefficient", "M⁻¹cm⁻¹"],
        ["l", "path length", "cm"],
        ["c", "molar concentration", "mol/L"],
      ]} />
      <p>Rearranged for concentration:</p>
      <Eq><var>c</var> [mol/L] = A280 ÷ (<var>ε</var> × <var>l</var>)</Eq>
      <p>If you diluted the sample before measuring, multiply by the dilution factor to get back to the stock:</p>
      <Eq>stock concentration [mol/L] = A280 × dilution factor ÷ (<var>ε</var> × path length)</Eq>
      <p>For an undiluted sample the dilution factor is 1.</p>

      <H2 id="mg-per-ml">3. Converting molar concentration to mg/mL</H2>
      <p>With the molecular weight in daltons:</p>
      <Eq>concentration [mg/mL] = concentration [mol/L] × molecular weight [Da]</Eq>
      <p>This works because 1 Da is numerically 1 g/mol, and 1 g/L is numerically 1 mg/mL.</p>
      <p>A 50,000 Da protein at 20 µM:</p>
      <Eq>20 × 10⁻⁶ × 50,000 = 1.0 mg/mL</Eq>
      <Callout kind="warn" title="Watch the units">
        <p>With the molecular weight in Da there is no division by 1,000. With the molecular weight in kDa the formula becomes concentration [mg/mL] = concentration [mol/L] × molecular weight [kDa] × 1,000. Mixing the two up puts you out by a factor of 1,000.</p>
      </Callout>

      <H2 id="example">4. Worked example</H2>
      <DataTable caption="Conditions" head={["", "Value"]} rows={[
        ["Molecular weight", "50,000 Da"],
        ["Extinction coefficient ε", "50,000 M⁻¹cm⁻¹"],
        ["A280 (measured)", "0.5"],
        ["Dilution factor", "2"],
        ["Path length", "1 cm"],
      ]} />
      <Steps steps={[
        { title: "Molar concentration",
          eq: <><span className="eq-line"><var>c</var> = (0.5 × 2) ÷ (50,000 × 1)</span><span className="eq-line"><var>c</var> = 0.00002 mol/L = 2.0 × 10⁻⁵ mol/L</span></> },
        { title: "Mass concentration",
          eq: <><span className="eq-line">2.0 × 10⁻⁵ × 50,000</span><span className="eq-line">= 1.0 mg/mL</span></> },
      ]} />
      <p>The stock is <strong>1.0 mg/mL</strong>, or 20 µM.</p>

      <H2 id="epsilon">5. Where to get the extinction coefficient</H2>
      <p>ε depends on the amino acid sequence. In practice you either take the value the supplier quotes, or compute a theoretical one from the sequence.</p>
      <p><a href="https://web.expasy.org/protparam/" target="_blank" rel="noopener noreferrer">ExPASy ProtParam</a> will give you both the molecular weight and ε at 280 nm from a sequence.</p>
      <p>Use the sequence of the protein you are actually measuring. If a tag is still attached, or has been cleaved, the sequence — and therefore both the molecular weight and ε — changes.</p>

      <H2 id="cautions">6. What to watch for when measuring</H2>
      <h3>Blank against the right buffer</h3>
      <p>Some buffer components absorb in the near UV. Blank with the same buffer the protein is in, not with water.</p>
      <h3>Nucleic acid contamination</h3>
      <p>DNA and RNA absorb strongly at 260 nm and appreciably at 280 nm, which inflates the apparent protein concentration. The A260/A280 ratio is a useful warning sign, but it is a rough indicator rather than a quantitative measure of contamination.</p>
      <h3>Know your path length</h3>
      <p>A standard cuvette is 1 cm; microvolume instruments use a much shorter path. Use the path length the instrument actually applies, and do not apply a correction twice if the instrument has already normalised the reading.</p>
      <h3>Stay inside the working range</h3>
      <p>Very high absorbances fall outside the linear range, and readings close to the detection limit are noisy. Dilute into range, and check the specification for your instrument.</p>
      <h3>Some proteins are poor candidates</h3>
      <p>A protein with few or no Trp and Tyr residues absorbs weakly, so a small error in the blank becomes a large error in the concentration. Mixtures and samples containing other UV-absorbing components are also difficult. In those cases consider BCA, Bradford or another assay suited to the sample.</p>

      <H2 id="oligomer">7. Monomers, oligomers and particles</H2>
      <p>If you work with oligomers, the molecular weight and the extinction coefficient must refer to the same thing.</p>
      <DataTable caption="Keep the basis consistent" head={["Counting", "Molecular weight", "Extinction coefficient"]} rows={[
        ["One whole particle as one molecule", "whole particle", "whole particle"],
        ["One subunit as one molecule", "subunit", "subunit"],
      ]} />
      <Callout kind="warn">
        <p>The common mistake is to scale the molecular weight up to the whole particle while leaving ε at the subunit value. That puts the molar concentration out by the subunit count.</p>
      </Callout>
      <p>Note that mass concentration in mg/mL is unaffected by this choice — only the molar concentration changes.</p>

      <H2 id="tool">8. Feeding the result into a ratio calculation</H2>
      <p>Once you have a concentration, the next step is usually how much to pipette for a target molar ratio.</p>
      <ToolCta locale="en" />
      <ExcelCta locale="en">The Excel version takes the A280 reading, extinction coefficient, dilution factor and path length directly, and carries the resulting concentration through to the ratio calculation.</ExcelCta>
      <p className="hint">A concentration from A280 is an estimate conditioned on the molecular weight, extinction coefficient and path length you supplied. For anything critical, cross-check against a second method.</p>
    </ArticleLayout>
  );
}
