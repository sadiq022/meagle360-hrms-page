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
| ESI calculator | calculator | [ ] next |
| Bonus calculator | calculator | [ ] next (verify Code on Wages bonus rules first) |
| Overtime calculator | calculator | [ ] next |
| Professional tax calculator (state slabs) | calculator | [ ] later |
| Payroll compliance calendar (PF, ESI, TDS, PT due dates) | guide | [ ] next |
| Salary sheet / payroll register Excel template | template | [ ] next |
| RazorpayX Payroll pricing | comparison | [ ] needs cover image |

## Facts we depend on (re-check before relying on them)

- EPF wage ceiling: ₹25,000/month from 17 Sep 2026 (S.O. 5109(E)); ₹15,000 before. Source seen: one law-firm paper plus several news and CA summaries; the gazette itself was not read. **Not confirmed:** whether the EPS and EDLI ceilings moved too, how September 2026 is treated, and the EDLI and admin charge figures. The PF calculator therefore shows employee 12% and employer 12% in total, with no EPS split.
- ESI: employee 0.75%, employer 3.25%, wage ceiling ₹21,000 (ESIC site, effective 1 Jul 2019). Check again before building the ESI calculator.

## Pending DB step (do after the code is deployed)

Script: `scripts/payroll-cluster-db.mjs` (run from the repo root: `node scripts/payroll-cluster-db.mjs --dry`, then without `--dry`) (dry run passed on 3 Dec). It fixes the ceiling in 3 posts and adds pillar / PF-calculator links to 17 spokes. It must run only after the PF calculator page is live, otherwise the posts link to a 404.
