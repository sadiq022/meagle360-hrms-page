"use client";

import { useState } from "react";
import { calculateOvertime } from "../../lib/overtime";
import { formatINR } from "../../lib/gratuity";
import { CalcLayout, HINT, INPUT, LABEL } from "./CalcLayout";

export function OvertimeCalculator() {
  const [basicDa, setBasicDa] = useState("20800");
  const [totalPay, setTotalPay] = useState("");
  const [hours, setHours] = useState("10");
  const [days, setDays] = useState("26");
  const [hoursPerDay, setHoursPerDay] = useState("8");
  const [multiplier, setMultiplier] = useState("2");

  const r = calculateOvertime({
    basicDa: parseFloat(basicDa) || 0,
    totalPay: parseFloat(totalPay) || undefined,
    overtimeHours: parseFloat(hours) || 0,
    days: parseFloat(days) || 26,
    hoursPerDay: parseFloat(hoursPerDay) || 8,
    multiplier: parseFloat(multiplier) || 2,
  });
  const rupee = (n: number) => `₹${n.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

  return (
    <CalcLayout
      inputs={
        <>
          <div className="ctc-v4-inputs-row">
            <div className="input-group-v3" style={{ flex: 1 }}>
              <label htmlFor="ot-basic" style={LABEL}>Monthly Basic + DA (₹) <span style={{ color: "#ef4444" }}>*</span></label>
              <input id="ot-basic" type="number" min="0" className="input-box-v3" style={INPUT}
                value={basicDa} onChange={(e) => setBasicDa(e.target.value)} />
            </div>
            <div className="input-group-v3" style={{ flex: 1 }}>
              <label htmlFor="ot-total" style={LABEL}>Total monthly salary (₹), optional</label>
              <input id="ot-total" type="number" min="0" className="input-box-v3" style={INPUT}
                value={totalPay} onChange={(e) => setTotalPay(e.target.value)} placeholder="for the 50% rule" />
            </div>
          </div>
          <div className="ctc-v4-inputs-row" style={{ marginTop: 16 }}>
            <div className="input-group-v3" style={{ flex: 1 }}>
              <label htmlFor="ot-hours" style={LABEL}>Overtime hours in the month</label>
              <input id="ot-hours" type="number" min="0" step="0.5" className="input-box-v3" style={INPUT}
                value={hours} onChange={(e) => setHours(e.target.value)} />
            </div>
            <div className="input-group-v3" style={{ flex: 1 }}>
              <label htmlFor="ot-mult" style={LABEL}>Overtime rate (× normal)</label>
              <input id="ot-mult" type="number" min="1" step="0.25" className="input-box-v3" style={INPUT}
                value={multiplier} onChange={(e) => setMultiplier(e.target.value)} />
            </div>
          </div>
          <div className="ctc-v4-inputs-row" style={{ marginTop: 16 }}>
            <div className="input-group-v3" style={{ flex: 1 }}>
              <label htmlFor="ot-days" style={LABEL}>Days in pay month</label>
              <input id="ot-days" type="number" min="1" max="31" className="input-box-v3" style={INPUT}
                value={days} onChange={(e) => setDays(e.target.value)} />
            </div>
            <div className="input-group-v3" style={{ flex: 1 }}>
              <label htmlFor="ot-hpd" style={LABEL}>Normal hours a day</label>
              <input id="ot-hpd" type="number" min="1" max="12" className="input-box-v3" style={INPUT}
                value={hoursPerDay} onChange={(e) => setHoursPerDay(e.target.value)} />
            </div>
          </div>
          <p style={HINT}>The Code on Wages sets overtime at twice the normal rate. The days divisor is not fixed by the Code, so use your state rule or company policy (26 is common).</p>
        </>
      }
      heroLabel="Overtime pay"
      heroValue={`₹${formatINR(r.amount)}`}
      heroSub={`for ${r.hours} hours`}
      side={[
        { label: "Normal hourly rate", value: rupee(r.hourly) },
        { label: "Overtime hourly rate", value: rupee(r.overtimeRate) },
      ]}
      cardA={{
        title: "How It Was Calculated",
        rows: [
          ["Wages used per month", `₹${formatINR(r.wages)}`],
          ["50% wage rule", r.ruleApplied ? "Applied (half of total pay)" : "Not applied"],
          ["Hours in a month", `${r.days} × ${r.hoursPerDay} = ${r.days * r.hoursPerDay}`],
          ["Normal hourly rate", rupee(r.hourly)],
        ],
      }}
      cardB={{
        title: "Overtime Pay",
        rows: [
          ["Overtime rate", `${r.multiplier}× normal`],
          ["Rate per overtime hour", rupee(r.overtimeRate)],
          ["Overtime hours", String(r.hours)],
          ["Overtime pay", `₹${formatINR(r.amount)}`],
        ],
      }}
      footerTitle="Overtime payable this month"
      footerSub="Overtime hours × normal hourly rate × overtime multiplier"
      footerValue={`₹${formatINR(r.amount)}`}
      note="This is an estimate. Overtime is paid in addition to normal wages. How part-hours are rounded and which allowances count toward the hourly rate can depend on your state rules and employment contract."
    />
  );
}
