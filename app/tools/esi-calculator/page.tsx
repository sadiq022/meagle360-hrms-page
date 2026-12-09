import type { Metadata } from "next";
import { CalcPageShell, DataTable, HEAD_STYLE, MathBox } from "../../components/CalcPageShell";
import { EsiCalculator } from "../../components/EsiCalculator";
import { calculateEsi } from "../../../lib/esi";
import { formatINR } from "../../../lib/gratuity";

const TITLE = "ESI Calculator 2026: Employee & Employer Contribution";
const DESCRIPTION =
  "Free ESI calculator for India: employee 0.75% and employer 3.25% on wages up to ₹21,000, with the ₹25,000 limit for disability and the ₹176 daily wage rule.";
const PATH = "/tools/esi-calculator";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH, type: "website" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
  keywords: ["esi calculator", "esi contribution calculator", "esi calculation", "esi 0.75% 3.25%", "esi wage limit 21000"],
};

const EX = calculateEsi({ wages: 18000 });
const WAGES = [10000, 15000, 18000, 21000];

const FAQS = [
  { q: "How is ESI calculated?", a: `Employee share = 0.75% of gross wages and employer share = 3.25%, a combined 4%. For wages of ₹18,000 that is ₹${formatINR(EX.employee)} from the employee and ₹${formatINR(EX.employer)} from the employer, ₹${formatINR(EX.total)} in total. Amounts are rounded up to the next rupee.` },
  { q: "What is the ESI wage limit in 2026?", a: "ESI covers employees whose monthly wages are up to ₹21,000, and up to ₹25,000 for a person with disability. Compliance sources report the ceiling was re-notified under the Code on Social Security from 21 November 2026 at the same figures. Last checked 5 December 2026." },
  { q: "What are the ESI contribution rates?", a: "The employee pays 0.75% and the employer pays 3.25% of wages, in force since 1 July 2019 according to the ESIC website." },
  { q: "What if my wages go above ₹21,000?", a: "Coverage is tested on monthly wages. As a rule, an employee who crosses the limit stays covered until the end of the contribution period in which it happened (April to September, or October to March). Check this with ESIC for your case." },
  { q: "Do low-paid employees pay the employee share?", a: "An employee whose average daily wage is ₹176 or less does not pay the 0.75% share. The employer still pays 3.25% for them." },
  { q: "Which establishments must register for ESI?", a: "ESI generally applies to establishments with 10 or more employees, subject to the notified areas and sectors. Check coverage in your state with ESIC." },
  { q: "When is ESI due?", a: "ESI contributions are generally paid by the 15th of the following month. See our HR compliance checklist for the full calendar." },
  { q: "What do employees get from ESI?", a: "Covered employees and their families get medical care, and cash benefits for sickness, maternity and employment injury, among other benefits. The ESIC website lists the current benefits." },
];

export default function EsiCalculatorPage() {
  return (
    <CalcPageShell
      path={PATH}
      name="ESI Calculator"
      h1="ESI Calculator (2026)"
      intro="Work out employee and employer ESI in seconds, with the ₹21,000 wage limit, the disability limit and the daily wage rule built in."
      schemaDescription="Free online ESI contribution calculator for India: employee 0.75% and employer 3.25%."
      formula={{ title: "ESI = 0.75% + 3.25% of wages", bullets: ["Employee pays 0.75%", "Employer pays 3.25%", "Wages up to ₹21,000 a month"] }}
      calculator={<EsiCalculator />}
      faqHeading="ESI Questions, Answered"
      ctaTitle="Let payroll apply ESI for you"
      faqs={FAQS}
    >
      <section className="section section-alt">
        <div className="container" style={{ maxWidth: 820 }}>
          <div className="section-head" style={HEAD_STYLE}>
            <span className="eyebrow" style={{ justifyContent: "center" }}>The Math</span>
            <h2>ESI Formula with an Example</h2>
          </div>
          <MathBox lines={["Employee ESI = 0.75% × wages", "Employer ESI = 3.25% × wages", "", "Example: wages ₹18,000 a month", `Employee = ₹${formatINR(EX.employee)}`, `Employer = ₹${formatINR(EX.employer)}`, `Total = ₹${formatINR(EX.total)} a month`]} />
          <div className="blog-content" style={{ marginTop: 32 }}>
            <p>
              ESI is worked out on gross wages, so it sits next to <a href="/tools/pf-calculator">PF</a> in the monthly deductions.
              To see how both change take-home pay, use the <a href="/tools/ctc-to-in-hand-calculator">CTC to in-hand salary calculator</a>.
            </p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container" style={{ maxWidth: 900 }}>
          <div className="section-head" style={HEAD_STYLE}>
            <span className="eyebrow" style={{ justifyContent: "center" }}>Quick Reference</span>
            <h2>ESI Contribution by Monthly Wages</h2>
            <p>Employee 0.75% and employer 3.25%, rounded up to the next rupee.</p>
          </div>
          <DataTable
            head={["Monthly wages", "Employee (0.75%)", "Employer (3.25%)", "Total"]}
            rows={[
              ...WAGES.map((w) => { const r = calculateEsi({ wages: w }); return [`₹${formatINR(w)}`, `₹${formatINR(r.employee)}`, `₹${formatINR(r.employer)}`, `₹${formatINR(r.total)}`]; }),
              ["Above ₹21,000", "Not covered", "Not covered", "—"],
            ]}
          />
          <div className="blog-content">
            <p>
              For due dates and the other monthly filings read the <a href="/blog/hr-compliance-checklist-india">HR compliance checklist for small businesses</a>,
              and see how the labour codes affect wages in our <a href="/blog/labour-codes-hr-checklist-small-business">labour codes checklist</a>.
            </p>
          </div>
        </div>
      </section>
    </CalcPageShell>
  );
}
