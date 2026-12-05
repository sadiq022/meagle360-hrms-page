// Provident fund (EPF) contribution, used by the PF calculator tool and the
// ready reckoner on its page, so both always agree.
//
// - Employee and employer each contribute 12% of PF wages.
// - PF wages = Basic + DA (+ retaining allowance). Under the Code on Social
//   Security, 2020 the 50% rule applies, so wages = max(Basic + DA, half of
//   total pay), the same rule used in lib/gratuity.ts.
// - Statutory wage ceiling: Rs 25,000 a month from 17 September 2026
//   (notification S.O. 5109(E)); it was Rs 15,000 before that date.
// - The split of the employer's 12% between EPS and EPF is deliberately NOT
//   calculated: the sources checked on 3 Dec 2026 do not confirm the EPS wage
//   cap under the new ceiling. Only the total employer share is shown.

import { gratuityWages } from "./gratuity";

export const PF_RATE = 0.12;
export const PF_CEILING_NEW = 25000;
export const PF_CEILING_OLD = 15000;

// "new"    = ceiling of Rs 25,000 (from 17 Sep 2026)
// "old"    = ceiling of Rs 15,000 (until 16 Sep 2026)
// "actual" = contribute on full wages (employer and employee agree to go above the ceiling)
export type CeilingMode = "new" | "old" | "actual";

export type PfInput = {
  basicDa: number; // monthly Basic + DA
  totalPay?: number; // optional monthly total pay, for the 50% wage rule
  mode: CeilingMode;
};

export function ceilingFor(mode: CeilingMode): number | null {
  return mode === "new" ? PF_CEILING_NEW : mode === "old" ? PF_CEILING_OLD : null;
}

export function calculatePf(input: PfInput) {
  const basicDa = Math.max(input.basicDa || 0, 0);
  const { wages, ruleApplied } = gratuityWages(basicDa, input.totalPay);
  const ceiling = ceilingFor(input.mode);
  const pfWages = ceiling === null ? wages : Math.min(wages, ceiling);
  const employee = Math.round(pfWages * PF_RATE);
  const employer = Math.round(pfWages * PF_RATE);
  return {
    wages,
    ruleApplied,
    ceiling,
    pfWages,
    capped: ceiling !== null && wages > ceiling,
    employee,
    employer,
    monthlyTotal: employee + employer,
    annualTotal: (employee + employer) * 12,
  };
}
