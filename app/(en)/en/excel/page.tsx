import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, DataTable } from "@/components/Article";
import { EXCEL_PAGE_EN } from "@/lib/pages";
import { pageMetadata } from "@/lib/meta";
import { excelUrlFor } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: EXCEL_PAGE_EN.title, description: EXCEL_PAGE_EN.description, path: EXCEL_PAGE_EN.path,
  locale: "en", alt: "/excel",
});

const yes = "Yes";
const no = "—";

export default function Page() {
  return (
    <main className="article-wrap">
      <Breadcrumbs locale="en" crumbs={[{ name: "Home", path: "/en" }, { name: EXCEL_PAGE_EN.shortTitle, path: EXCEL_PAGE_EN.path }]} />
      <div className="article">
        <h1>{EXCEL_PAGE_EN.title}</h1>
        <div className="article-lead">
          <p>The <Link href="/en">free calculator on this site</Link> handles one condition at a time: two proteins, one molar ratio, the mass and volume to pipette.</p>
          <p>Protein Complex Prep Calculator is a spreadsheet for the cases the web version deliberately leaves out — screening up to 12 conditions in one table, one row each, and carrying a concentration measurement through to a pipetting volume in one place.</p>
        </div>

        <h2>What the Excel version adds</h2>
        <DataTable caption="Free web version compared with the Excel version" head={["", "Free web version", "Excel version"]} rows={[
          ["Mass and volume from molecular weight, concentration and molar ratio", yes, yes],
          ["Conditions per sheet", "One", "Up to 12, one row each"],
          ["Switch between monomer, oligomer and particle basis", no, yes],
          ["Concentration from A280, extinction coefficient, path length and dilution", no, yes],
          ["Pre-dilution bookkeeping (stock volume, diluent, volume into the final mix)", no, yes],
          ["Warning when a pipetting volume gets very small", yes, yes],
          ["Where it runs", "Any browser, no sign-up", "Microsoft Excel"],
        ]} />
        <p className="hint">The free version does handle oligomers and particles: enter the molecular weight of the whole particle (see <Link href="/en/guide/molar-ratio">the molar ratio guide</Link>).</p>

        <h2>Who it is for</h2>
        <ul>
          <li>You are comparing molar ratios or input amounts — up to 12 conditions — before committing material.</li>
          <li>You mix multimeric particles with monomers and need to switch between counting particles and counting subunits.</li>
          <li>You measure A280 and want the concentration to feed straight into the ratio calculation.</li>
          <li>You pre-dilute stocks and want the stock volume, the diluent volume and the final addition tracked together.</li>
        </ul>

        {excelUrlFor("en") ? (
          <div className="cta tool">
            <p className="cta-title">Protein Complex Prep Calculator</p>
            <p>Features and price are on the store page.</p>
            <a className="cta-btn" href="/en/booth" target="_blank" rel="noopener noreferrer">Go to the store page</a>
          </div>
        ) : (
          <div className="cta excel">
            <p className="cta-title">Availability</p>
            <p>The store page is not open yet.</p>
          </div>
        )}

        {excelUrlFor("en") ? (
          <p className="cta-note">
            The Excel edition is sold through an external store, which is the seller of
            record for that purchase. Its pricing, delivery and refund terms apply — see{" "}
            <Link href="/en/terms">the terms of use</Link>.
          </p>
        ) : null}

        <h2>Related guides</h2>
        <ul>
          <li><Link href="/en/guide/molar-ratio">Molar ratios and amounts for a protein complex</Link></li>
          <li><Link href="/en/guide/a280-concentration">Protein concentration from A280</Link></li>
          <li><Link href="/en/guide/pre-dilution">Pre-diluting stocks to avoid sub-microlitre pipetting</Link></li>
        </ul>
        <p><Link href="/en">← Back to the free calculator</Link></p>
      </div>
    </main>
  );
}
