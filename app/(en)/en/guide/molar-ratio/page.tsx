import type { Metadata } from "next";
import { ArticleLayout, Callout, DataTable, Eq, ExcelCta, H2, Steps, ToolCta, type Reference, type TocItem } from "@/components/Article";
import { getPage } from "@/lib/pages";
import { articleMetadata, type Faq } from "@/lib/meta";

const page = getPage("/en/guide/molar-ratio");
export const metadata: Metadata = articleMetadata(page);

const toc: TocItem[] = [
  { id: "what", label: "1. What a molar ratio is" },
  { id: "units", label: "2. Converting between mass, moles and molecular weight" },
  { id: "procedure", label: "3. The procedure" },
  { id: "example-monomer", label: "4. Worked example 1: two monomers at 1:2" },
  { id: "example-particle", label: "5. Worked example 2: a 60-mer particle and a monomer" },
  { id: "basis", label: "6. Counting monomers vs. counting particles" },
  { id: "mistakes", label: "7. Where this usually goes wrong" },
  { id: "tool", label: "8. Free calculator" },
];

const faqs: Faq[] = [
  { q: "For a 1:1 ratio, can I just mix equal masses?",
    a: "No. If the two proteins have different molecular weights, equal masses contain different numbers of molecules. To get 1:1 by moles you have to scale the masses by the molecular weights." },
  { q: "What molecular weight do I enter for an oligomer?",
    a: "If you are counting whole particles as one molecule, multiply the subunit molecular weight by the number of subunits and enter that." },
  { q: "If I mix the calculated volumes, will the complex actually form?",
    a: "Not necessarily. The calculation only fixes the ratio of the amounts you put in. How much complex forms depends on binding affinity, incubation time, temperature, buffer composition and the stability of the proteins." },
  { q: "Does the ratio have to be 1:1 for a 1:1 complex?",
    a: "Not always. An excess of one partner is often used to drive the reaction, especially when affinity is modest or when the excess partner is easy to remove afterwards. What matters is that you know which ratio you are putting in." },
  { q: "Should I enter molecular weight in Da or kDa?",
    a: "Either works as long as the units match. 1 kDa = 1,000 Da, so a 50 kDa protein is 50,000 Da. If your concentrations are in mg/mL, converting to Da first tends to prevent factor-of-1000 mistakes." },
  { q: "How do I convert µg to nmol?",
    a: "nmol = µg ÷ molecular weight in kDa. If you have the mass in Da, it is µg ÷ Da × 1,000. For example, 10 µg of a 50 kDa protein is 10 ÷ 50 = 0.2 nmol." },
  { q: "A protocol says 1:2 — which one is the 1?",
    a: "That depends on the order in which the protocol names them, so check its text. The calculator on this site asks for protein A and protein B explicitly, so the pairing cannot be mixed up, and you choose which one the ratio is based on." },
];

const references: Reference[] = [
  { title: "dalton (IUPAC Compendium of Chemical Terminology, the Gold Book)", publisher: "IUPAC", url: "https://old.goldbook.iupac.org/html/D/D01514.html",
    note: "Definition of the dalton: a non-SI unit equal to the unified atomic mass unit." },
  { title: "ProtParam documentation", publisher: "Expasy / SIB Swiss Institute of Bioinformatics", url: "https://web.expasy.org/protparam/protparam-doc.html",
    note: "How molecular weight is computed from a sequence. Note that the tool has no way of knowing whether your protein forms a dimer or a larger assembly." },
];

export default function Page() {
  return (
    <ArticleLayout page={page} toc={toc} faqs={faqs} references={references}
      lead={<>
        <p>When you prepare a complex from two proteins, the recipe is usually written as a molar ratio: A:B = 1:1, or 1:2.</p>
        <p>That is a statement about numbers of molecules, not about mass. Two proteins with different molecular weights contain different numbers of molecules per microgram, so equal masses do not give you a 1:1 mixture.</p>
        <p>This guide works through how to get from molecular weights and concentrations to the mass and the pipetting volume for each protein, including the case where one partner is an oligomer or a multimeric particle.</p>
      </>}>

      <H2 id="what">1. What a molar ratio is</H2>
      <p>A molar ratio is a ratio of amounts of substance (moles), which is to say a ratio of numbers of molecules.</p>
      <p>A:B = 1:2 means that for every molecule of A there are two molecules of B.</p>
      <p>The point worth repeating is that <strong>a molar ratio is not a mass ratio</strong>. Mixing equal masses of two proteins gives you 1:1 only in the special case where their molecular weights happen to be equal.</p>

      <H2 id="units">2. Converting between mass, moles and molecular weight</H2>
      <p>Protein molecular weights are quoted in daltons (Da) or kilodaltons (kDa).</p>
      <ul>
        <li>1 kDa = 1,000 Da</li>
        <li>1 kDa = 1 µg/nmol</li>
      </ul>
      <p>That second identity is the one that makes the arithmetic easy:</p>
      <h3>Amount of substance (nmol)</h3>
      <Eq>amount [nmol] = mass [µg] ÷ molecular weight [kDa]</Eq>
      <h3>Mass needed (µg)</h3>
      <Eq>mass [µg] = amount [nmol] × molecular weight [kDa]</Eq>
      <p>And if you know the concentration of the stock in mg/mL:</p>
      <h3>Volume to pipette (µL)</h3>
      <Eq>volume [µL] = mass [µg] ÷ concentration [mg/mL]</Eq>
      <p>This works because 1 mg/mL = 1 µg/µL.</p>

      <H2 id="procedure">3. The procedure</H2>
      <p>Take A:B = 1:2 as the target.</p>
      <ol>
        <li>Decide how much of one protein you will use — say A. This is the amount you fix.</li>
        <li>Convert that mass to an amount of substance using A&apos;s molecular weight.</li>
        <li>Scale by the target ratio to get the amount of B.</li>
        <li>Multiply by B&apos;s molecular weight to get the mass of B.</li>
        <li>Divide each mass by its stock concentration to get the volume to pipette.</li>
      </ol>

      <H2 id="example-monomer">4. Worked example 1: two monomers at 1:2</H2>
      <DataTable caption="Conditions for example 1" head={["", "Protein A", "Protein B"]} rows={[
        ["Molecular weight", "38,000 Da", "80,000 Da"],
        ["Molecular weight (kDa)", "38 kDa", "80 kDa"],
        ["Stock concentration", "2.0 mg/mL", "4.0 mg/mL"],
        ["Mass used", "10 µg", "to be calculated"],
      ]} />
      <p>Target ratio A:B = 1:2.</p>
      <Steps steps={[
        { title: "Amount of A", body: <p>Divide the mass by the molecular weight in kDa.</p>, eq: "10 ÷ 38 = 0.263 nmol" },
        { title: "Amount of B", body: <p>At 1:2 you need twice as many moles of B as of A.</p>, eq: "0.263 × 2 = 0.526 nmol" },
        { title: "Mass of B", eq: "0.526 × 80 = 42.1 µg" },
        { title: "Volumes to pipette", eq: <><span className="eq-line">A: 10 ÷ 2.0 = 5.00 µL</span><span className="eq-line">B: 42.1 ÷ 4.0 = 10.5 µL</span></> },
      ]} />
      <DataTable caption="Result of example 1" head={["", "Protein A", "Protein B"]} rows={[
        ["Amount", "0.263 nmol", "0.526 nmol"],
        ["Mass", "10 µg", "42.1 µg"],
        ["Volume", "5.00 µL", "about 10.5 µL"],
      ]} />
      <p>So 5.00 µL of A and about 10.5 µL of B gives A:B = 1:2 by moles, in a combined volume of roughly 15.5 µL.</p>
      <p>Notice that B contributes four times the mass of A even though the ratio is only 1:2. That is the molecular weight difference showing up.</p>

      <H2 id="example-particle">5. Worked example 2: a 60-mer particle and a monomer</H2>
      <p>With oligomers and multimeric particles, the question that decides everything is <strong>what you are calling one molecule</strong>.</p>
      <p>Here particle A is built from 60 subunits; B is a monomer.</p>
      <DataTable caption="Conditions for example 2" head={["", "Particle A", "Monomer B"]} rows={[
        ["Subunit molecular weight", "25,000 Da", "50,000 Da"],
        ["Number of subunits", "60", "1"],
        ["Molecular weight of the whole particle", "1,500,000 Da", "50,000 Da"],
        ["Stock concentration", "1.5 mg/mL", "2.5 mg/mL"],
      ]} />
      <p>Use 15 µg of particle A, at a ratio of 1 particle to 30 molecules of B.</p>
      <Steps steps={[
        { title: "Molecular weight of the particle", eq: "25,000 × 60 = 1,500,000 Da", result: "That is 1,500 kDa." },
        { title: "Amount of particle A", eq: "15 ÷ 1,500 = 0.010 nmol", body: <p>Here one particle counts as one molecule.</p> },
        { title: "Amount of B", body: <p>At 1:30 relative to particles:</p>, eq: "0.010 × 30 = 0.300 nmol" },
        { title: "Mass of B", eq: "0.300 × 50 = 15 µg" },
        { title: "Volumes to pipette", eq: <><span className="eq-line">A: 15 ÷ 1.5 = 10.0 µL</span><span className="eq-line">B: 15 ÷ 2.5 = 6.00 µL</span></> },
      ]} />
      <p>So 10.0 µL of particle A and 6.00 µL of monomer B, which is 1:30 counting particles.</p>
      <p>Both proteins happen to contribute 15 µg here. The ratio by number of molecules is still 1:30, because the particle is thirty times heavier per molecule than B is.</p>

      <H2 id="basis">6. Counting monomers vs. counting particles</H2>
      <p>With an oligomer, &quot;1:1&quot; is ambiguous until you say what the 1 refers to.</p>
      <ul>
        <li><strong>1:1 per particle</strong>: one molecule of B for each whole particle of A.</li>
        <li><strong>1:1 per subunit</strong>: one molecule of B for each subunit of A.</li>
      </ul>
      <p>For a 60-mer those differ by a factor of 60: one B per particle is the same as one B per sixty subunits.</p>
      <p>Decide which basis you are using before you calculate anything, and enter a molecular weight that matches it.</p>
      <Callout kind="warn">
        <p>The particle count in your calculation is a count of what you put in. It is not a measurement of what is in the tube. If particles dissociate, aggregate, or vary in subunit number, the real distribution will differ from the arithmetic.</p>
      </Callout>

      <H2 id="mistakes">7. Where this usually goes wrong</H2>
      <h3>Mixing up Da and kDa</h3>
      <p>A 38.2 kDa protein is 38,200 Da. Entering 38.2 into a field expecting daltons puts the answer out by a factor of 1,000.</p>
      <h3>Taking a mass ratio for a molar ratio</h3>
      <p>If a protocol says &quot;1:1&quot;, check which it means. For complex formation it is normally moles.</p>
      <h3>Using the subunit weight for a whole particle</h3>
      <p>If one particle is your unit, the molecular weight has to be the whole particle, not one subunit.</p>
      <h3>Judging the ratio by the volumes</h3>
      <p>Equal volumes tell you nothing on their own. Two stocks at the same concentration but different molecular weights contain different numbers of molecules per microlitre.</p>

      <H2 id="tool">8. Free calculator</H2>
      <ToolCta locale="en">Enter the two molecular weights, the two concentrations and the molar ratio you want. The calculator returns the mass and the volume for each protein, and flags volumes small enough to be a pipetting problem.</ToolCta>
      <ExcelCta locale="en">If you need to compare several conditions at once, switch between monomer and particle basis, derive the concentration from an A280 reading, or keep track of pre-dilutions, the Excel version handles those in one sheet.</ExcelCta>
      <p className="hint">The numbers above are the theoretical amounts going in. Real preparations also lose material to adsorption and handling, and depend on the accuracy of your pipettes.</p>
    </ArticleLayout>
  );
}
