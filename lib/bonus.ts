// Statutory bonus under the Code on Wages, 2019 (Chapter IV, replaces the Payment of
// Bonus Act, 1965), used by the bonus calculator and its ready reckoner.
//
// - Rate: at least 8.33% and at most 20% of wages.
// - Eligibility: monthly wages up to Rs 21,000.
// - Calculation ceiling: Rs 7,000 a month or the applicable minimum wage, whichever is higher.
// - Bonus = min(monthly wages, calculation ceiling) x months x rate.
// Figures come from compliance sites citing S.O. 4711(E) and S.O. 4710(E) (25 Aug 2026);
// the gazette text was not read. States may notify their own figures.

export const BONUS_ELIGIBILITY = 21000;
export const BONUS_FLOOR_CEILING = 7000;
export const BONUS_MIN_RATE = 8.33;
export const BONUS_MAX_RATE = 20;

export type BonusInput = { basicDa: number; minWage?: number; months: number; ratePct: number };

export function calculateBonus(input: BonusInput) {
  const wages = Math.max(input.basicDa || 0, 0);
  const months = Math.min(Math.max(Math.floor(input.months || 0), 0), 12);
  const ratePct = Math.min(Math.max(input.ratePct || 0, BONUS_MIN_RATE), BONUS_MAX_RATE);
  const ceiling = Math.max(BONUS_FLOOR_CEILING, input.minWage || 0);
  const base = Math.min(wages, ceiling);
  const eligible = wages > 0 && wages <= BONUS_ELIGIBILITY;
  const amount = eligible ? Math.round((base * months * ratePct) / 100) : 0;
  return { wages, months, ratePct, ceiling, base, eligible, amount, capped: wages > ceiling };
}
