import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Article";
import { LEGAL_PAGES } from "@/lib/pages";
import { pageMetadata } from "@/lib/meta";
import { CONTACT_EMAIL, OPERATOR_NAME, SITE_NAME } from "@/lib/site";

const page = LEGAL_PAGES.en.privacy;
export const metadata: Metadata = pageMetadata({
  title: page.title, description: page.description, path: page.path, locale: "en", alt: page.alt,
});

export default function Page() {
  return (
    <main className="wrap">
      <Breadcrumbs locale="en" crumbs={[{ name: "Home", path: "/en" }, { name: page.shortTitle, path: page.path }]} />
      <h1>Privacy policy</h1>
      <article className="card legal">
        <p className="legal-updated">Last updated: 12 December 2026</p>

        <h2>1. Our approach</h2>
        <p>{SITE_NAME} (&quot;this site&quot;) treats personal information with care. This policy explains how information is handled here.</p>

        <h2>2. What you type into the calculator</h2>
        <p>Molecular weights, concentrations, ratios and every other value you enter are <strong>processed entirely inside your own browser</strong>. They are never sent to a server and never stored.</p>
        <p>There is no form, and no API, that submits what you type. Nothing is written to cookies or to browser storage. Reload the page and the values are gone.</p>

        <h2>3. Information collected</h2>
        <p>This site has no account registration, no contact form and no other mechanism that asks you for a name or an email address. It therefore collects no personal information from you directly.</p>
        <p>The site runs on a hosting service (Vercel), and that service may record ordinary web server access logs: time of access, originating IP address, the URL requested and the browser type. These are used to operate the site and investigate faults, not to identify individuals.</p>

        <h2>4. Cookies and analytics</h2>
        <p>This site uses <strong>no advertising and no tracking cookies</strong>.</p>
        <p>To understand how the site is used (page views per page, referrers, country, region and city, browser and device type, and how many times visitors go on to the Excel version&apos;s store page), the site uses Vercel Inc.&apos;s &quot;Vercel Web Analytics&quot;. According to Vercel, the service uses no third-party cookies; visitors are distinguished by a hash created from the incoming request, that session information is discarded automatically after 24 hours, and the data is not stored in a way that ties it to an individual or to an IP address. The values you enter in the calculator are never sent.</p>
        <p>The site is registered with Google Search Console so its appearance in search results can be checked. That shows information about Google&apos;s search results; it does not track visitors to this site.</p>
        <p>The web font used in the body text is fetched at build time and served from this site&apos;s own server, so no visitor request reaches a font provider.</p>
        <p>If other analytics tools or advertising are introduced later and cookies come into use, this policy will be updated here to name the providers involved, describe what is collected, and explain how to opt out.</p>

        <h2>5. External links</h2>
        <p>This site links to external pages such as manufacturers&apos; technical documentation and published papers. For how those pages handle information, see their own privacy policies.</p>

        <h2>6. Buying the paid product</h2>
        <p>The Excel version is supplied through an external sales platform. Your name, address and payment details at the point of purchase are collected and held by that platform; this site does not receive them. See that platform&apos;s privacy policy for details.</p>

        <h2>7. Disclosure to third parties</h2>
        <p>Information held by this site is not disclosed to third parties except where required by law.</p>

        <h2>8. Changes to this policy</h2>
        <p>This policy may be changed without notice. A change applies from the moment it is published on this page.</p>

        <h2>9. Contact</h2>
        {OPERATOR_NAME ? <p>Operator: {OPERATOR_NAME}</p> : null}
        {CONTACT_EMAIL
          ? <p>Questions about this policy: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
          : null}
        <p>Please also see the <Link href="/en/terms">terms of use and disclaimer</Link>.</p>
      </article>
    </main>
  );
}
