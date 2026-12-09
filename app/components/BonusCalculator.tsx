"use client";

import { useState } from "react";
import { calculateBonus, BONUS_ELIGIBILITY, BONUS_FLOOR_CEILING, BONUS_MAX_RATE, BONUS_MIN_RATE } from "../../lib/bonus";
import { formatINR } from "../../lib/gratuity";
import { CalcLayout, HINT, INPUT, LABEL } from "./CalcLayout";

export function BonusCalculator() {
  const [basicDa, setBasicDa] = useState("15000");
  const [minWage, setMinWage] = useState("");
  const [months, setMonths] = useState("12");
  const [ratePct, setRatePct] = useState("8.33");

  const r = calculateBonus({
    basicDa: parseFloat(basicDa) || 0,
    minWage: parseFloat(minWage) || undefined,
    months: parseInt(months) || 0,
    ratePct: parseFloat(ratePct) || BONUS_MIN_RATE,
  });

  return (
    <CalcLayout
      inputs={
        <>
          <div className="ctc-v4-inputs-row">
            <div className="input-group-v3" style={{ flex: 1 }}>
              <label htmlFor="b-basic" style={LABEL}>Monthly Basic + DA (₹) <span style={{ color: "#ef4444" }}>*</span></label>
              <input id="b-basic" type="number" min="0" className="input-box-v3" style={INPUT}
                value={basicDa} onChange={(e) => setBasicDa(e.target.value)} />
              <p style={HINT}>Bonus is for employees with wages up to ₹{formatINR(BONUS_ELIGIBILITY)} a month.</p>
            </div>
            <div className="input-group-v3" style={{ flex: 1 }}>
              <label htmlFor="b-min" style={LABEL}>Applicable minimum wage (₹), optional</label>
              <input id="b-min" type="number" min="0" className="input-box-v3" style={INPUT}
                value={minWage} onChange={(e) => setMinWage(e.target.value)} placeholder="if above ₹7,000" />
              <p style={HINT}>The calculation ceiling is ₹{formatINR(BONUS_FLOOR_CEILING)} or the minimum wage, whichever is higher.</p>
            </div>
          </div>
          <div className="ctc-v4-inputs-row" style={{ marginTop: 16 }}>
            <div className="input-group-v3" style={{ flex: 1 }}>
              <label htmlFor="b-months" style={LABEL}>Months worked in the year</label>
              <input id="b-months" type="number" min="0" max="12" className="input-box-v3" style={INPUT}
                value={months} onChange={(e) => setMonths(e.target.value)} />
            </div>
            <div className="input-group-v3" style={{ flex: 1 }}>
              <label htmlFor="b-rate" style={LABEL}>Bonus rate (%)</label>
              <input id="b-rate" type="number" min={BONUS_MIN_RATE} max={BONUS_MAX_RATE} step="0.01" className="input-box-v3" style={INPUT}
                value={ratePct} onChange={(e) => setRatePct(e.target.value)} />
              <p style={HINT}>Between {BONUS_MIN_RATE}% and {BONUS_MAX_RATE}%.</p>
            </div>
          </div>
        </>
      }
      heroLabel={r.eligible ? "Statutory bonus" : "Bonus under this rule"}
      heroValue={`₹${formatINR(r.amount)}`}
      heroSub="for the year"
      side={[
        { label: "Eligibility", value: r.wages === 0 ? "Enter wages" : r.eligible ? "Eligible" : `Wages above ₹${formatINR(BONUS_ELIGIBILITY)}`, color: r.eligible ? "#059669" : "#b45309" },
        { label: "Wages used", value: `₹${formatINR(r.base)}${r.capped ? " (capped)" : ""}` },
      ]}
      cardA={{
        title: "How It Was Calculated",
        rows: [
          ["Monthly wages", `₹${formatINR(r.wages)}`],
          ["Calculation ceiling", `₹${formatINR(r.ceiling)}`],
          ["Wages used per month", `₹${formatINR(r.base)}`],
          ["Formula", `₹${formatINR(r.base)} × ${r.months} × ${r.ratePct}%`],
        ],
      }}
      cardB={{
        title: "Rules Applied",
        rows: [
          ["Eligibility limit", `₹${formatINR(BONUS_ELIGIBILITY)} a month`],
          ["Rate band", `${BONUS_MIN_RATE}% to ${BONUS_MAX_RATE}%`],
          ["Months counted", String(r.months)],
          ["Bonus per month", `₹${formatINR(r.months ? r.amount / r.months : 0)}`],
        ],
      }}
      footerTitle="Estimated annual bonus"
      footerSub="Wages used × months × bonus rate"
      footerValue={`₹${formatINR(r.amount)}`}
      note="This is an estimate. Figures come from compliance sources checked on 5 December 2026 (the Code on Wages, 2019 replaced the Payment of Bonus Act from 21 November 2025). States can notify their own minimum wage and thresholds, and the rate depends on the employer's allocable surplus and any agreement, so confirm before paying."
    />
  );
}
