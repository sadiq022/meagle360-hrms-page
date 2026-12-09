import type { ReactNode } from "react";
import { SiteChrome } from "./SiteChrome";
import { FaqAccordion } from "./FaqAccordion";

const SITE_URL = "https://www.meagle360.com";
export const HEAD_STYLE = { textAlign: "center", marginBottom: 40, marginLeft: "auto", marginRight: "auto" } as const;

// Shared page frame for the calculator tools: hero with formula card, the calculator,
// page-specific sections (children), FAQ, call to action and JSON-LD.
export function CalcPageShell(props: {
  path: string;
  name: string; // e.g. "ESI Calculator"
  h1: string;
  intro: string;
  schemaDescription: string;
  formula: { title: string; bullets: string[] };
  calculator: ReactNode;
  children: ReactNode;
  faqs: { q: string; a: string }[];
  faqHeading: string;
  ctaTitle: string;
}) {
  const software = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: `Meagle 360 ${props.name}`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
    description: props.schemaDescription,
  };
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: props.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Tools", item: `${SITE_URL}${props.path}` },
      { "@type": "ListItem", position: 3, name: props.name, item: `${SITE_URL}${props.path}` },
    ],
  };
  return (
    <SiteChrome>
      <section className="payslip-hero-v3" style={{ background: "linear-gradient(135deg, #f0f8ff 0%, #e6f9f0 100%)", textAlign: "center" }}>
        <div className="container payslip-hero-v3-inner">
          <div className="payslip-hero-v3-card">
            <div className="hero-v3-card-content" style={{ flex: 1 }}>
              <h1 className="payslip-hero-v3-title" style={{ marginBottom: "24px" }}>{props.h1}</h1>
              <p style={{ color: "#555", fontSize: "1.1rem", marginBottom: "32px", lineHeight: 1.5 }}>{props.intro}</p>
              <a href="#calculator" className="btn btn-primary" style={{ padding: "14px 32px", fontSize: "1rem" }}>Calculate Now</a>
            </div>
            <div className="hero-v3-card-img gratuity-hero-side" style={{ flex: 1, justifyContent: "center" }}>
              <div className="gratuity-formula-card">
                <span>The formula</span>
                <strong>{props.formula.title}</strong>
                <ul>{props.formula.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section payslip-tool-section-v2" id="calculator">
        <div className="container">{props.calculator}</div>
      </section>

      {props.children}

      <section className="section section-alt">
        <div className="container">
          <div className="section-head" style={HEAD_STYLE}>
            <span className="eyebrow" style={{ justifyContent: "center" }}>FAQ</span>
            <h2>{props.faqHeading}</h2>
          </div>
          <FaqAccordion items={props.faqs} />
        </div>
      </section>

      <section className="section" style={{ padding: "64px 0 96px" }}>
        <div className="container">
          <div className="payslip-cta">
            <h2>{props.ctaTitle}</h2>
            <p>
              Meagle 360&apos;s <a href="/features/payroll-software" style={{ color: "inherit", textDecoration: "underline" }}>payroll software</a>{" "}
              calculates PF, ESI and TDS in every pay run from attendance data, so nobody updates a rate by hand.
            </p>
            <a href="/demo" className="btn btn-white">Book a free demo</a>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(software) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
    </SiteChrome>
  );
}

export function MathBox({ lines }: { lines: string[] }) {
  return (
    <div style={{ background: "#1e293b", color: "#fff", padding: "32px", borderRadius: "16px", fontFamily: "monospace", fontSize: "16px", lineHeight: 1.8 }}>
      {lines.map((l, i) => (l === "" ? <br key={i} /> : <div key={i}>{l}</div>))}
    </div>
  );
}

export function DataTable({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="blog-content">
      <div className="blog-table-wrap">
        <table>
          <thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r[0]}>{r.map((c, i) => <td key={i} data-label={head[i]}>{c}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
