# Meagle 360 — SEO Plan: 10,000 impressions/day at 2% CTR

Created: 2 Dec 2026 · Owner: Sadiq · Tracking: `node scripts/gsc-report.mjs meagle360-seo-0db218e811b0.json`

Legend: **[Me]** = Claude does it · **[You]** = you do it (needs your login, images or decision) · `[ ]` open · `[x]` done

---

## 0. The target, and the honest timeline

| | Now (28 days to 1 Dec) | Target |
|---|---|---|
| Impressions / day | 1,444 | **10,000** |
| CTR | 0.89% | **2.0%** |
| Clicks / day | 12.8 | **200** |

**10k impressions at 2% CTR by 15 Dec is not reachable.** Google needs 1–4 weeks just to index and rank a new page, and a new page usually starts at position 30+, where it gets impressions but almost no clicks. Ranking higher is slow, and no honest method speeds it up. What we *can* do is finish all the build work fast and then let the rankings catch up.

| Checkpoint | Impressions/day | CTR | Clicks/day | Status |
|---|---|---|---|---|
| **15 Dec** (realistic estimate) | 2,000 – 3,000 | ~1.0% | 20 – 30 | Estimate, not a promise |
| 15 Jan | 2,500 – 4,000 | 1.2% | 30 – 50 | |
| 1 Mar | 5,000 | 1.6% | 80 | |
| **1 Jun** | **10,000** | **2.0%** | **200** | Goal. Needs backlinks (Section 7) |

The biggest unknown is **backlinks**. Without them positions plateau, whatever we publish.

---

## 1. Baseline (GSC, 4 Nov – 1 Dec 2026)

- 40,441 impressions · 359 clicks · 0.89% CTR · 2,746 different queries · 93 pages with impressions
- **40% of impressions come from two pages**: `hris-systems-examples-list` (7,327) and `sandwich-leave-policy-india` (3,863). Both sit at position 9–11 but get 0.03% and 0.08% CTR. These are "meaning/list" queries that Google answers on the results page itself, so titles cannot fix them.
- **CTR is only 1.2–1.5% even at position 1–5.** Our top positions are on queries nobody clicks. To reach 2% overall, the query mix must shift to pricing, comparison, calculators, templates and brand terms.
- Position buckets: 1–3 = 5% of impressions · 4–5 = 2% · 6–10 = 19% · 11–20 = 12% · 21–50 = 12% · 51+ = 7%
- Brand queries ("meagle"): only 498 impressions, but 4.6% CTR.
- One page gives 57% of clicks: `free-employee-database-template`. **Do not touch it.**

---

## 2. How we get there (three levers)

1. **Fix CTR where it is cheap**: pricing, comparison and alternatives pages (low volume each, but 5–10% CTR at position 1–5), rich results, and brand search.
2. **Add impressions with new pages**: about 10–12 pages a week. We need roughly 250 ranking pages for 10k/day; today 93 get impressions.
3. **Backlinks**: directories, guest posts, calculator shares. Without these, 1 and 2 stall.

---

## 3. Phase 0: Today (2 Dec)

Do these in order. Total: about a day.

### 3.1 Ship what is already built
- [ ] **[You]** Commit and push pending files:
  ```
  cd "d:/Nexa Solutions/meagle360-hrms-page"
  git add app/pricing/page.tsx app/about/page.tsx lib/listings.ts docs/SEO-PLAN-10K.md scripts/gsc-report.mjs
  git commit -m "Pricing page: Keka figures marked as reported; LinkedIn in sameAs; About says Aligarh; SEO plan"
  git push origin main
  ```
- [ ] **[You]** Search Console → URL Inspection → *Request indexing* for `https://www.meagle360.com/industries/hospitality` (Google does not know it yet).
- [ ] **[You]** Search Console → Sitemaps → resubmit `sitemap.xml`.

### 3.2 Build today
| # | Task | Who | Files / notes | Needs from you |
|---|---|---|---|---|
| 1 | Rewrite `/alternatives/keka-alternative` (position 70) | [Me] | Add comparison table, FAQs, links to Keka and greytHR pricing posts | – |
| 2 | Rewrite `/alternatives/greythr-alternative` (position 53) | [Me] | Same structure | – |
| 3 | Leave encashment calculator | [Me] | `app/tools/leave-encashment-calculator/`, `lib/leave-encashment.ts`, component, header + footer + sitemap | – |
| 4 | HRA exemption calculator | [Me] | `app/tools/hra-calculator/`, same pattern | – |
| 5 | HROne pricing post (draft) | [Me] | Supabase draft, `published=false`; official-site facts only | Cover image |
| 6 | Directory listings | [You] | hrsoftware.in, Techjockey, SoftwareSuggest | Send me the URLs when live |
| 7 | Share LinkedIn post with the gratuity calculator | [You] | From the Meagle 360 company page | – |

Cover image spec (blogs): **16:9, 1672×941 webp**, no prices, and no competitor logos or wordmarks.

### 3.3 End of day
- [ ] **[Me]** `npx next build` passes, `npx tsc --noEmit` passes, mobile and desktop screenshots checked.
- [ ] **[You]** Commit and push.

---

## 4. Phase 1: 3 – 15 Dec (build sprint)

About 10–12 pages in 13 days. Each day: build, check, hand over files for commit.

| Date | Build | Who |
|---|---|---|
| Wed 3 Dec | PF calculator · Zimyo pricing post (draft) · Zoho People alternatives page | Me (+ your cover image) |
| Thu 4 Dec | Bonus calculator · RazorpayX Payroll pricing post (draft) · HROne alternatives page | Me (+ cover image) |
| Fri 5 Dec | "Best payroll software for small business India 2026" list · Kredily pricing post (draft) | Me (+ cover image) |
| Sat 6 Dec | "Best attendance management software India 2026" list · publish all pricing drafts that have covers | Me / You |
| Sun 7 Dec | Zimyo and Darwinbox alternatives pages · request indexing for all new URLs (max ~10 a day) | Me / You |
| **Mon 8 Dec** | **GSC checkpoint #1** (Section 8). Adjust the plan from real data | Me |
| Tue 9 Dec | HR templates: improve top 5 (exit-interview-form, attendance-sheet, performance-appraisal-form, employee-handbook, candidate-tracker) | Me |
| Wed 10 Dec | Keka pricing CTR check; test a new title if still ~0 · "Best leave management software India 2026" list | Me |
| Thu 11 Dec | Notice-period calculator · overtime calculator | Me |
| Fri 12 Dec | Add the 18 missing keyword phrases to feature pages (Section 6.4) | Me |
| Sat 13 Dec | Internal-linking pass on every new page (links in and out) | Me |
| Sun 14 Dec | Buffer: finish anything late · backlink outreach (2 emails) | You |
| **Mon 15 Dec** | **GSC checkpoint #2**: compare against Section 0 and write the report | Me |

Request-indexing limit: about 10 URLs a day per property. Queue the rest for the next day.

---

## 5. Phase 2 and 3: 16 Dec – 1 Jun

Keep the same weekly rhythm: **10–12 new pages a week**, one checkpoint every Monday, and one backlink task every week.

| Period | Focus |
|---|---|
| 16 Dec – 15 Jan | Finish the inventory in Section 6. Push pages at position 11–20 up with better content and internal links |
| 16 Jan – 1 Mar | Industry sub-pages (e.g. "attendance software for factories"), state-wise professional tax pages (real content per state, not copies), more templates |
| 1 Mar – 1 Jun | Refresh the pages that plateaued, double down on the page types that got clicks, keep adding backlinks |

---

## 6. Page inventory

Search volumes are **not verified** (the keyword tool has no credits). Rank pages by what GSC shows after 8 Dec.

### 6.1 Calculators (high intent, tool pages earn links)
| Calculator | Status |
|---|---|
| Gratuity | [x] live |
| CTC to in-hand | [x] live |
| Leave encashment | [ ] today |
| HRA exemption | [ ] today |
| PF (EPF) | [ ] 3 Dec |
| Bonus | [ ] 4 Dec |
| Notice period | [ ] 11 Dec |
| Overtime | [ ] 11 Dec |
| ESI | [ ] later |
| Professional tax | [ ] later |

### 6.2 Pricing posts (each verified against the vendor's own site, with a "Last checked" date)
| Vendor | Status |
|---|---|
| greytHR, Darwinbox, Keka, Zoho People | [x] live |
| HROne | [ ] today (draft) |
| Zimyo | [ ] 3 Dec |
| RazorpayX Payroll | [ ] 4 Dec |
| Kredily | [ ] 5 Dec |

### 6.3 Alternatives pages
Existing: Keka, greytHR (rewrite today). New: Zoho People, HROne, Zimyo, Darwinbox, Kredily, RazorpayX Payroll.

### 6.4 Keyword phrases still missing from the site
human resource payroll software · talent acquisition software · staff appraisal system · and 15 others from the keyword file. List them with `node` against the keyword CSV before 12 Dec.

### 6.5 "Best X software India 2026" lists
Payroll (small business) · attendance · leave · HR software for small business · startups · manufacturing.

### 6.6 Already built (do not redo)
Industry pages (7), gratuity calculator, 21 blog posts, feature pages, pricing posts above.

---

## 7. Backlinks and brand (your tasks)

| Task | Why | Done |
|---|---|---|
| List on hrsoftware.in | Appears on page 1 for "Top HRMS" searches | [ ] |
| List on Techjockey | Same | [ ] |
| List on SoftwareSuggest | Same | [ ] |
| Ask 3 customers for G2 / Software Advice reviews | Trust, plus brand search | [ ] |
| 1–2 guest posts on HR blogs (link to the calculators) | Real backlinks | [ ] |
| Post each new calculator on the LinkedIn company page | Links and brand | [ ] |
| Google Business Profile (optional) | Brand card on Google | [ ] |

---

## 8. Checkpoints and decision rules

Run every Monday: `node scripts/gsc-report.mjs meagle360-seo-0db218e811b0.json`

| Date | What to read | If it looks like this | Do this |
|---|---|---|---|
| 8 Dec | New pages indexed? Impressions/day | Pages not indexed after 7 days | Re-request indexing, check internal links to them |
| 8 Dec | Industry pages, pricing posts | Position under 20 | Add content and links; keep the page |
| 10 Dec | Keka pricing CTR | Under 1% at position ≤8 | Rewrite title and description |
| 15 Dec | Impressions/day, CTR, clicks/day | Below 2,000 impressions/day | Add more pages; check indexing issues |
| Every Monday | Clicks/day vs the Section 0 table | Two weeks below target | Stop building new page types; fix the weakest type first |

---

## 9. Rules for every page we ship

- Facts only. Pricing and features are checked against the vendor's own site, with a **Last checked** date. Anything from third parties is labelled "reported".
- Do not state specific payroll durations.
- Meagle 360 has **no native mobile app**. It runs in the phone's browser.
- Blogs are English only.
- Cover images: no prices, no competitor logos, 16:9 webp.
- Titles ≤ 60 characters, descriptions ≤ 160.
- Never commit `meagle360-seo-0db218e811b0.json`.
- Claude does not run `git commit` or `git push`. It lists the changed files and the commands, and you run them.
- Database changes (blog edits and publishes) go live immediately.

---

## 10. Appendix: handy commands

```
# build and typecheck
cd "d:/Nexa Solutions/meagle360-hrms-page"
npx tsc --noEmit
npx next build

# weekly GSC report (key file stays in the repo root, gitignored)
node scripts/gsc-report.mjs meagle360-seo-0db218e811b0.json
```
