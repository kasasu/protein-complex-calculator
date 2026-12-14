import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Article";
import { LEGAL_PAGES } from "@/lib/pages";
import { pageMetadata } from "@/lib/meta";
import OperatorInfo from "@/components/OperatorInfo";
import { HAS_OPERATOR_INFO, SITE_NAME } from "@/lib/site";

const page = LEGAL_PAGES.en.terms;
export const metadata: Metadata = pageMetadata({
  title: page.title, description: page.description, path: page.path, locale: "en", alt: page.alt,
});

export default function Page() {
  return (
    <main className="wrap">
      <Breadcrumbs locale="en" crumbs={[{ name: "Home", path: "/en" }, { name: page.shortTitle, path: page.path }]} />
      <h1>Terms of use and disclaimer</h1>
      <article className="card legal">
        <p className="legal-updated">Last updated: 12 December 2026</p>

        <h2>1. Scope</h2>
        <p>These terms govern the use of the free calculator and the articles (together, &quot;the service&quot;) provided by {SITE_NAME} (&quot;this site&quot;). By using the service you accept these terms.</p>

        <h2>2. What the service is</h2>
        <p>The service provides a free tool that works out the amounts and volumes needed to mix proteins at a given molar ratio, together with articles explaining the underlying calculations and related laboratory practice.</p>
        <p>It is intended <strong>for research use</strong>. It is not intended for medical practice, clinical diagnosis, treatment decisions, the manufacture of medicinal products or medical devices, food testing, or any comparable purpose.</p>

        <h2>3. Disclaimer</h2>
        <ul>
          <li>Calculated values and article content are provided as general guidance.</li>
          <li>In an actual experiment, the specifications of your own samples, reagents and instruments, and the instructions and protocols supplied by the manufacturer, take precedence. Where this site and the manufacturer differ, follow the manufacturer.</li>
          <li>Measurement conditions and figures in the articles are based on documentation available at the time of writing. Products are revised and versions change, so the current documentation may differ.</li>
          <li>The operator of this site makes no warranty as to the accuracy, completeness or currency of the service, and accepts no liability for any loss arising from its use or from an inability to use it, including failed experiments, lost material and lost time.</li>
          <li>The service may be changed, suspended or discontinued without notice.</li>
        </ul>

        <h2>4. Intellectual property</h2>
        <p>Copyright in the text, tables, diagrams and calculator code published on this site belongs to the operator of this site.</p>
        <p>Please do not reproduce, republish, modify or redistribute the content beyond private use. Quoting with a clear citation to the page URL is fine.</p>

        <h2>5. Trademarks</h2>
        <p>Company names, product names and service names appearing on this site are the trademarks or registered trademarks of their respective owners.</p>
        <p>They are used to identify the products being described when explaining measurement methods and experimental conditions. Their use does not indicate any partnership, cooperation, sponsorship, endorsement or other relationship between those companies and this site or its operator.</p>

        <h2>6. External links</h2>
        <p>This site links to external pages such as manufacturers&apos; technical documentation and published papers. Those pages are maintained by their own operators, and this site accepts no responsibility for their content. Links may move or be removed.</p>

        <h2>7. Prohibited conduct</h2>
        <ul>
          <li>Reproducing or republishing content from this site without permission and supplying it to third parties</li>
          <li>Interfering with the operation of the service through automated or excessive access</li>
          <li>Using the service for purposes beyond those described in section 2</li>
          <li>Any act contrary to law or public order</li>
        </ul>

        <h2>8. Paid products</h2>
        <p>The Excel version described on this site is supplied separately, through a sales platform. Purchase, payment and refund conditions are governed by that product page and by the terms of that platform.</p>

        <h2>9. Governing law and jurisdiction</h2>
        <p>These terms are governed by and construed in accordance with the laws of Japan. For any dispute relating to the service, the court having jurisdiction over the location of the operator of this site is agreed as a court of first instance. This is in addition to the courts available under the law and does not restrict the courts in which you may otherwise bring a claim.</p>

        <h2>10. Changes to these terms</h2>
        <p>These terms may be changed without notice. A change takes effect when it is published on this page.</p>

        {HAS_OPERATOR_INFO ? (
          <>
            <h2>11. Operator</h2>
            <OperatorInfo locale="en" />
          </>
        ) : null}
      </article>
    </main>
  );
}
