import type { Metadata } from "next";
import { AlternativeView } from "../../components/AlternativeView";

const TITLE = "Keka Alternatives in India (2026): Compare Price & Fit";
const DESCRIPTION =
  "Compare Keka alternatives in India: what Keka reportedly costs, what the setup fee adds, and when Meagle 360's flat ₹149 per user is cheaper. Checked Nov 2026.";
const PATH = "/alternatives/keka-alternative";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH, type: "website" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

// Keka does not publish plan prices. The Foundation figure and the per-employee charge
// beyond 100 are third-party reported (see /blog/keka-pricing-india-2026); the setup fee
// amount is an estimate. Meagle 360: flat Rs 149 per user a month, 18% GST on top.
const MEAGLE = 149;
const GST = 1.18;
const rupee = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;
const kekaMonthly = (n: number) => ((9999 + Math.max(n - 100, 0) * 90) * GST) + 20000 / 12;
const SIZES = [25, 50, 75, 100, 200];

const FAQS = [
  {
    q: "Is Meagle 360 cheaper than Keka?",
    a: `For smaller teams, yes. Using the Foundation price reported by third-party trackers (₹9,999 a month for up to 100 employees), plus 18% GST and an estimated setup fee spread over a year, Keka comes to about ${rupee(kekaMonthly(50))} a month for 50 employees. Meagle 360 at ₹149 per user plus GST is ${rupee(50 * MEAGLE * GST)}. The two cross at around 76 employees: above that, Keka's Foundation plan costs less, if it has the modules you need.`,
  },
  {
    q: "Does Keka publish its prices?",
    a: "No. Keka's pricing page lists its plans (Foundation, Strength and Growth) but does not show prices, so the figures on this page come from third-party pricing trackers and may be out of date. Ask Keka for a written quote before you compare.",
  },
  {
    q: "Does Keka charge a setup fee?",
    a: "Keka's own FAQ says a nominal setup fee applies to cover onboarding, without giving an amount. Public estimates put it at around ₹20,000. Meagle 360 has no setup or implementation fee.",
  },
  {
    q: "How long does switching to Meagle 360 take?",
    a: "Most teams are onboarded, including their existing employee data, within 3 to 5 business days. For Keka's timeline, ask Keka for a written implementation plan.",
  },
  {
    q: "Does Meagle 360 have a mobile app?",
    a: "No. Meagle 360 does not have a native mobile app. It runs in the browser on your phone, with nothing to install. If a native app is a must-have for your team, check each vendor's current app before you choose.",
  },
  {
    q: "Is there a free trial?",
    a: "Yes. Meagle 360 offers a 14-day free trial with full access to every module and no credit card. Keka's pricing page also lists a free trial for each plan.",
  },
];

export default function KekaAlternativePage() {
  return (
    <AlternativeView
      path={PATH}
      breadcrumbName="Keka Alternative"
      h1="Keka Alternatives in India: Compare Price, Setup and Fit"
      intro="An honest look at what Keka costs, what changes with your team size, and when a flat per-user HRMS is the cheaper choice."
      lastChecked="Vendor facts last checked 29 November 2026."
      reasonsTitle="Why teams look at Keka alternatives"
      reasons={[
        "Prices are not shown on Keka's website. The plans are listed, but you need a quote, so third-party trackers are where most buyers find a number.",
        "A flat base fee bundles up to 100 employees (as reported), so a 15-person team pays the same as a 95-person team.",
        "A setup fee applies on top, per Keka's own FAQ, and the amount is not published.",
        "Three tiers (Foundation, Strength, Growth) put some features behind a higher plan, and hiring and project timesheets are sold as separate products.",
      ]}
      compareTitle="Meagle 360 vs Keka, side by side"
      compareIntro="Keka uses a base fee plus headcount. Meagle 360 charges per user. Keka figures are third-party reported."
      compare={{
        head: ["", "Meagle 360", "Keka"],
        rows: [
          ["Starting price", "₹149 per user per month, flat", "Not published. Reported: ≈₹9,999 a month (Foundation)"],
          ["Employees covered", "Pay for the users you have", "Reported: base fee covers up to 100 employees"],
          ["Beyond 100 employees", "Same ₹149 per user", "Reported: ≈₹90 per extra employee on Foundation"],
          ["Setup fee", "₹0", "Applies per Keka's FAQ; amount not published"],
          ["Plans", "One plan, every module", "Foundation, Strength and Growth"],
          ["GST", "18% on top", "On top (reported)"],
          ["Free trial", "14 days, no credit card", "Listed on each plan"],
        ],
        note: "Keka figures are reported by third-party trackers (August 2026). Confirm with Keka before you budget.",
      }}
      costTitle="What it costs by team size"
      costIntro="Monthly cost with GST. Keka uses the reported Foundation price plus an estimated ₹20,000 setup fee spread over 12 months."
      cost={{
        head: ["Employees", "Keka Foundation (reported)", "Meagle 360"],
        rows: SIZES.map((n) => [String(n), rupee(kekaMonthly(n)), rupee(n * MEAGLE * GST)]),
        note: "Estimates, not quotes. Keka Strength and Growth cost more, and Meagle 360 includes every module in the one price.",
      }}
      verdict={[
        "On these figures Meagle 360 costs less for teams below about 76 employees, because you pay only for the people you have. Above that, Keka's Foundation plan is cheaper if its modules cover what you need.",
        "Price is not the only difference. Check which modules you need in each plan before you decide.",
      ]}
      vendorFitTitle="Who Keka is the right choice for"
      vendorFit="Keka suits established businesses with 100 or more employees that will use most of the bundled seats and want a vendor with a long track record. Its Growth plan adds built-in performance management and business reviews, per Keka's pricing page."
      meagleFit={[
        "Teams of 10 to 75 employees that have outgrown spreadsheets",
        "Companies that want a published price and no setup fee",
        "Businesses that want attendance, leave, payroll, shifts and expenses in one plan",
        "Teams happy to use the product in a browser, on desktop or phone, with no native app",
      ]}
      faqs={FAQS}
      related={[
        { href: "/blog/keka-pricing-india-2026", label: "Keka pricing in India: what you actually pay" },
        { href: "/blog/keka-vs-greythr-vs-meagle-360", label: "Keka vs greytHR vs Meagle 360" },
        { href: "/alternatives/greythr-alternative", label: "greytHR alternatives" },
        { href: "/pricing", label: "Meagle 360 pricing" },
        { href: "/features/payroll-software", label: "Payroll software" },
        { href: "/blog/hrms-cost-for-50-employees-india", label: "HRMS cost for 50 employees in India" },
      ]}
    />
  );
}
