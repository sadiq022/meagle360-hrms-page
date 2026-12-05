import pg from "pg";
import fs from "fs";
const DRY = process.argv.includes("--dry");
const env = fs.readFileSync(".env.local", "utf8");
const url = env.match(/^SUPABASE_DB_URL=(.*)$/m)[1].trim().replace(/^["']|["']$/g, "");
const c = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false }, connectionTimeoutMillis: 20000 });
await c.connect();

const PILLAR = "/features/payroll-software";
const PFCALC = "/tools/pf-calculator";
const a = (href, text) => `<a href="${href}">${text}</a>`;

// ---------- 1. Fact fixes (each anchor must match exactly once) ----------
function once(html, old, neu, label) {
  const n = html.split(old).length - 1;
  if (n !== 1) throw new Error(`${label}: anchor matched ${n} times: ${old.slice(0, 70)}`);
  return html.replace(old, neu);
}
function between(html, startMark, endMark, neu, label) {
  const s = html.indexOf(startMark), e = html.indexOf(endMark);
  if (s < 0 || e < 0 || e <= s || html.split(startMark).length !== 2 || html.split(endMark).length !== 2)
    throw new Error(`${label}: section markers not unique/ordered`);
  return html.slice(0, s) + neu + html.slice(e);
}

const FIXES = {
  "pf-calculation-india": (h) => {
    h = between(h, "<h2>Who must contribute to PF?</h2>", "<h2>PF contribution rates in 2026</h2>",
      `<h2>Who must contribute to PF?</h2><p><strong>Updated 3 December 2026:</strong> the EPF wage ceiling is now <strong>₹25,000 per month</strong>, up from ₹15,000. It took effect on 17 September 2026 under notification S.O. 5109(E), issued under the Code on Social Security, 2020.</p><p>An employee whose monthly PF wages (Basic + Dearness Allowance) are within the ceiling is covered. Employees above it are not compulsorily covered when they join, but can be covered if the employer agrees, and existing members continue as members. Once someone is enrolled, contributions continue at every subsequent employer.</p>`, "pf/who");
    h = once(h, "<li><strong>Employer additionally pays:</strong> 0.5% toward EDLI (Employees&#39; Deposit Linked Insurance), capped at ₹75/employee/month, plus EPF administrative charges (minimum ₹500/month per establishment)</li>",
      "<li><strong>Employer additionally pays:</strong> a contribution toward EDLI (Employees&#39; Deposit Linked Insurance) and EPF administrative charges. These have their own wage caps and minimums, so check EPFO for the current figures after the ceiling change</li>", "pf/edli");
    h = once(h, "These rates have been unchanged since July 2019. Note that", "The 12% contribution rates have not changed, but the wage ceiling has (see above). Note that", "pf/rates");
    h = between(h, "<h2>Step-by-step PF calculation example</h2>", "<h2>How payroll software handles PF automatically</h2>",
      `<h2>Step-by-step PF calculation example</h2><p>Take an employee with a Basic + DA of ₹30,000/month. The ceiling is ₹25,000 from 17 September 2026, so PF wages are capped at ₹25,000.</p><table style="border: 1px solid #000;"><thead><tr><th>Component</th><th>Calculation</th><th>Amount</th></tr></thead><tbody><tr><td>PF wages</td><td>Lower of ₹30,000 and ₹25,000</td><td>₹25,000</td></tr><tr><td>Employee contribution</td><td>12% × ₹25,000</td><td>₹3,000</td></tr><tr><td>Employer contribution (total)</td><td>12% × ₹25,000</td><td>₹3,000</td></tr><tr><td>Total PF going in each month</td><td>₹3,000 + ₹3,000</td><td>₹6,000</td></tr></tbody></table><p>Under the old ₹15,000 ceiling the same employee paid ₹1,800 and the employer paid ₹1,800. To check your own numbers, use our ${a(PFCALC, "PF calculator")}.</p><p><strong>How the employer&#39;s 12% splits:</strong> part of the employer&#39;s share goes to the Employees&#39; Pension Scheme (EPS) and the rest to the EPF account. Before the change, the EPS share was 8.33% of wages capped at ₹15,000 (₹1,250 a month). The sources we checked do not confirm the EPS cap under the new ceiling, so confirm the split on EPFO&#39;s website before booking it.</p><h2>What happens when salary exceeds the ceiling?</h2><p>The employee&#39;s 12% and the employer&#39;s 12% are calculated on the ceiling amount. Contributions can instead be calculated on the actual Basic + DA for employees who were already PF members, or where the employer and employee have agreed to contribute on the full wage. The notification does not by itself require existing contributions to be reduced to the new ceiling.</p><h2>PF for September 2026, when the ceiling changed</h2><p>The ceiling changed on 17 September, in the middle of the month. We did not find an EPFO circular that sets one method for that month. One published legal view applies ₹25,000 for the whole month; another splits it by days (16 days at ₹15,000 and 14 days at ₹25,000, about ₹19,667). Confirm with EPFO or your adviser before filing.</p>`, "pf/example");
    h = once(h, "<li>Forgetting the 8.33% EPS cap applies to ₹15,000, not the employee&#39;s actual Basic</li>", "<li>Still using the old ₹15,000 ceiling for salaries from 17 September 2026 onwards</li>", "pf/mistake");
    h = once(h, "catching the cases where someone crosses ₹15,000 mid-year", "catching the cases where someone crosses the PF wage ceiling mid-year", "pf/crosses");
    h = h.trimEnd() + `\n<p>To work out your own numbers, use the ${a(PFCALC, "free PF calculator")}.</p>`;
    return h;
  },
  "what-is-pf-in-salary": (h) => {
    h = between(h, "<p><strong>Example:</strong> If Basic + DA = ₹30,000/month</p>", "<h2>The ₹15,000 Wage Ceiling</h2>",
      `<p><strong>Example:</strong> If Basic + DA = ₹14,000/month (within the wage ceiling, so no cap applies)</p><ul><li>Employee contributes: ₹1,680 to EPF</li><li>Employer contributes: ₹514 to EPF + ₹1,166 to EPS (₹1,680 in total)</li><li>Total monthly PF credit to the EPF account: ₹2,194, with ₹1,166 going to the pension scheme separately</li></ul><p>Above the wage ceiling, PF wages are capped, so use the ${a(PFCALC, "PF calculator")} to see your own figures.</p>\n\n`, "what/example");
    h = between(h, "<h2>The ₹15,000 Wage Ceiling</h2>", "<h2>EPF Interest Rate</h2>",
      `<h2>The PF Wage Ceiling: ₹25,000 from 17 September 2026</h2>\n<p>The EPF wage ceiling was ₹15,000 per month until 16 September 2026. From 17 September 2026 it is <strong>₹25,000 per month</strong> (notification S.O. 5109(E), issued under the Code on Social Security, 2020). PF is worked out on Basic + DA up to this ceiling.</p>\n<p>Employees whose PF wages are above the ceiling are not compulsorily covered when they join, but can be covered if the employer agrees. Existing members continue as members, and many companies calculate PF on the full basic even above the ceiling, depending on company policy. The sources we checked do not confirm whether the EPS pension cap has also moved to ₹25,000, so confirm that on EPFO&#39;s website.</p>\n\n`, "what/ceiling");
    h = h.trimEnd() + `\n<p>Running payroll for a team? See how ${a(PILLAR, "payroll software")} applies PF, ESI and TDS rules in every pay run.</p>`;
    return h;
  },
  "salary-structure-for-small-companies": (h) => {
    h = once(h, "Many companies cap the PF wage at ₹15,000 per month (a maximum of ₹1,800 each for employer and employee). Others calculate PF on actual basic.",
      "Many companies cap the PF wage at the statutory ceiling, which is ₹25,000 per month from 17 September 2026 (it was ₹15,000 before), a maximum of ₹3,000 each for employer and employee. Others calculate PF on actual basic.", "struct/pf");
    return h;
  },
};

// ---------- 2. Links into the pillar and the PF calculator ----------
const FRAG = {
  "how-to-run-payroll-india": {
    [PILLAR]: `To skip the monthly spreadsheet work, see how ${a(PILLAR, "payroll software for small business")} runs from your attendance data.`,
    [PFCALC]: `Check your PF figures with the ${a(PFCALC, "PF calculator")}.`,
  },
  "salary-slip-format": {
    [PILLAR]: `Payslips can be generated automatically after each approved pay run by ${a(PILLAR, "payroll software")}.`,
    "/tools/payslip-generator": `To make one now, use the ${a("/tools/payslip-generator", "free payslip generator")}.`,
  },
  "payroll-errors-signs-how-to-check": {
    [PILLAR]: `Most of these errors disappear when ${a(PILLAR, "payroll runs from your attendance data")} instead of a spreadsheet.`,
    [PFCALC]: `For the PF check, try the ${a(PFCALC, "PF calculator")}.`,
  },
  "ctc-vs-in-hand-salary": {
    [PILLAR]: `Employers can avoid manual deduction maths with ${a(PILLAR, "payroll software that has PF, ESI and TDS built in")}.`,
    [PFCALC]: `To see the PF part alone, use the ${a(PFCALC, "PF calculator")}.`,
  },
  "gross-salary-vs-net-salary": {
    [PILLAR]: `${a(PILLAR, "Payroll software")} calculates gross pay, deductions and net pay for every employee in each cycle.`,
    [PFCALC]: `To see how much PF comes out of gross pay, use the ${a(PFCALC, "PF calculator")}.`,
  },
  "full-and-final-settlement-india": {
    [PILLAR]: `Final dues are easier to get right when ${a(PILLAR, "payroll software")} already holds attendance, leave balance and salary data.`,
  },
  "income-tax-on-salary-new-vs-old-regime": {
    [PILLAR]: `${a(PILLAR, "Payroll software that calculates TDS")} saves recalculating this for every employee each month.`,
  },
  "bonus-vs-incentive": {
    [PILLAR]: `One-off bonuses and incentives can be added to a pay cycle directly in ${a(PILLAR, "payroll software")}.`,
  },
  "transport-allowance-2026": {
    [PILLAR]: `Allowances like this are configured per employee in ${a(PILLAR, "payroll software")} and applied in each pay run.`,
  },
  "shift-allowance-in-india": {
    [PILLAR]: `Allowances like this can be configured per employee and applied in each pay run by ${a(PILLAR, "payroll software")}.`,
  },
  "fuel-reimbursement-in-india": {
    [PILLAR]: `Approved reimbursements can be added straight into a pay cycle with ${a(PILLAR, "payroll software")}.`,
  },
  "perquisites-in-income-tax": {
    [PILLAR]: `If you run payroll for a team, ${a(PILLAR, "payroll software with TDS built in")} saves recalculating this every month.`,
  },
  "payroll-software-pricing-in-india": {
    [PILLAR]: `For a concrete example, see Meagle 360&#39;s ${a(PILLAR, "payroll software")} and its ${a("/pricing", "flat pricing")}.`,
  },
  "payroll-software-small-business-india": {
    [PILLAR]: `See how Meagle 360&#39;s ${a(PILLAR, "payroll module")} works with attendance and leave.`,
  },
  "streamline-payroll-process-2026": {
    [PILLAR]: `See these ideas in practice in Meagle 360&#39;s ${a(PILLAR, "payroll software")}.`,
  },
  "labour-codes-hr-checklist-small-business": {
    [PILLAR]: `See how ${a(PILLAR, "payroll software")} applies rule changes in every pay run.`,
    [PFCALC]: `Update your PF figures with the ${a(PFCALC, "PF calculator")}.`,
  },
  "hr-compliance-checklist-india": {
    [PILLAR]: `${a(PILLAR, "Payroll software")} that calculates PF, ESI and TDS in each run takes most of the monthly work out of this list.`,
    [PFCALC]: `Use the ${a(PFCALC, "PF calculator")} for the PF part.`,
  },
};

const slugs = [...new Set([...Object.keys(FIXES), ...Object.keys(FRAG)])];
const { rows } = await c.query("select slug, content from posts where published and slug = any($1)", [slugs]);
const bySlug = new Map(rows.map((r) => [r.slug, r.content]));

await c.query("begin");
try {
  for (const slug of slugs) {
    let html = bySlug.get(slug);
    if (html == null) { console.log("MISSING", slug); continue; }
    const before = html;
    const notes = [];
    if (FIXES[slug]) { html = FIXES[slug](html); notes.push("fact-fix"); }
    if (FRAG[slug]) {
      const missing = Object.entries(FRAG[slug]).filter(([href]) => !html.includes(`href="${href}"`) && !html.includes(`href='${href}'`));
      if (missing.length) { html = html.trimEnd() + `\n<p>${missing.map(([, t]) => t).join(" ")}</p>`; notes.push("links:" + missing.map(([h]) => h.split("/").pop()).join("+")); }
      else notes.push("links already present");
    }
    if (html !== before) await c.query("update posts set content=$1, updated_at=now() where slug=$2", [html, slug]);
    console.log(slug.padEnd(44), notes.join(" | "));
  }
  await c.query(DRY ? "rollback" : "commit");
  console.log(DRY ? "\nDRY RUN: rolled back" : "\nCOMMITTED");
} catch (e) {
  await c.query("rollback");
  console.error("FAILED, rolled back:", e.message);
  process.exitCode = 1;
}
await c.end();
