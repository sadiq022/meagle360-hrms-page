"use client";

import { useState } from "react";
import { calculateEsi, ESI_CEILING, ESI_CEILING_DISABLED } from "../../lib/esi";
import { formatINR } from "../../lib/gratuity";
import { CalcLayout, HINT, INPUT, LABEL } from "./CalcLayout";

export function EsiCalculator() {
  const [wages, setWages] = useState("18000");
  const [disabled, setDisabled] = useState(false);
  const [dailyWageExempt, setDailyWageExempt] = useState(false);
  const r = calculateEsi({ wages: parseFloat(wages) || 0, disabled, dailyWageExempt });

  return (
    <CalcLayout
      inputs={
        <>
          <div className="input-group-v3">
            <label htmlFor="esi-wages" style={LABEL}>Monthly gross wages (₹) <span style={{ color: "#ef4444" }}>*</span></label>
            <input id="esi-wages" type="number" min="0" className="input-box-v3" style={INPUT}
              value={wages} onChange={(e) => setWages(e.target.value)} placeholder="e.g. 18000" />
            <p style={HINT}>Gross pay for the month. The employer&apos;s own PF and gratuity are not part of ESI wages.</p>
          </div>
          <label className="pricing-calc-gst-toggle" style={{ marginTop: 20, fontSize: "0.9rem", color: "#1e293b" }}>
            <input type="checkbox" checked={disabled} onChange={(e) => setDisabled(e.target.checked)} />
            <span className="pricing-calc-gst-switch" aria-hidden="true" style={{ zoom: 0.9 }}></span>
            Employee with disability (higher ₹{formatINR(ESI_CEILING_DISABLED)} ceiling)
          </label>
          <label className="pricing-calc-gst-toggle" style={{ marginTop: 16, fontSize: "0.9rem", color: "#1e293b" }}>
            <input type="checkbox" checked={dailyWageExempt} onChange={(e) => setDailyWageExempt(e.target.checked)} />
            <span className="pricing-calc-gst-switch" aria-hidden="true" style={{ zoom: 0.9 }}></span>
            Average daily wage is ₹176 or less (no employee share)
          </label>
        </>
      }
      heroLabel="Deducted from the employee"
      heroValue={`₹${formatINR(r.employee)}`}
      heroSub="per month"
      side={[
        { label: "Employer pays", value: `₹${formatINR(r.employer)} per month` },
        { label: "ESI cover", value: r.wages === 0 ? "Enter wages" : r.covered ? "Covered" : `Not covered: above ₹${formatINR(r.ceiling)}`, color: r.covered ? "#059669" : "#b45309" },
      ]}
      cardA={{
        title: "How It Was Calculated",
        rows: [
          ["Monthly wages", `₹${formatINR(r.wages)}`],
          ["Wage ceiling", `₹${formatINR(r.ceiling)}`],
          ["Employee share", "0.75%"],
          ["Employer share", "3.25%"],
        ],
      }}
      cardB={{
        title: "Total ESI Cost",
        rows: [
          ["Employee (0.75%)", `₹${formatINR(r.employee)}`],
          ["Employer (3.25%)", `₹${formatINR(r.employer)}`],
          ["Total per month", `₹${formatINR(r.total)}`],
          ["Total per year", `₹${formatINR(r.annualTotal)}`],
        ],
      }}
      footerTitle="Total ESI going in each month"
      footerSub="Employee 0.75% + employer 3.25% of wages"
      footerValue={`₹${formatINR(r.total)}`}
      note={`This is an estimate. ESI applies when monthly wages are up to ₹${formatINR(ESI_CEILING)} (₹${formatINR(ESI_CEILING_DISABLED)} for a person with disability). Amounts are rounded up to the next rupee. Rates and ceilings are taken from sources checked on 5 December 2026, so confirm them on the ESIC website before filing.`}
    />
  );
}
