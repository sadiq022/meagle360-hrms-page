import type { Metadata } from "next";
import { SiteChrome } from "../../components/SiteChrome";
import { FaqAccordion } from "../../components/FaqAccordion";
import { PfCalculator } from "../../components/PfCalculator";
import { calculatePf } from "../../../lib/pf";
import { formatINR } from "../../../lib/gratuity";

const TITLE = "PF Calculator 2026: EPF Contribution & ₹25,000 Wage Ceiling";
const DESCRIPTION =
  "Free PF calculator for India: employee and employer EPF contribution at 12%, with the ₹25,000 wage ceiling from 17 September 2026 and the 50% wage rule.";
const SITE_URL = "https://www.meagle360.com";
const PATH = "/tools/pf-calculator";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH, type: "website" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
  keywords: [
    "pf calculator",
    "epf calculator",
    "pf calculation",
    "pf wage ceiling 25000",
    "employee and employer pf contribution",
  ],
};

// Ready reckoner: monthly Basic + DA against the old and the new ceiling.
const CHART_WAGES = [10000, 15000, 20000, 25000, 30000, 50000];
const pf = (wages: number, mode: "new" | "old") => calculatePf({ basicDa: wages, mode }).employee;

const EXAMPLE_NEW = pf(30000, "new");
const EXAMPLE_OLD = pf(30000, "old");
// 50% wage rule example: Basic ₹20,000 inside total pay of ₹80,000.
const RULE = calculatePf({ basicDa: 20000, totalPay: 80000, mode: "new" });

const FAQS = [
  {
    q: "How is PF calculated?",
    a: "Employee PF = 12% of PF wages, and the employer pays another 12% of the same wages. PF wages means Basic plus Dearness Allowance, up to the wage ceiling. It is not calculated on gross salary or CTC.",
  },
  {
    q: "What is the PF wage ceiling in 2026?",
    a: "The EPF wage ceiling is ₹25,000 per month from 17 September 2026 (notification S.O. 5109(E), issued under the Code on Social Security, 2020). Until 16 September 2026 it was ₹15,000. Last checked 3 December 2026.",
  },
  {
    q: "How much PF is deducted on a ₹30,000 Basic?",
    a: `With the ₹25,000 ceiling, PF wages are capped at ₹25,000, so the employee contribution is ₹${formatINR(EXAMPLE_NEW)} a month and the employer pays the same. Under the old ₹15,000 ceiling it was ₹${formatINR(EXAMPLE_OLD)}. If the employer and employee agree to contribute on the full wage, 12% of ₹30,000 is ₹3,600.`,
  },
  {
    q: "Is PF mandatory above ₹25,000?",
    a: "Not for new joiners whose monthly PF wages are above the ceiling: they are not compulsorily covered, though an employer can agree to cover them. Existing members continue as members. The notification does not by itself require existing contributions to be reduced, so check how your employer treats them.",
  },
  {
    q: "How is PF calculated for September 2026, when the ceiling changed?",
    a: "The ceiling changed on 17 September, in the middle of the month. We did not find an EPFO circular that sets one method for that month. One published legal view uses ₹25,000 for the whole month; another splits it by days (16 days at ₹15,000 and 14 days at ₹25,000, about ₹19,667). Confirm with EPFO or your adviser before filing.",
  },
  {
    q: "Does the employer's 12% all go into my PF account?",
    a: "No. The employer's 12% is split between your EPF account and the Employees' Pension Scheme (EPS). This calculator shows the employer's total 12% only, because the EPS wage cap under the new ceiling should be confirmed on EPFO's website before you book the split.",
  },
  {
    q: "What is the 50% wage rule for PF?",
    a: `The Code on Social Security counts wages as Basic + DA, but if allowances are more than half of total pay, the excess is added back. For example, Basic of ₹20,000 inside total pay of ₹80,000 counts as wages of ₹${formatINR(RULE.wages)} (half of total pay). The ₹25,000 ceiling then caps PF wages at ₹${formatINR(RULE.pfWages)}, so each side pays ₹${formatINR(RULE.employee)} instead of the ₹2,400 that 12% of Basic alone would give.`,
  },
  {
    q: "Is employer PF part of CTC?",
    a: "Yes. The employer's PF contribution is part of CTC but it never reaches the monthly take-home. Use the CTC to in-hand salary calculator to see the effect on your monthly pay.",
  },
  {
    q: "Is PF tax-free?",
    a: "Under the old tax regime, the employee's own contribution qualifies for a Section 80C deduction up to ₹1.5 lakh a year. The new regime does not allow that deduction. Interest and withdrawal rules are set separately, so check EPFO's current rules.",
  },
  {
    q: "Which businesses must register for PF?",
    a: "PF applies to establishments with 20 or more employees. Smaller establishments can register voluntarily.",
  },
];

const softwareJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Meagle 360 PF Calculator",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
  description: "Free online PF (EPF) contribution calculator for India, with the ₹25,000 wage ceiling from 17 September 2026.",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "Tools", item: `${SITE_URL}${PATH}` },
    { "@type": "ListItem", position: 3, name: "PF Calculator", item: `${SITE_URL}${PATH}` },
  ],
};

const HEAD_STYLE = { textAlign: "center", marginBottom: 40, marginLeft: "auto", marginRight: "auto" } as const;

export default function PfCalculatorPage() {
  return (
    <SiteChrome>
      <section className="payslip-hero-v3" style={{ background: "linear-gradient(135deg, #f0f8ff 0%, #e6f9f0 100%)", textAlign: "center" }}>
        <div className="container payslip-hero-v3-inner">
          <div className="payslip-hero-v3-card">
            <div className="hero-v3-card-content" style={{ flex: 1 }}>
              <h1 className="payslip-hero-v3-title" style={{ marginBottom: "24px" }}>
                PF Calculator (2026)
              </h1>
              <p style={{ color: "#555", fontSize: "1.1rem", marginBottom: "32px", lineHeight: 1.5 }}>
                Work out employee and employer provident fund in seconds, with the new ₹25,000 wage ceiling
                from 17 September 2026 and the 50% wage rule built in.
              </p>
              <a href="#calculator" className="btn btn-primary" style={{ padding: "14px 32px", fontSize: "1rem" }}>
                Calculate Now
              </a>
            </div>
            <div className="hero-v3-card-img gratuity-hero-side" style={{ flex: 1, justifyContent: "center" }}>
              <div className="gratuity-formula-card">
                <span>The formula</span>
                <strong>PF = 12% × PF wages</strong>
                <ul>
                  <li>PF wages = Basic + DA, up to the ceiling</li>
                  <li>Ceiling: ₹25,000 from 17 Sep 2026</li>
                  <li>Employer pays another 12%</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section payslip-tool-section-v2" id="calculator">
        <div className="container">
          <PfCalculator />
        </div>
      </section>

      <section className="section section-alt">
        <div className="container" style={{ maxWidth: 820 }}>
          <div className="section-head" style={HEAD_STYLE}>
            <span className="eyebrow" style={{ justifyContent: "center" }}>The Math</span>
            <h2>PF Formula with an Example</h2>
          </div>
          <div style={{ background: "#1e293b", color: "#fff", padding: "32px", borderRadius: "16px", fontFamily: "monospace", fontSize: "16px", lineHeight: 1.8 }}>
            Employee PF = 12% × PF wages
            <br />
            Employer PF = 12% × PF wages
            <br />
            <br />
            Example: Basic + DA ₹30,000, ceiling ₹25,000
            <br />
            PF wages = ₹25,000 (capped)
            <br />
            Employee PF = 12% × 25,000 = ₹{formatINR(EXAMPLE_NEW)}
          </div>
          <div className="blog-content" style={{ marginTop: 32 }}>
            <p>
              The ceiling only limits the wages that PF is worked out on. It does not stop an employer and employee from
              agreeing to contribute on the full wage, and employees who were already members are not automatically
              reduced to the new ceiling. For the full explanation read{" "}
              <a href="/blog/pf-calculation-india">PF calculation in India</a> and{" "}
              <a href="/blog/what-is-pf-in-salary">what PF in salary means</a>.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 900 }}>
          <div className="section-head" style={HEAD_STYLE}>
            <span className="eyebrow" style={{ justifyContent: "center" }}>What Changed</span>
            <h2>PF Contribution: Old Ceiling vs New Ceiling</h2>
            <p>Monthly employee contribution (the employer pays the same amount) for a given Basic + DA.</p>
          </div>
          <div className="blog-content">
            <div className="blog-table-wrap">
              <table>
                <thead>
                  <tr><th>Basic + DA / month</th><th>Until 16 Sep 2026 (₹15,000 ceiling)</th><th>From 17 Sep 2026 (₹25,000 ceiling)</th></tr>
                </thead>
                <tbody>
                  {CHART_WAGES.map((w) => (
                    <tr key={w}>
                      <td data-label="Basic + DA / month">₹{formatINR(w)}</td>
                      <td data-label="Until 16 Sep 2026 (₹15,000 ceiling)">₹{formatINR(pf(w, "old"))}</td>
                      <td data-label="From 17 Sep 2026 (₹25,000 ceiling)">₹{formatINR(pf(w, "new"))}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              A higher ceiling raises both the deduction from take-home and the employer&apos;s cost. See the effect on
              monthly pay with the <a href="/tools/ctc-to-in-hand-calculator">CTC to in-hand salary calculator</a>, and
              plan the structure with our guide to{" "}
              <a href="/blog/salary-structure-for-small-companies">salary structure for small companies</a>. Other changes
              from the labour codes are in the{" "}
              <a href="/blog/labour-codes-hr-checklist-small-business">labour codes checklist</a>.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head" style={HEAD_STYLE}>
            <span className="eyebrow" style={{ justifyContent: "center" }}>FAQ</span>
            <h2>PF Questions, Answered</h2>
          </div>
          <FaqAccordion items={FAQS} />
        </div>
      </section>

      <section className="section" style={{ padding: "64px 0 96px" }}>
        <div className="container">
          <div className="payslip-cta">
            <h2>Let payroll apply the PF ceiling for you</h2>
            <p>
              Meagle 360&apos;s <a href="/features/payroll-software" style={{ color: "inherit", textDecoration: "underline" }}>payroll software</a>{" "}
              calculates PF, ESI and TDS in every pay run from attendance data, so nobody updates a ceiling by hand.
            </p>
            <a href="/demo" className="btn btn-white">Book a free demo</a>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
    </SiteChrome>
  );
}
