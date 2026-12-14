import type { Metadata } from "next";
import { ArticleLayout, Callout, DataTable, H2, SourceBadge, Steps, type Reference, type TocItem } from "@/components/Article";
import { getPage } from "@/lib/pages";
import { articleMetadata, type Faq } from "@/lib/meta";

const page = getPage("/en/tips/ligation-high-transformation");
export const metadata: Metadata = articleMetadata(page);

const LGK101 = "https://www.cosmobiousa.com/content/document/toyobo/tyb-lgk-101_ligation-high_datasheet.pdf";

const toc: TocItem[] = [
  { id: "when", label: "When you are unsure the transformation will give colonies" },
  { id: "maker", label: "What the manual specifies" },
  { id: "lab", label: "The conditions that gave colonies" },
  { id: "concentration", label: "Do you need to concentrate the outgrowth?" },
  { id: "cautions", label: "Cautions: conditions differ by product version" },
  { id: "summary", label: "Summary: setting the conditions" },
];

const faqs: Faq[] = [
  { q: "Can the ligation mix go straight into competent cells?",
    a: "The Ligation high (LGK-101) manual says the reaction solution can be used for transformation as it is. It also notes that adding a large volume lowers transformation efficiency, and suggests concentrating the DNA by ethanol precipitation if you need to add a lot." },
  { q: "Do I have to spin down the outgrowth before plating?",
    a: "Not necessarily. In our hands, plating without concentrating gave colonies. Whether it will for you depends on the competence of the cells, how much DNA went in, the outgrowth conditions and how much you plate. Treat concentration as something to try when colony numbers are low." },
  { q: "What vector-to-insert ratio should I use?",
    a: "Start from the worked examples in the manual for your product version. The cohesive-end example in the Ligation high (LGK-101) manual reports good results at an insert-to-vector molar ratio of 1.0 or above. The best ratio in practice depends on fragment lengths and end types, so it is worth testing a couple." },
  { q: "Does this work for electroporation?",
    a: "Not directly. Salt in the ligation mix interferes with electroporation. Follow the desalting or purification steps the manufacturer specifies." },
  { q: "I got no colonies at all. Where do I start?",
    a: "Run the controls before changing the ligation: vector alone with no insert tells you about background from uncut or self-ligated vector, and a known plasmid tells you whether the cells are competent. That narrows the problem down before you start varying ratios." },
];

const references: Reference[] = [
  { title: "Ligation high (LGK-101) Instruction Manual", publisher: "TOYOBO (hosted by Cosmo Bio)", url: LGK101,
    note: "Mixing ratio, the 16°C / 30 min reaction, worked examples, and the note on using the reaction mixture directly for transformation." },
  { title: "Ligation high Ver.2 (LGK-201) Instruction Manual", publisher: "TOYOBO (hosted by Cosmo Bio)",
    url: "https://www.cosmobiousa.com/content/document/toyobo/tyb-lgk-201_ligation-high-ver.2_datasheet.pdf",
    note: "The successor product. Recommended conditions differ from Ver.1." },
  { title: "DH5α Competent Cells User Guide (MAN0018520)", publisher: "Thermo Fisher Scientific",
    url: "https://assets.thermofisher.com/TFS-Assets/LSG/manuals/MAN0018520_DH5alpha_competent_cells_UG.pdf",
    note: "Standard chemical transformation procedure. S.O.C. medium is recommended for recovery after heat shock." },
];

export default function Page() {
  return (
    <ArticleLayout page={page} toc={toc} faqs={faqs} references={references} badge={<SourceBadge kind="lab" locale="en" />}
      lead={<>
        <p>Ligation, heat shock, outgrowth, plate — and then a day of waiting to find out whether any of it worked.</p>
        <p>This article sets out what the Ligation high manual actually specifies, alongside one set of conditions that gave colonies in our lab, including the step we were able to skip.</p>
      </>}>

      <H2 id="when">When you are unsure the transformation will give colonies</H2>
      <ul>
        <li>You are using Ligation high and are unsure what to do after the ligation step.</li>
        <li>You are deciding whether to spin down the outgrowth before plating.</li>
        <li>You want to see a concrete set of conditions that produced colonies.</li>
      </ul>

      <H2 id="maker">What the manual specifies</H2>
      <p><SourceBadge kind="standard" locale="en" /></p>
      <p>The Ligation high (LGK-101) manual says to add half a volume to an equal volume of Ligation high to the DNA solution, and to react at 16°C for 30 minutes.</p>
      <p>In the cohesive-end worked example, 50 ng (25 fmol) of dephosphorylated vector is used, and an insert-to-vector molar ratio of 1.0 or above is reported to give good results.</p>
      <p>The manual also states that the reaction solution can be used for transformation as it is. It adds a caveat: adding a large volume to competent cells lowers transformation efficiency, so if you need to add a lot, concentrate the DNA by ethanol precipitation first.</p>
      <Callout kind="warn">
        <p>There is a successor product, Ligation high Ver.2 (LGK-201), with different recommended conditions. Check the manual for the version you actually have.</p>
      </Callout>

      <H2 id="lab">The conditions that gave colonies</H2>
      <p><SourceBadge kind="lab" locale="en" /></p>
      <DataTable caption="One set of conditions that produced colonies" head={["", "Condition"]} rows={[
        ["Ligation reagent", "TOYOBO Ligation high (Ver.1 / LGK-101)"],
        ["Vector DNA", "50 ng"],
        ["Vector : insert molar ratio", "1 : 3"],
        ["Combined vector + insert volume", "about 15 µL"],
        ["Competent cells", "DH5α, chemical transformation"],
        ["Heat shock", "42°C for 1 min, then 2 min on ice"],
        ["Outgrowth", "400 µL SOC added to 100 µL of cells (about 500 µL total), 37°C for 1 h"],
        ["Volume plated", "50 µL (about a tenth of the outgrowth)"],
        ["Concentration step", "none"],
        ["Plate incubation", "37°C overnight"],
      ]} />
      <p className="hint">This is a record of what we did, not a claim that it matches the manufacturer&apos;s standard conditions.</p>

      <H2 id="concentration">Do you need to concentrate the outgrowth?</H2>
      <p>After the hour at 37°C we plated the outgrowth directly, with no spin, and got colonies.</p>
      <p>What was plated was 50 µL out of roughly 500 µL — about a tenth of the culture. The other nine tenths stayed in the tube.</p>
      <p>The usual advice when colony numbers are low is to pellet the outgrowth, resuspend in a small volume and plate that. It concentrates the transformants onto one plate, at the cost of a spin and a resuspension.</p>
      <p>If a tenth of the culture already gives you enough colonies, that step buys you nothing.</p>
      <Steps steps={[
        { title: "Plate without concentrating and count what you get.",
          body: <p>Plate part of the outgrowth — a tenth, in our case — and look at the plate the next morning.</p> },
        { title: "If colonies are sparse, plate more.",
          body: <p>You still have most of the culture in the tube, so you can plate a second, larger volume from the same transformation.</p> },
        { title: "Only then consider concentrating.",
          body: <p>Pellet the outgrowth, resuspend in a small volume, and plate the lot.</p> },
      ]} />

      <H2 id="cautions">Cautions: conditions differ by product version</H2>
      <Callout kind="warn">
        <ul>
          <li>Whether plating without concentrating gives enough colonies depends on the competence of the cells, the amount of DNA, the outgrowth conditions and how much you plate.</li>
          <li>If colonies are sparse, increase the volume plated or concentrate the culture.</li>
          <li>Set the antibiotic and growth conditions to match your vector and host.</li>
          <li>For electroporation, salt in the ligation mix interferes; follow the specified desalting or purification steps.</li>
          <li>Recommended conditions differ between Ligation high versions. Use the manual for your product.</li>
          <li>Heat shock and outgrowth conditions are specified per competent-cell product. The supplier&apos;s procedure takes precedence over the numbers above.</li>
        </ul>
      </Callout>

      <H2 id="summary">Summary: setting the conditions</H2>
      <p>With Ligation high, the ligation itself is usually not where things go wrong. What happens after it — how much you add to the cells, how you recover them, how much you plate — matters just as much.</p>
      <p>In our hands, 50 ng of vector at 1:3, into DH5α, with an hour of outgrowth and a tenth of it plated, was enough without any concentration step.</p>
      <p>That is one data point, not a guarantee. Start by counting colonies from an unconcentrated plate, and add steps only when the count tells you to.</p>
      <p className="hint">Manufacturer information and our own experience are labelled separately above.</p>
    </ArticleLayout>
  );
}
