// ESI (Employees' State Insurance) contribution, used by the ESI calculator tool
// and its ready reckoner, so both always agree.
//
// - Employee 0.75% and employer 3.25% of wages (ESIC site, in force since 1 Jul 2019).
// - Coverage ceiling: Rs 21,000 a month (Rs 25,000 for a person with disability),
//   reported as re-notified under the Code on Social Security from 21 Nov 2026.
//   Source gazette (S.O. 6339(E)) was not read; sources checked on 5 Dec 2026.
// - An employee with an average daily wage of Rs 176 or less does not pay the
//   employee share; the employer still pays 3.25%. The page uses a checkbox for
//   this instead of guessing a days-per-month divisor.
// - Amounts are rounded up to the next rupee.

export const ESI_EMPLOYEE_RATE = 0.0075;
export const ESI_EMPLOYER_RATE = 0.0325;
export const ESI_CEILING = 21000;
export const ESI_CEILING_DISABLED = 25000;

export type EsiInput = { wages: number; disabled?: boolean; dailyWageExempt?: boolean };

export function calculateEsi(input: EsiInput) {
  const wages = Math.max(input.wages || 0, 0);
  const ceiling = input.disabled ? ESI_CEILING_DISABLED : ESI_CEILING;
  const covered = wages > 0 && wages <= ceiling;
  const employee = covered && !input.dailyWageExempt ? Math.ceil(wages * ESI_EMPLOYEE_RATE) : 0;
  const employer = covered ? Math.ceil(wages * ESI_EMPLOYER_RATE) : 0;
  return { wages, ceiling, covered, employee, employer, total: employee + employer, annualTotal: (employee + employer) * 12 };
}
