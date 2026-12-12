import type { Metadata } from "next";
import { ArticleLayout, Callout, DataTable, ExcelCta, H2, SourceBadge, ToolCta, type Reference, type TocItem } from "@/components/Article";
import { WavelengthScaleDiagram } from "@/components/Diagrams";
import { getPage } from "@/lib/pages";
import { articleMetadata, type Faq } from "@/lib/meta";

const page = getPage("/en/guide/wavelength-table");
export const metadata: Metadata = articleMetadata(page);

const U = {
  bca: "https://www.thermofisher.com/order/catalog/product/23227/faqs",
  bcaUg: "https://assets.thermofisher.com/TFS-Assets/LSG/manuals/MAN0011430_Pierce_BCA_Protein_Asy_UG.pdf",
  microBca: "https://documents.thermofisher.com/TFS-Assets%2FLSG%2Fmanuals%2FMAN0011237_Micro_BCA_Protein_Asy_UG.pdf",
  bradford: "https://www.thermofisher.com/jp/en/home/life-science/protein-biology/protein-assays-analysis/protein-assays/bradford-assays.html",
  bradfordUg: "https://assets.thermofisher.com/TFS-Assets/LSG/manuals/MAN0011203_CoomassiePlus_Bradford_Asy_UG.pdf",
  dc: "https://www.bio-rad.com/en-us/product/dc-protein-assay",
  rcdc: "https://www.bio-rad.com/webroot/web/pdf/lsr/literature/Bulletin_6838.pdf",
  lowry: "https://assets.thermofisher.com/TFS-Assets/CAD/Methods-&-Protocols/nanodrop-ultra-protein-lowry-protocol-s138.pdf",
  p660: "https://www.thermofisher.com/order/catalog/product/22662/faqs",
  a280: "https://assets.thermofisher.com/TFS-Assets/CAD/manuals/ts-nanodrop-a280-r2.pdf",
  handbook: "https://www.thermofisher.com/jp/en/home/references/molecular-probes-the-handbook/tables/a-comparison-of-reagents-for-detecting-and-quantitating-proteins-in-solution.html",
  qubitUg: "https://assets.thermofisher.com/TFS-Assets/LSG/manuals/Qubit_Protein_Assay_UG.pdf",
  substrates: "https://www.thermofisher.com/jp/en/home/life-science/antibodies/immunoassays/elisa-kits/elisa-enzyme-substrates.html",
  sb01: "https://www.thermofisher.com/order/catalog/product/SB01",
  n301: "https://www.thermofisher.com/order/catalog/product/N301",
  rnd: "https://resources.rndsystems.com/pdfs/brochures/rnd-systems-elisa-guide-br.pdf",
  spectra: "https://www.thermofisher.com/jp/en/home/references/molecular-probes-the-handbook/tables/spectral-characteristics-and-recommended-bandpass-filter-sets-for-molecular-probes-dyes.html",
  evos: "https://documents.thermofisher.com/TFS-Assets/BID/Reference-Materials/evos-light-cube-selection-guide.pdf",
  addgene: "https://www.addgene.org/fluorescent-proteins/plasmid-backbones/",
  fpbasePaper: "https://www.nature.com/articles/s41592-019-0352-8",
  funakoshi: "https://www.funakoshi.co.jp/",
};

const toc: TocItem[] = [
  { id: "why", label: "1. Why every method uses a different wavelength" },
  { id: "abs", label: "2. Absorbance-based protein assays" },
  { id: "fluor", label: "3. Fluorescence-based protein assays" },
  { id: "elisa", label: "4. ELISA substrates" },
  { id: "dyes", label: "5. Excitation and emission for common dyes" },
  { id: "fp", label: "6. Fluorescent proteins (GFP and relatives)" },
  { id: "vendor", label: "7. Where vendors, sources and distributors disagree" },
  { id: "practice", label: "8. What to check before you measure" },
  { id: "tool", label: "9. From concentration to volume" },
];

const faqs: Faq[] = [
  { q: "My plate reader has no 562 nm filter. Can I still run a BCA assay?",
    a: "Thermo Fisher Scientific states that any wavelength between 540 and 590 nm can be used when a 562 nm filter is not available. For the Micro BCA assay the same documentation notes that using another wavelength in that range lowers the slope of the standard curve and the sensitivity of the assay." },
  { q: "Why do ELISA protocols ask for a second reading as well as 450 nm?",
    a: "The R&D Systems guide asks you to read at 450 nm and also take a correction reading at 540 or 570 nm, then subtract it. The stated purpose is to correct for optical imperfections in the plate; readings taken at 450 nm with no correction may be higher and less accurate." },
  { q: "Is TMB always read at 450 nm?",
    a: "450 nm applies once an acid stop solution has turned the product yellow. Without a stop solution the blue product is read elsewhere, and the figure depends on the product: 650 nm, two wavelengths at 492 and 650 nm, or an absorbance maximum of 605 nm. Follow the instructions for the product you are using." },
  { q: "Why does the same dye have different excitation maxima in different documents?",
    a: "Fluorescence spectra shift with the solvent, buffer, pH, the molecule the dye is attached to and the instrument, and documents differ in which conditions they report. FITC, for example, is listed as 494/518 nm in the Molecular Probes table and 492/520 nm in the EVOS light cube selection guide." },
  { q: "Which wavelengths should I use for GFP?",
    a: "\"GFP\" on its own does not fix a wavelength, because the variants differ. The Addgene Fluorescent Protein Guide lists EGFP at 488/507 nm, superfolder GFP at 485/507 nm and mNeonGreen at 506/517 nm. Check which variant your plasmid actually encodes before setting the instrument." },
  { q: "Can I take wavelengths straight from a distributor's catalogue page?",
    a: "Distributors resell other companies' products: Funakoshi, for example, describes itself as a specialised trading company and tags each product with the manufacturer it handles. A local-language page is convenient, but the specification comes from the original manufacturer, and you cannot tell from the page whether it reflects the current revision. Confirm against the instructions supplied with the product or the manufacturer's own documentation." },
  { q: "Does A280 remove the need for a standard curve?",
    a: "It does, because the concentration follows from the extinction coefficient. But A280 applies to purified protein: anything in the sample that absorbs at 280 nm adds to the reading, so for crude samples a colorimetric or fluorescence assay is often the better choice." },
];

const references: Reference[] = [
  { title: "Pierce BCA Protein Assay Kit FAQs", publisher: "Thermo Fisher Scientific", url: U.bca,
    note: "States that the BCA-Cu⁺ complex has its maximum at 562 nm and that 540-590 nm can be used when no 562 nm filter is available." },
  { title: "Pierce BCA Protein Assay Kit User Guide (MAN0011430)", publisher: "Thermo Fisher Scientific", url: U.bcaUg,
    note: "Microplate procedure: incubate at 37°C for 30 minutes, then read at or near 562 nm." },
  { title: "Micro BCA Protein Assay Kit User Guide (MAN0011237)", publisher: "Thermo Fisher Scientific", url: U.microBca,
    note: "Read at 562 nm; 540-590 nm can be used but the slope of the standard curve and the sensitivity drop. Test tube format 60°C for 1 hour, microplate 37°C for 2 hours." },
  { title: "Bradford assays", publisher: "Thermo Fisher Scientific", url: U.bradford,
    note: "595 nm is the optimal wavelength; 575-615 nm can be used, with roughly 10% less absorbance at either extreme. Also compares the Pierce Detergent Compatible Bradford Assay (595 nm) with the Bio-Rad DC Protein Assay (750 nm)." },
  { title: "Pierce Bradford Plus Protein Assay Kit User Guide (MAN0011203)", publisher: "Thermo Fisher Scientific", url: U.bradfordUg,
    note: "Describes the shift in absorption maximum from 465 nm to 595 nm when Coomassie dye binds protein in acid, and reading at 595 nm." },
  { title: "DC Protein Assay", publisher: "Bio-Rad", url: U.dc,
    note: "A shortened Lowry-type assay, measured at 650-750 nm." },
  { title: "RC DC Protein Assay (Bulletin 6838)", publisher: "Bio-Rad", url: U.rcdc,
    note: "Reducing-agent and detergent compatible Lowry-type assay, read at 750 nm, with colour stable for about an hour." },
  { title: "NanoDrop Ultra: Lowry Protein Assay Protocol", publisher: "Thermo Fisher Scientific", url: U.lowry,
    note: "The Pierce Modified Lowry product has its maximum at 750 nm and can be measured from 650 to 750 nm." },
  { title: "Pierce 660nm Protein Assay Kit FAQs", publisher: "Thermo Fisher Scientific", url: U.p660,
    note: "645-670 nm can be used without a 660 nm filter, but the 25-2,000 µg/mL linear range only applies when reading at 660 nm." },
  { title: "NanoDrop Spectrophotometers: Protein A280", publisher: "Thermo Fisher Scientific", url: U.a280,
    note: "The A280 method applies to purified proteins containing Trp or Tyr residues or Cys-Cys bonds, and any molecule absorbing at 280 nm contributes to the reading." },
  { title: "A comparison of reagents for detecting and quantitating proteins in solution (Table 9.1)", publisher: "Thermo Fisher Scientific / Molecular Probes Handbook", url: U.handbook,
    note: "Lists 470/570 nm for the Quant-iT and Qubit protein assays and NanoOrange, 450/550 nm for CBQCA, 280 nm plus 450/618 nm for EZQ, and 280 nm for UV absorption." },
  { title: "Qubit Protein Assay Kits User Guide (MAN0002349)", publisher: "Thermo Fisher Scientific", url: U.qubitUg,
    note: "The protein-to-protein variation figure states that fluorescence was measured at 485/590 nm." },
  { title: "ELISA enzyme substrates", publisher: "Thermo Fisher Scientific", url: U.substrates,
    note: "Wavelength table for colorimetric substrates. The first figure is for stopped reactions and the figure in brackets for non-stopped: TMB 450 (650), ABTS 410 (650), OPD 490 (450), pNPP 405 nm." },
  { title: "ELISA TMB Stabilized Chromogen (SB01)", publisher: "Invitrogen / Thermo Fisher Scientific", url: U.sb01,
    note: "Without a stop solution the product is read at two wavelengths, 492 and 650 nm; after acid stop the yellow product is read at 450 nm." },
  { title: "TMB Substrate Solution (N301)", publisher: "Thermo Fisher Scientific", url: U.n301,
    note: "Gives 605 nm as the maximum of the blue product formed by HRP and 450 nm for the yellow product after acidification." },
  { title: "ELISA Guide", publisher: "R&D Systems (Bio-Techne)", url: U.rnd,
    note: "Read at 450 nm and set wavelength correction to 540 or 570 nm, or subtract that reading. The purpose is to correct for optical imperfections in the plate." },
  { title: "Spectral characteristics and recommended bandpass filter sets for Molecular Probes dyes", publisher: "Thermo Fisher Scientific / Molecular Probes Handbook", url: U.spectra,
    note: "Excitation and emission maxima by dye: FITC 494/518 nm, Alexa Fluor 488 495/519 nm, Alexa Fluor 647 650/668 nm, DAPI 358/461 nm and others." },
  { title: "EVOS Light Cube Selection Guide", publisher: "Thermo Fisher Scientific", url: U.evos,
    note: "Gives FITC 492/520 nm, Alexa Fluor 488 496/518 nm, GFP (EGFP) 488/507 nm, Cy5 648/666 nm and DAPI 345/455 nm — a few nm away from the table above for the same dyes." },
  { title: "Fluorescent Protein Guide: Empty Backbones", publisher: "Addgene", url: U.addgene,
    note: "Excitation and emission by fluorescent protein: EGFP 488/507 nm, superfolder GFP 485/507 nm, mNeonGreen 506/517 nm, mVenus 515/528 nm, mCherry 587/610 nm and others." },
  { title: "FPbase: a community-editable fluorescent protein database", publisher: "Nature Methods (Lambert, 2019)", url: U.fpbasePaper,
    note: "The paper describing FPbase, an open database of fluorescent protein spectra; the data is browsable and downloadable at fpbase.org." },
  { title: "Funakoshi Co., Ltd.", publisher: "Funakoshi Co., Ltd.", url: U.funakoshi,
    note: "A Japanese specialised trading company supplying life-science reagents and instruments. Products carry the abbreviation of the manufacturer handled, and the site publishes a list of the manufacturers it carries." },
];

export default function Page() {
  return (
    <ArticleLayout page={page} toc={toc} faqs={faqs} references={references} badge={<SourceBadge kind="standard" locale="en" />}
      lead={<>
        <p>Even within protein quantitation, every method reads at a different wavelength: 280 nm for A280, 562 nm for BCA, 595 nm for Bradford.</p>
        <p>ELISA changes wavelength depending on whether you have added stop solution, and fluorescence needs two wavelengths rather than one.</p>
        <p>On top of that, two kits with similar names can specify different wavelengths.</p>
        <p>This page collects the wavelengths you are likely to need, and points out where products and documents disagree, with a source for each number.</p>
        <p>Every figure here comes from a manufacturer&apos;s published documentation. For an actual measurement, follow the instructions for the product you are using.</p>
      </>}>

      <H2 id="why">1. Why every method uses a different wavelength</H2>
      <p>An absorbance reading is not a measurement of protein. It is a measurement of whatever is absorbing the light.</p>
      <p>A280 looks directly at the tryptophan and tyrosine residues in the protein itself.</p>
      <p>BCA and Bradford instead look at a <strong>new coloured product</strong> formed when a reagent reacts with the protein. A different coloured product means a different absorption maximum.</p>
      <p>In the Bradford assay, Coomassie dye binding protein under acidic conditions shifts the absorption maximum from 465 nm to 595 nm. 595 nm is used because that is where the change in colour is largest.</p>
      <p>Fluorescence needs two numbers: an <strong>excitation</strong> wavelength to put light into the dye, and an <strong>emission</strong> wavelength to collect the light that comes back. Emission is always at a longer wavelength than excitation.</p>

      <WavelengthScaleDiagram locale="en" />

      <H2 id="abs">2. Absorbance-based protein assays</H2>
      <p><SourceBadge kind="standard" locale="en" /></p>
      <DataTable
        caption="Measurement wavelengths for absorbance-based protein assays"
        head={["Method", "Wavelength", "Alternatives", "Notes"]}
        rows={[
          ["A280 (direct absorbance)", "280 nm", "—", "For purified protein with Trp/Tyr residues or Cys-Cys bonds. No standard curve needed"],
          ["BCA", "562 nm", "540-590 nm", "Microplate format: 37°C for 30 minutes"],
          ["Micro BCA", "562 nm", "540-590 nm (reduced sensitivity)", "Test tube 60°C for 1 hour; microplate 37°C for 2 hours"],
          ["Bradford (Coomassie)", "595 nm", "575-615 nm", "About 10% less absorbance at 575 and 615 nm"],
          ["Pierce Modified Lowry", "750 nm", "650-750 nm", "Folin reagent and copper"],
          ["Bio-Rad DC (Lowry-type)", "650-750 nm", "—", "The product page gives the range itself"],
          ["Bio-Rad RC DC (Lowry-type)", "750 nm", "—", "Colour stable for about an hour"],
          ["Pierce 660 nm", "660 nm", "645-670 nm", "The 25-2,000 µg/mL linear range only applies at 660 nm"],
        ]}
      />
      <Callout kind="note" title="What the alternatives column means">
        <p>These are for filter-based readers that cannot select the specified wavelength directly.</p>
        <p>An alternative wavelength usually costs you sensitivity or linear range. For the Pierce 660 nm assay the quoted linear range applies only at the specified wavelength.</p>
      </Callout>

      <H2 id="fluor">3. Fluorescence-based protein assays</H2>
      <p><SourceBadge kind="standard" locale="en" /></p>
      <p>Fluorescence assays are more sensitive than absorbance and need less sample. Both an excitation and an emission wavelength are specified.</p>
      <DataTable
        caption="Excitation and emission for fluorescence-based protein assays"
        head={["Method", "Excitation / emission", "Notes"]}
        rows={[
          ["Qubit / Quant-iT protein assay", "470 / 570 nm", "Value from the Molecular Probes handbook table"],
          ["(same assay, as measured in the user guide)", "485 / 590 nm", "The user guide figure was measured at 485/590 nm"],
          ["NanoOrange", "470 / 570 nm", "The Quant-iT reagent is a reformulation of the NanoOrange reagent"],
          ["CBQCA", "450 / 550 nm", "Reacts with primary amines on the protein"],
          ["EZQ", "280 nm and 450 / 618 nm", "Uses both absorbance and fluorescence"],
        ]}
      />
      <Callout kind="note" title="470/570 and 485/590 do not contradict each other">
        <p>470/570 nm are the <strong>maxima</strong> of the dye; 485/590 nm are the <strong>filter settings</strong> the user guide actually used.</p>
        <p>Plate reader filters come in fixed steps, so measuring near the maximum rather than at it is routine. On a dedicated Qubit fluorometer you do not set a wavelength at all.</p>
      </Callout>

      <H2 id="elisa">4. ELISA substrates</H2>
      <p><SourceBadge kind="standard" locale="en" /></p>
      <p>In an ELISA the colour, and the wavelength, depend on whether stop solution has been added.</p>
      <DataTable
        caption="Measurement wavelengths for colorimetric ELISA substrates"
        head={["Substrate", "Enzyme", "Stopped", "Not stopped"]}
        rows={[
          ["TMB (1-Step Ultra TMB-ELISA)", "HRP", "450 nm (yellow)", "650 nm (blue)"],
          ["TMB (ELISA TMB Stabilized Chromogen, SB01/SB02)", "HRP", "450 nm", "492 nm and 650 nm, two wavelengths"],
          ["TMB (TMB Substrate Solution, N301)", "HRP", "450 nm", "Blue product has its maximum at 605 nm"],
          ["ABTS (1-Step ABTS)", "HRP", "410 nm (green)", "650 nm"],
          ["OPD", "HRP", "490 nm", "450 nm (see the warning below)"],
          ["pNPP", "AP (alkaline phosphatase)", "405 nm (yellow)", "No stopped/non-stopped split given"],
        ]}
      />
      <Callout kind="warn" title="Sources disagree about OPD">
        <p>The Thermo Fisher Scientific substrate table gives &quot;490 nm (450 nm)&quot; — outside the brackets for stopped reactions, inside for non-stopped.</p>
        <p>The same company&apos;s product description gives 492 nm as the absorbance maximum of the reaction product.</p>
        <p>If you are running OPD, take the wavelength from the instructions for your product rather than from a general reference table like this one.</p>
      </Callout>
      <h3>Correction wavelengths</h3>
      <p>Many ELISA protocols ask for a second reading at a different wavelength, which is then subtracted.</p>
      <p>The R&amp;D Systems guide asks you to read at 450 nm and set wavelength correction to 540 or 570 nm, or to subtract that reading manually if the reader cannot do it. The purpose is to correct for optical imperfections in the plate; a reading at 450 nm with no correction may be higher and less accurate.</p>
      <p>The 650 nm that appears in the Thermo Fisher Scientific table for non-stopped reactions is a different thing: it is where you read the blue product itself, not a correction. Which one applies depends on the kit, so do not carry the number across from one to another.</p>

      <H2 id="dyes">5. Excitation and emission for common dyes</H2>
      <p><SourceBadge kind="standard" locale="en" /></p>
      <p>Published values for a dye differ by a few nm between documents. The table below puts two documents from the same manufacturer side by side.</p>
      <DataTable
        caption="Excitation/emission for common dyes, by source"
        head={["Dye", "Molecular Probes table", "EVOS light cube guide"]}
        rows={[
          ["FITC (fluorescein)", "494 / 518 nm", "492 / 520 nm"],
          ["Alexa Fluor 488", "495 / 519 nm", "496 / 518 nm"],
          ["GFP (EGFP)", "Not listed", "488 / 507 nm"],
          ["TRITC (tetramethylrhodamine)", "555 / 580 nm", "555 / 580 nm"],
          ["Alexa Fluor 555", "555 / 565 nm", "Not listed"],
          ["Texas Red", "595 / 615 nm", "592 / 615 nm"],
          ["Cy5", "Not listed", "648 / 666 nm"],
          ["Alexa Fluor 647", "650 / 668 nm", "Not listed"],
          ["DAPI", "358 / 461 nm", "345 / 455 nm"],
          ["Hoechst 33342", "352 / 461 nm", "Not listed"],
        ]}
      />
      <Callout kind="note" title="Neither column is the wrong one">
        <p>Fluorescence spectra move with the solvent, the buffer, pH, whatever the dye is attached to, and the measurement conditions — and documents differ in which conditions they report.</p>
        <p>The Molecular Probes table notes that the DAPI and Hoechst 33342 figures are for the dye bound to nucleic acid.</p>
        <p>When choosing a filter set or a light cube, do not work from a single number: check the combination your instrument&apos;s manufacturer recommends.</p>
      </Callout>

      <H2 id="fp">6. Fluorescent proteins (GFP and relatives)</H2>
      <p><SourceBadge kind="standard" locale="en" /></p>
      <p>A fluorescent protein is read the same way as a dye — one excitation wavelength, one emission wavelength. GFP (EGFP) at 488/507 nm already appears in the dye table above.</p>
      <p>What differs is everything around the measurement.</p>
      <DataTable
        caption="Excitation/emission for common fluorescent proteins (Addgene Fluorescent Protein Guide)"
        head={["Fluorescent protein", "Excitation / emission", "Colour"]}
        rows={[
          ["mTagBFP2", "399 / 456 nm", "Blue"],
          ["mTurquoise2", "434 / 474 nm", "Cyan"],
          ["sfGFP (superfolder GFP)", "485 / 507 nm", "Green"],
          ["EGFP", "488 / 507 nm", "Green"],
          ["mNeonGreen", "506 / 517 nm", "Green"],
          ["EYFP", "513 / 527 nm", "Yellow"],
          ["mVenus", "515 / 528 nm", "Yellow"],
          ["mCitrine", "516 / 529 nm", "Yellow"],
          ["tdTomato", "554 / 581 nm", "Orange-red"],
          ["mScarlet", "569 / 594 nm", "Red"],
          ["mCherry", "587 / 610 nm", "Red"],
          ["mKate2", "588 / 635 nm", "Far red"],
        ]}
      />
      <Callout kind="warn" title="&quot;GFP&quot; is not a wavelength">
        <p>EGFP is 488/507 nm, superfolder GFP 485/507 nm and mNeonGreen 506/517 nm. They are all &quot;GFP&quot; in conversation and none of them share a setting.</p>
        <p>Find out which variant your plasmid or cell line actually carries before you choose a wavelength.</p>
      </Callout>
      <h3>How they differ from dyes</h3>
      <ul>
        <li><strong>They respond to pH.</strong> Each fluorescent protein has its own pKa, and fluorescence can drop in acidic organelles or acidic buffers. This matters more than it does for most dyes.</li>
        <li><strong>They do not fluoresce until the chromophore matures.</strong> The chromophore forms autocatalytically after translation, and how long that takes depends on the variant. Measure too soon after expression and the signal has not fully developed.</li>
        <li><strong>Autofluorescence competes with the signal.</strong> Cells and media fluoresce on their own. On a plate reader, always include wells of cells that do not express the protein and subtract them.</li>
        <li><strong>A280 cannot see them.</strong> Absorbance at 280 nm reports total protein, so it says nothing about expression level. The measurement has to be fluorescence.</li>
      </ul>
      <h3>Instrument settings</h3>
      <p>A monochromator-based plate reader takes the numbers in the table directly.</p>
      <p>A filter-based reader usually gets a GFP or FITC filter set. As the dye table shows, FITC is 492/520 or 494/518 nm depending on the source, and the EVOS GFP cube sits at 488/507 nm — all close to EGFP.</p>
      <p>When you switch variant — EGFP to mNeonGreen, say — check the filter again. A 20 nm shift on the excitation side changes the signal you get from the same amount of protein.</p>
      <Callout kind="note" title="Where to look a variant up">
        <p>There are far more variants than any catalogue lists.</p>
        <p>For anything unusual, FPbase (an open database of fluorescent protein spectra) or the original paper cited by the plasmid repository, such as Addgene, is the reliable route.</p>
      </Callout>

      <H2 id="vendor">7. Where vendors, sources and distributors disagree</H2>
      <p>Three concrete examples of what &quot;it depends on the product&quot; looks like in practice.</p>
      <h3>1. Similar names, different chemistry</h3>
      <p>A Thermo Fisher Scientific comparison table lists the Pierce Detergent Compatible Bradford Assay Kit at 595 nm and the Bio-Rad DC Protein Assay Kit at 750 nm.</p>
      <p>Both are detergent-compatible protein assays, but the first is Coomassie-based (Bradford) and the second is Lowry-type. The abbreviations look alike; the assays are not the same.</p>
      <h3>2. The same TMB, read differently before stopping</h3>
      <p>450 nm after stopping is consistent across vendors. Without stop solution the documentation diverges.</p>
      <p>The Thermo Fisher Scientific substrate table gives 650 nm; Invitrogen ELISA TMB Stabilized Chromogen gives two wavelengths, 492 and 650 nm; and the TMB Substrate Solution (N301) description gives 605 nm as the maximum of the blue product.</p>
      <h3>3. Different correction wavelengths</h3>
      <p>R&amp;D Systems specifies 540 or 570 nm as the correction for a 450 nm reading. The 650 nm in the Thermo Fisher Scientific table is not a correction at all — it is where the blue product is read.</p>
      <p>Both amount to &quot;read a second wavelength&quot;, but they mean different things, so the numbers are not interchangeable between kits.</p>
      <h3>4. With a distributor&apos;s page, find the original manufacturer</h3>
      <p>In Japan, reagents are often bought through a distributor such as Funakoshi.</p>
      <p>Funakoshi describes itself as a specialised trading company, tags each product with the abbreviation of the manufacturer it handles, and publishes a list of those manufacturers.</p>
      <p>So a wavelength on a distributor&apos;s page is not the distributor&apos;s number — it comes from the original manufacturer. Having it in your own language is a real convenience, but the page does not tell you whether it tracks the current revision of the documentation.</p>
      <p>Where the wavelength changes your result, go back to the instructions supplied with the product, or to the manufacturer&apos;s own current documentation. As the <a href="/en/tips/ligation-high-transformation">Ligation high article</a> notes, the same product name can carry different recommended conditions across versions.</p>
      <h3>5. Fluorescent proteins disagree too</h3>
      <p>The Addgene guide gives mKate2 an emission maximum of 635 nm. Tables compiled from the primary literature use 630 or 633 nm for the same protein.</p>
      <p>A few nm rarely changes which filter you pick. It does matter when you are separating several fluorophores or estimating spectral overlap.</p>

      <H2 id="practice">8. What to check before you measure</H2>
      <ul>
        <li>Whether your reader has the filter you need. If not, check the range the kit allows (540-590 nm for BCA, 575-615 nm for Bradford).</li>
        <li>That an alternative wavelength may cost sensitivity or linear range. For the Pierce 660 nm assay the quoted linear range applies only at the specified wavelength.</li>
        <li>Whether the kit asks for a correction reading, and at which wavelength.</li>
        <li>That adding stop solution changes the colour, the wavelength and the time you have to read the plate. Read within the stated window.</li>
        <li>That A280 is for purified protein: anything absorbing at 280 nm adds to the reading, so consider a colorimetric or fluorescence assay for crude samples.</li>
        <li>That colorimetric and fluorescence assays need a fresh standard curve each time, ideally built from the protein you are actually measuring.</li>
        <li>Which fluorescent protein variant you have, and — when measuring in cells — that you have non-expressing wells as an autofluorescence blank.</li>
        <li>That anything taken from a distributor&apos;s page is confirmed against the original manufacturer&apos;s documentation.</li>
      </ul>

      <H2 id="tool">9. From concentration to volume</H2>
      <p>Once the wavelength has given you a concentration, the next question is how many microlitres to pipette.</p>
      <ToolCta locale="en">Enter molecular weights, concentrations and the molar ratio you want, and the tool gives you the mass and the volume to add. Working a concentration out from A280 is covered in <a href="/en/guide/a280-concentration">calculating protein concentration from A280</a>.</ToolCta>
      <ExcelCta locale="en">If you need to compare several conditions at once, the Excel version handles up to 12 side by side.</ExcelCta>
    </ArticleLayout>
  );
}
