import type { Metadata } from "next";
import { CalcPageShell, DataTable, HEAD_STYLE, MathBox } from "../../components/CalcPageShell";
import { OvertimeCalculator } from "../../components/OvertimeCalculator";
import { calculateOvertime } from "../../../lib/overtime";
import { formatINR } from "../../../lib/gratuity";

const TITLE = "Overtime Calculator India: Pay at 2x Rate (Code on Wages)";
const DESCRIPTION =
  "Free overtime calculator for India: overtime pay at twice the normal rate under the Code on Wages, with an hourly rate you can set for your 26- or 30-day month.";
const PATH = "/tools/overtime-calculator";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH, type: "website" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
  keywords: ["overtime calculator", "overtime calculation formula india", "overtime pay calculator", "overtime double rate code on wages"],
};

const calc = (wages: number, hours: number) =>
  calculateOvertime({ basicDa: wages, days: 26, hoursPerDay: 8, overtimeHours: hours, multiplier: 2 }).amount;
const EX = calculateOvertime({ basicDa: 20800, days: 26, hoursPerDay: 8, overtimeHours: 10, multiplier: 2 });

const FAQS = [
  { q: "How is overtime calculated in India?", a: `Overtime pay = overtime hours × hourly rate × 2. Hourly rate = monthly wages ÷ (days in the month × normal hours per day). For wages of ₹20,800, a 26-day month and 8-hour day, the hourly rate is ₹${EX.hourly} and 10 overtime hours pay ₹${formatINR(EX.amount)}.` },
  { q: "What is the overtime rate under the Code on Wages?", a: "Section 14 of the Code on Wages, 2019 entitles an employee who works more than the normal working day to twice the rate of wages for the overtime work." },
  { q: "Should I divide by 26 or 30?", a: "The Code does not fix one divisor. 26 working days is common, and some employers use the actual days of the month. Use your state rules, contract or company policy, and apply the same method to everyone." },
  { q: "Is overtime pay taxable?", a: "Yes. Overtime is part of salary income and is taxed with the rest of the employee's pay." },
  { q: "Do salaried managers get overtime?", a: "It depends on whether the person is an employee covered by the overtime rules and on the terms of the employment contract. Managerial roles are often treated differently, so check your contract and state rules." },
  { q: "Which wages count toward the hourly rate?", a: "The calculator uses Basic + DA, or half of total pay if that is higher under the 50% wage rule. If your contract or state rule counts other allowances, enter that figure as wages." },
];

export default function OvertimeCalculatorPage() {
  return (
    <CalcPageShell
      path={PATH}
      name="Overtime Calculator"
      h1="Overtime Calculator (India)"
      intro="Work out overtime pay at twice the normal rate in seconds. Set your own days and hours so the hourly rate matches your payroll."
      schemaDescription="Free online overtime pay calculator for India, at twice the normal rate under the Code on Wages, 2019."
      formula={{ title: "Overtime = Hours × Hourly rate × 2", bullets: ["Hourly rate = wages ÷ (days × hours a day)", "Twice the normal rate (Code on Wages)", "Change days and hours to suit your policy"] }}
      calculator={<OvertimeCalculator />}
      faqHeading="Overtime Questions, Answered"
      ctaTitle="Let payroll add overtime to the pay run"
      faqs={FAQS}
    >
      <section className="section section-alt">
        <div className="container" style={{ maxWidth: 820 }}>
          <div className="section-head" style={HEAD_STYLE}>
            <span className="eyebrow" style={{ justifyContent: "center" }}>The Math</span>
            <h2>Overtime Formula with an Example</h2>
          </div>
          <MathBox lines={["Hourly rate = Monthly wages ÷ (Days × Hours per day)", "Overtime pay = Overtime hours × Hourly rate × 2", "", "Example: wages ₹20,800, 26 days, 8 hours a day", `Hourly rate = 20,800 ÷ 208 = ₹${EX.hourly}`, `Overtime for 10 hours = 10 × ${EX.hourly} × 2 = ₹${formatINR(EX.amount)}`]} />
          <div className="blog-content" style={{ marginTop: 32 }}>
            <p>
              Overtime is paid on top of normal wages and shows up on the payslip as its own line. See what each line means in{" "}
              <a href="/blog/salary-slip-format">salary slip format</a>, or create a payslip with the <a href="/tools/payslip-generator">payslip generator</a>.
            </p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container" style={{ maxWidth: 900 }}>
          <div className="section-head" style={HEAD_STYLE}>
            <span className="eyebrow" style={{ justifyContent: "center" }}>Quick Reference</span>
            <h2>Overtime Pay by Wages and Hours</h2>
            <p>At twice the normal rate, with a 26-day month and an 8-hour day.</p>
          </div>
          <DataTable
            head={["Monthly wages", "5 hours", "10 hours", "20 hours"]}
            rows={[15000, 20000, 30000, 50000].map((w) => [`₹${formatINR(w)}`, `₹${formatINR(calc(w, 5))}`, `₹${formatINR(calc(w, 10))}`, `₹${formatINR(calc(w, 20))}`])}
          />
          <div className="blog-content">
            <p>
              Overtime is one input to the monthly pay run. Check the rest of the maths with the{" "}
              <a href="/tools/ctc-to-in-hand-calculator">CTC to in-hand salary calculator</a> and the{" "}
              <a href="/tools/pf-calculator">PF calculator</a>, and read{" "}
              <a href="/blog/how-to-run-payroll-india">how to run payroll in India</a>.
            </p>
          </div>
        </div>
      </section>
    </CalcPageShell>
  );
}
