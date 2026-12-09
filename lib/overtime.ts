// Overtime pay, used by the overtime calculator and its ready reckoner.
//
// - Code on Wages, 2019 (section 14): overtime is paid at twice the rate of wages.
// - Hourly rate = monthly wages / (days in the pay month x normal hours a day).
//   The divisor is not fixed by the Code; 26 days x 8 hours is the common default
//   and the page lets the user change it.
// - Wages = Basic + DA, or half of total pay if that is higher (the 50% rule, shared
//   with lib/gratuity.ts).

import { gratuityWages } from "./gratuity";

export type OvertimeInput = {
  basicDa: number;
  totalPay?: number;
  days: number; // divisor: days in the pay month
  hoursPerDay: number; // normal working hours a day
  overtimeHours: number;
  multiplier: number; // 2 = twice the normal rate
};

export function calculateOvertime(input: OvertimeInput) {
  const { wages, ruleApplied } = gratuityWages(Math.max(input.basicDa || 0, 0), input.totalPay);
  const days = Math.max(input.days || 0, 1);
  const hoursPerDay = Math.max(input.hoursPerDay || 0, 1);
  const hours = Math.max(input.overtimeHours || 0, 0);
  const multiplier = Math.max(input.multiplier || 0, 1);
  const hourly = wages / (days * hoursPerDay);
  const overtimeRate = hourly * multiplier;
  return { wages, ruleApplied, days, hoursPerDay, hours, multiplier, hourly, overtimeRate, amount: Math.round(overtimeRate * hours) };
}
