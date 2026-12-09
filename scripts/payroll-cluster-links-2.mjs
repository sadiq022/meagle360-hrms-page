// Adds links to the ESI, bonus and overtime calculators from the related posts.
// Run only after those pages are deployed (otherwise the posts link to a 404).
// Usage: node scripts/payroll-cluster-links-2.mjs --dry   (rolls back)
//        node scripts/payroll-cluster-links-2.mjs
import pg from "pg";
import fs from "fs";
const DRY = process.argv.includes("--dry");
const env = fs.readFileSync(".env.local", "utf8");
const url = env.match(/^SUPABASE_DB_URL=(.*)$/m)[1].trim().replace(/^["']|["']$/g, "");
const c = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false }, connectionTimeoutMillis: 20000 });
await c.connect();

const ESI = "/tools/esi-calculator", BONUS = "/tools/bonus-calculator", OT = "/tools/overtime-calculator";
const a = (href, text) => `<a href="${href}">${text}</a>`;

const FRAG = {
  "bonus-vs-incentive": { [BONUS]: `To work out the statutory bonus for an employee, use the ${a(BONUS, "bonus calculator")}.` },
  "hr-compliance-checklist-india": { [ESI]: `For the ESI contribution, use the ${a(ESI, "ESI calculator")}.` },
  "hrms-vs-excel": { [ESI]: `If ESI now applies to you, the ${a(ESI, "ESI calculator")} shows the monthly contribution.` },
  "how-to-run-payroll-india": {
    [ESI]: `Work out ESI with the ${a(ESI, "ESI calculator")},`,
    [BONUS]: `statutory bonus with the ${a(BONUS, "bonus calculator")},`,
    [OT]: `and overtime with the ${a(OT, "overtime calculator")}.`,
  },
  "gross-salary-vs-net-salary": { [ESI]: `ESI is the other common deduction: see the ${a(ESI, "ESI calculator")}.` },
  "ctc-vs-in-hand-salary": { [ESI]: `For the ESI deduction, use the ${a(ESI, "ESI calculator")}.` },
  "shift-allowance-in-india": { [OT]: `Paying for extra hours as well? Use the ${a(OT, "overtime calculator")}.` },
  "salary-slip-format": { [OT]: `Overtime appears as its own line, which the ${a(OT, "overtime calculator")} helps you work out.` },
  "full-and-final-settlement-india": { [BONUS]: `Pending statutory bonus can be estimated with the ${a(BONUS, "bonus calculator")}.` },
  "labour-codes-hr-checklist-small-business": { [BONUS]: `Check statutory bonus with the ${a(BONUS, "bonus calculator")}, and ESI with the ${a(ESI, "ESI calculator")}.` },
};

const slugs = Object.keys(FRAG);
const { rows } = await c.query("select slug, content from posts where published and slug = any($1)", [slugs]);
const bySlug = new Map(rows.map((r) => [r.slug, r.content]));

await c.query("begin");
try {
  for (const slug of slugs) {
    const html = bySlug.get(slug);
    if (html == null) { console.log("MISSING", slug); continue; }
    const missing = Object.entries(FRAG[slug]).filter(([href]) => !html.includes(`href="${href}"`));
    if (!missing.length) { console.log(slug.padEnd(44), "already linked"); continue; }
    const next = html.trimEnd() + `\n<p>${missing.map(([, t]) => t).join(" ")}</p>`;
    await c.query("update posts set content=$1, updated_at=now() where slug=$2", [next, slug]);
    console.log(slug.padEnd(44), "add:", missing.map(([h]) => h.split("/").pop()).join(", "));
  }
  await c.query(DRY ? "rollback" : "commit");
  console.log(DRY ? "\nDRY RUN: rolled back" : "\nCOMMITTED");
} catch (e) { await c.query("rollback"); console.error("FAILED, rolled back:", e.message); process.exitCode = 1; }
await c.end();
