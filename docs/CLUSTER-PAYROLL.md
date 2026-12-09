# Payroll cluster (cluster 1 of 3)

Created: 3 Dec 2026 · Part of `docs/SEO-PLAN-10K.md`

**Model:** one pillar page (the commercial landing page) + spokes (calculators, guides, comparisons). Every spoke links to the pillar; the pillar links to every spoke. Spokes also link to each other where it helps the reader.

**Pillar:** `/features/payroll-software` (existing page, not a new URL, so we do not split rankings). The hub block "Payroll toolkit" under the capabilities lists all spokes. Data lives in `lib/features-data.ts` under `cluster`.

**Baseline (GSC, 28 days to 3 Dec):** pillar 19 impressions at position 30.9. Payroll spokes together about 3,300 impressions, most at 0% CTR. The pillar is the weak link, which is why linking spokes to it comes first.

## Spokes: status

| Spoke | Type | Status |
|---|---|---|
| PF calculator `/tools/pf-calculator` | calculator | [x] built 3 Dec |
| CTC to in-hand calculator | calculator | [x] live |
| Gratuity calculator | calculator | [x] live |
| Payslip generator | tool | [x] live |
| How to run payroll in India | guide | [x] live, pillar link added |
| PF calculation in India | guide | [x] live, **needs ceiling fix** (script ready) |
| What is PF in salary | guide | [x] live, **needs ceiling fix** (script ready) |
| Salary structure for small companies | guide | [x] live, **needs ceiling fix** (script ready) |
| Salary slip format, payroll errors, CTC vs in-hand, gross vs net, full and final | guides | [x] live, links to add (script ready) |
| Income tax on salary, bonus vs incentive, transport / shift / fuel allowance, perquisites | guides | [x] live, links to add (script ready) |
| Payroll software pricing, payroll software for small business | commercial | [x] live |
| ESI calculator `/tools/esi-calculator` | calculator | [x] built 9 Dec |
| Bonus calculator `/tools/bonus-calculator` | calculator | [x] built 9 Dec (figures from compliance sites, gazette not read) |
| Overtime calculator `/tools/overtime-calculator` | calculator | [x] built 9 Dec |
| Professional tax calculator (state slabs) | calculator | [ ] later |
| Payroll compliance calendar (PF, ESI, TDS, PT due dates) | guide | [ ] next |
| Salary sheet / payroll register Excel template | template | [ ] next |
| RazorpayX Payroll pricing | comparison | [ ] needs cover image |

## Facts we depend on (re-check before relying on them)

- EPF wage ceiling: ₹25,000/month from 17 Sep 2026 (S.O. 5109(E)); ₹15,000 before. Source seen: one law-firm paper plus several news and CA summaries; the gazette itself was not read. **Not confirmed:** whether the EPS and EDLI ceilings moved too, how September 2026 is treated, and the EDLI and admin charge figures. The PF calculator therefore shows employee 12% and employer 12% in total, with no EPS split.
- ESI: employee 0.75%, employer 3.25%, wage ceiling ₹21,000 (ESIC site, effective 1 Jul 2019). Used by the ESI calculator (checked 5 Dec 2026).

## Pending DB step (do after the code is deployed)

Script: `scripts/payroll-cluster-db.mjs` (run from the repo root: `node scripts/payroll-cluster-db.mjs --dry`, then without `--dry`) (dry run passed on 3 Dec). It fixes the ceiling in 3 posts and adds pillar / PF-calculator links to 17 spokes. It must run only after the PF calculator page is live, otherwise the posts link to a 404.

## Update 9 Dec 2026

**Done this round:** ESI, bonus and overtime calculators (shared layout in `app/components/CalcLayout.tsx` and `CalcPageShell.tsx`); `/alternatives/keka-alternative` and `/alternatives/greythr-alternative` rewritten (shared `AlternativeView.tsx`).

**Facts used (sources checked 5 Dec 2026, gazette text not read):**
- ESI: 0.75% employee, 3.25% employer, ceiling ₹21,000 (₹25,000 for disability), reported re-notified under the Social Security Code from 21 Nov 2026 (S.O. 6339(E)); employee share exempt at average daily wage ₹176 or less.
- Bonus: 8.33% to 20%; eligibility ₹21,000; calculation ceiling ₹7,000 or minimum wage if higher; cited as S.O. 4711(E) and 4710(E), 25 Aug 2026. States may notify their own figures.
- Overtime: twice the rate of wages (Code on Wages, section 14). The days divisor is not fixed by the Code, so the calculator lets the user set it.

**Alternatives pages:** the old pages showed Keka figures as Keka's own published pricing, "6-10 weeks to go live" and "greytHR shift management: Limited", and used two comparison images carrying competitor logos and unverified claims. The rewrite uses only the facts in the pricing posts, labels Keka figures as reported, and states the honest crossover: Meagle 360 is cheaper up to about 76 employees against Keka Foundation, and up to 16 employees against greytHR Essential. The images `public/keka-pricing.webp` and `public/greythr-pricing.webp` are no longer used and can be deleted.

**Template pages (diagnosis):** 25 pages, 6,296 impressions and 31 clicks in 28 days (0.5% CTR), mostly at position 15 to 46. `appointment-letter` and `show-cause-notice` slid from about position 8 to 17-28 after mid-Nov. The 8 Nov commit only changed the title-suffix rule, so the likely cause is SERP competition. Most template pages have about 250 words of content. Next: thicken the pages sitting at position 10-25 (show-cause-notice, appointment-letter, increment-letter, relieving letter, interview evaluation form, leave policy, attendance policy).

**Pending DB step (after deploy):** run `node scripts/payroll-cluster-links-2.mjs --dry`, then the same command without `--dry`. It links the ESI, bonus and overtime calculators from 10 related posts. Do not run it before the calculator pages are live, or the posts link to a 404.

**Still open:** payroll compliance calendar post, salary sheet / payroll register Excel template, RazorpayX Payroll pricing post (needs a cover image), HRA and leave encashment calculators.
