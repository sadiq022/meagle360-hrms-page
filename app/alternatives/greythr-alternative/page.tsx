import type { Metadata } from "next";
import { AlternativeView } from "../../components/AlternativeView";

const TITLE = "greytHR Alternatives in India (2026): Compare Price & Fit";
const DESCRIPTION =
  "Compare greytHR alternatives in India: published plan prices, add-ons, cost by team size, and when Meagle 360's flat ₹149 per user is cheaper. Checked Nov 2026.";
const PATH = "/alternatives/greythr-alternative";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH, type: "website" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

// greytHR prices are published on greytHR's own pricing page (checked 29 Nov 2026):
// Essential Rs 2,495 and Growth Rs 4,495 a month, each covering up to 50 employees, then
// Rs 45 / Rs 85 for every extra employee. Costs below are before GST and add-ons.
const MEAGLE = 149;
const rupee = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;
const essential = (n: number) => 2495 + Math.max(n - 50, 0) * 45;
const growth = (n: number) => 4495 + Math.max(n - 50, 0) * 85;
const SIZES = [10, 16, 17, 50, 100, 200];

const FAQS = [
  {
    q: "Is Meagle 360 cheaper than greytHR?",
    a: "It depends on headcount and modules. greytHR Essential is ₹2,495 a month for up to 50 employees, so Meagle 360 costs less up to 16 employees (16 × ₹149 = ₹2,384). From 17 employees, greytHR Essential costs less if payroll, leave and self-service are all you need. As you add modules the gap closes: 50 employees on greytHR Growth with performance and expense add-ons is about ₹7,995 to ₹8,495 a month, against ₹7,450 on Meagle 360.",
  },
  {
    q: "Does greytHR have a free plan?",
    a: "greytHR's main pricing page does not list a free plan. It offers a 7-day free trial. Some third-party listings mention a free Starter plan for very small teams, usually quoted as up to 25 employees, but sources disagree, so ask greytHR directly if you are counting on it.",
  },
  {
    q: "What do greytHR's add-ons cost?",
    a: "On greytHR's pricing page, expense management is ₹35 per user a month, timesheets ₹35 on Growth, performance management ₹35 to ₹45 per user on Growth, GPS live tracking ₹140 per user, and Recruit ₹2,500 per recruiter. Premium includes performance and timesheets and is priced on request.",
  },
  {
    q: "Does Meagle 360 have the same modules as greytHR?",
    a: "Meagle 360 includes attendance, leave, payroll with PF, ESI and TDS, shifts, expenses and employee self-service in one price. greytHR includes payroll, leave and self-service in every plan and sells others as add-ons. Compare the exact modules you need on each vendor's site.",
  },
  {
    q: "How long does switching to Meagle 360 take?",
    a: "Most teams are onboarded, including their existing employee and payroll data, within 3 to 5 business days.",
  },
  {
    q: "Does Meagle 360 have a mobile app?",
    a: "No. Meagle 360 does not have a native mobile app. It runs in the browser on your phone, with nothing to install. If a native app is a must-have, check each vendor's current app before you choose.",
  },
];

export default function GreytHRAlternativePage() {
  return (
    <AlternativeView
      path={PATH}
      breadcrumbName="greytHR Alternative"
      h1="greytHR Alternatives in India: Compare Price, Add-ons and Fit"
      intro="greytHR publishes its prices, so you can compare exactly. Here is what it costs by team size, and when a flat per-user HRMS wins."
      lastChecked="greytHR prices last checked 29 November 2026 on greytHR's own pricing page."
      reasonsTitle="Why teams compare greytHR with alternatives"
      reasons={[
        "The base fee covers 50 employees whatever your headcount, so a 20-person team pays for 50.",
        "Each extra employee past 50 costs ₹45 on Essential and ₹85 on Growth, and the total grows with headcount.",
        "Performance, timesheets, expenses and recruiting are add-ons on most plans, so the bill depends on which you switch on.",
        "Premium is priced on request, so teams that need it cannot see the price up front.",
      ]}
      compareTitle="Meagle 360 vs greytHR, side by side"
      compareIntro="Both vendors publish prices. greytHR charges a base fee, per-employee charges and add-ons. Meagle 360 charges per user."
      compare={{
        head: ["", "Meagle 360", "greytHR"],
        rows: [
          ["Starting price", "₹149 per user per month, flat", "₹2,495 a month (Essential) or ₹4,495 (Growth)"],
          ["Employees included", "Pay for the users you have", "Up to 50 in the base price"],
          ["Each extra employee", "₹149", "₹45 (Essential) or ₹85 (Growth)"],
          ["Setup fee", "₹0", "None published"],
          ["Modules in the price", "Attendance, leave, payroll, shifts, expenses, self-service", "Payroll, leave and self-service; others are add-ons"],
          ["Free trial", "14 days, no credit card", "7 days"],
        ],
        note: "greytHR figures are from greytHR's own pricing page, checked 29 November 2026. GST treatment is not stated on that page; Meagle 360's price is before 18% GST.",
      }}
      costTitle="What it costs by team size"
      costIntro="Monthly cost before GST and before add-ons, using greytHR's published base prices and per-employee charges."
      cost={{
        head: ["Employees", "greytHR Essential", "greytHR Growth", "Meagle 360"],
        rows: SIZES.map((n) => [String(n), rupee(essential(n)), rupee(growth(n)), rupee(n * MEAGLE)]),
        note: "Add-ons are extra on greytHR. Meagle 360 includes every module in the one price.",
      }}
      verdict={[
        "Meagle 360 costs less up to 16 employees, because you pay only for the people you have. From 17 employees, greytHR Essential is cheaper if payroll, leave and self-service are all you need.",
        "The gap closes once you add modules. Count the add-ons you would actually switch on before you compare totals.",
      ]}
      vendorFitTitle="Who greytHR is the right choice for"
      vendorFit="greytHR suits teams of 17 or more that mainly need payroll, leave and self-service at the lowest published price, and want a long-established payroll product. Its Premium plan covers performance and timesheets without add-ons."
      meagleFit={[
        "Teams of up to 16 employees, who pay less per month",
        "Companies that want attendance, shifts, expenses and payroll in one price, with no add-ons to track",
        "Businesses that want one flat per-user price that does not change as headcount grows",
        "Teams happy to use the product in a browser, on desktop or phone, with no native app",
      ]}
      faqs={FAQS}
      related={[
        { href: "/blog/greythr-pricing-india-2026", label: "greytHR pricing in India: plans, add-ons and real cost" },
        { href: "/blog/keka-vs-greythr-vs-meagle-360", label: "Keka vs greytHR vs Meagle 360" },
        { href: "/alternatives/keka-alternative", label: "Keka alternatives" },
        { href: "/pricing", label: "Meagle 360 pricing" },
        { href: "/features/payroll-software", label: "Payroll software" },
        { href: "/blog/hrms-cost-for-50-employees-india", label: "HRMS cost for 50 employees in India" },
      ]}
    />
  );
}
