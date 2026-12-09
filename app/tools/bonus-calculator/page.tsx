import type { Metadata } from "next";
import { CalcPageShell, DataTable, HEAD_STYLE, MathBox } from "../../components/CalcPageShell";
import { BonusCalculator } from "../../components/BonusCalculator";
import { calculateBonus } from "../../../lib/bonus";
import { formatINR } from "../../../lib/gratuity";

const TITLE = "Bonus Calculator India 2026: Statutory Bonus (8.33%–20%)";
const DESCRIPTION =
  "Free statutory bonus calculator for India: 8.33% to 20% under the Code on Wages, ₹21,000 eligibility, and the ₹7,000 or minimum wage calculation ceiling.";
const PATH = "/tools/bonus-calculator";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH, type: "website" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
  keywords: ["bonus calculator", "statutory bonus calculator", "bonus calculation formula india", "payment of bonus act calculator", "code on wages bonus"],
};

const bonus = (wages: number, ratePct: number) => calculateBonus({ basicDa: wages, months: 12, ratePct }).amount;
const EX = calculateBonus({ basicDa: 15000, months: 12, ratePct: 8.33 });

const FAQS = [
  { q: "How is statutory bonus calculated?", a: `Bonus = wages used × months worked × bonus rate. Wages used is the monthly wage capped at the calculation ceiling, which is ₹7,000 or the applicable minimum wage, whichever is higher. For Basic + DA of ₹15,000 and a 12-month year at 8.33%, wages used is ₹${formatINR(EX.base)} and the bonus is about ₹${formatINR(EX.amount)}.` },
  { q: "What is the minimum and maximum bonus rate?", a: "The bonus rate is at least 8.33% and at most 20% of wages. Within that band the rate depends on the employer's available surplus and any agreement." },
  { q: "Who is eligible for statutory bonus?", a: "Employees with monthly wages up to ₹21,000. The eligibility limit decides who gets a bonus, while the ₹7,000 or minimum wage figure only caps the wages used to work out the amount. The usual condition of working at least 30 days in the year also applies." },
  { q: "Did the Code on Wages change bonus rules?", a: "The Payment of Bonus Act, 1965 was folded into Chapter IV of the Code on Wages, 2019, in force from 21 November 2025. Compliance sources say the thresholds carried over unchanged. Sources checked 5 December 2026." },
  { q: "What is the calculation ceiling?", a: "₹7,000 a month or the applicable minimum wage, whichever is higher. States can notify their own minimum wage, so enter it in the calculator if it is above ₹7,000." },
  { q: "When must bonus be paid?", a: "Bonus is generally paid within eight months of the close of the accounting year. Confirm the due date for your establishment with a labour law adviser." },
  { q: "What is the difference between bonus and incentive?", a: "Statutory bonus is a legal payout calculated on a formula, while an incentive is a performance reward set by the employer. Read the full comparison in our bonus vs incentive guide." },
  { q: "Is bonus taxable?", a: "Yes. Bonus is part of salary income and is taxed at the employee's slab rate." },
];

export default function BonusCalculatorPage() {
  return (
    <CalcPageShell
      path={PATH}
      name="Bonus Calculator"
      h1="Bonus Calculator (India 2026)"
      intro="Work out statutory bonus in seconds, with the 8.33% to 20% rate band, the ₹21,000 eligibility limit and the calculation ceiling built in."
      schemaDescription="Free online statutory bonus calculator for India under the Code on Wages, 2019."
      formula={{ title: "Bonus = Wages × Months × Rate", bullets: ["Rate between 8.33% and 20%", "Wages capped at ₹7,000 or minimum wage", "Eligible up to ₹21,000 a month"] }}
      calculator={<BonusCalculator />}
      faqHeading="Bonus Questions, Answered"
      ctaTitle="Let payroll add the bonus to the pay run"
      faqs={FAQS}
    >
      <section className="section section-alt">
        <div className="container" style={{ maxWidth: 820 }}>
          <div className="section-head" style={HEAD_STYLE}>
            <span className="eyebrow" style={{ justifyContent: "center" }}>The Math</span>
            <h2>Bonus Formula with an Example</h2>
          </div>
          <MathBox lines={["Bonus = Wages used × Months worked × Rate", "Wages used = lower of monthly wages and the ceiling", "", "Example: Basic + DA ₹15,000, 12 months, 8.33%", `Wages used = ₹${formatINR(EX.base)} (ceiling ₹7,000)`, `Bonus = ${formatINR(EX.base)} × 12 × 8.33% = ₹${formatINR(EX.amount)}`]} />
          <div className="blog-content" style={{ marginTop: 32 }}>
            <p>
              Not sure whether a payout is a bonus or an incentive? Read{" "}
              <a href="/blog/bonus-vs-incentive">bonus vs incentive</a>.
            </p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container" style={{ maxWidth: 900 }}>
          <div className="section-head" style={HEAD_STYLE}>
            <span className="eyebrow" style={{ justifyContent: "center" }}>Quick Reference</span>
            <h2>Annual Bonus by Monthly Wages</h2>
            <p>12 months worked, with the ₹7,000 calculation ceiling and no higher minimum wage.</p>
          </div>
          <DataTable
            head={["Monthly Basic + DA", "At 8.33%", "At 20%"]}
            rows={[5000, 7000, 10000, 15000, 21000].map((w) => [`₹${formatINR(w)}`, `₹${formatINR(bonus(w, 8.33))}`, `₹${formatINR(bonus(w, 20))}`])}
          />
          <div className="blog-content">
            <p>
              Final dues at exit include bonus: see <a href="/blog/full-and-final-settlement-india">full and final settlement</a>, and work out{" "}
              <a href="/tools/gratuity-calculator">gratuity</a> and take-home with the{" "}
              <a href="/tools/ctc-to-in-hand-calculator">CTC to in-hand salary calculator</a>.
            </p>
          </div>
        </div>
      </section>
    </CalcPageShell>
  );
}
