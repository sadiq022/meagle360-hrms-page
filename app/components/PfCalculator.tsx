"use client";

import { useState } from "react";
import { calculatePf, type CeilingMode } from "../../lib/pf";
import { formatINR } from "../../lib/gratuity";

const LABEL = { fontSize: "0.85rem", fontWeight: 600, color: "#334155" } as const;
const INPUT = { padding: "10px 12px", borderRadius: 6, border: "1px solid #cbd5e1", width: "100%" } as const;
const HINT = { fontSize: "0.78rem", color: "#64748b", marginTop: 6, lineHeight: 1.4 } as const;
const ROW = { fontSize: "0.95rem", padding: "16px 0", borderBottom: "1px dashed #e2e8f0" } as const;
const ROW_LAST = { fontSize: "0.95rem", padding: "16px 0" } as const;

const MODES: { value: CeilingMode; label: string }[] = [
  { value: "new", label: "₹25,000 ceiling (from 17 Sep 2026)" },
  { value: "old", label: "₹15,000 ceiling (until 16 Sep 2026)" },
  { value: "actual", label: "Full wages (above the ceiling, by agreement)" },
];

export function PfCalculator() {
  const [basicDa, setBasicDa] = useState("30000");
  const [totalPay, setTotalPay] = useState("");
  const [mode, setMode] = useState<CeilingMode>("new");

  const r = calculatePf({
    basicDa: parseFloat(basicDa) || 0,
    totalPay: parseFloat(totalPay) || undefined,
    mode,
  });

  return (
    <div className="ctc-calc-v4-container">
      <div className="ctc-calc-v4-grid-top">
        {/* Inputs */}
        <div className="ctc-calc-v4-card">
          <div className="card-header-v3" style={{ marginBottom: 24 }}>
            <div className="icon-square-v3 tint-primary-light">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" /></svg>
            </div>
            <h2 style={{ fontSize: "1.05rem", fontWeight: 600, color: "#0f172a", margin: "1em 0" }}>Your Details</h2>
          </div>

          <div className="ctc-v4-inputs-row">
            <div className="input-group-v3" style={{ flex: 1 }}>
              <label htmlFor="pf-basic" style={LABEL}>
                Monthly Basic + DA (₹) <span style={{ color: "#ef4444" }}>*</span>
              </label>
              <input id="pf-basic" type="number" min="0" className="input-box-v3" style={INPUT}
                value={basicDa} onChange={(e) => setBasicDa(e.target.value)} placeholder="e.g. 30000" />
              <p style={HINT}>PF is worked out on Basic plus Dearness Allowance, not on gross pay.</p>
            </div>
            <div className="input-group-v3" style={{ flex: 1 }}>
              <label htmlFor="pf-total" style={LABEL}>Total monthly salary (₹), optional</label>
              <input id="pf-total" type="number" min="0" className="input-box-v3" style={INPUT}
                value={totalPay} onChange={(e) => setTotalPay(e.target.value)} placeholder="e.g. 60000" />
              <p style={HINT}>Used for the 50% wage rule. Leave blank to use Basic + DA only.</p>
            </div>
          </div>

          <div className="input-group-v3" style={{ marginTop: 16 }}>
            <label htmlFor="pf-mode" style={LABEL}>Wage ceiling to apply</label>
            <select id="pf-mode" className="input-box-v3" style={{ ...INPUT, background: "#fff" }}
              value={mode} onChange={(e) => setMode(e.target.value as CeilingMode)}>
              {MODES.map((m) => <option key={m.value} value={m.value}>{m.label}</option>)}
            </select>
            <p style={HINT}>Use the ₹25,000 ceiling for salaries from 17 September 2026 onwards.</p>
          </div>
        </div>

        {/* Summary */}
        <div className="ctc-calc-v4-card ctc-v4-summary-card">
          <div className="ctc-v4-summary-left">
            <div className="ctc-v4-summary-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16" /></svg>
            </div>
            <div>
              <div style={{ color: "var(--primary)", fontSize: "0.85rem", fontWeight: 600, marginBottom: 4 }}>
                Deducted from the employee
              </div>
              <div style={{ color: "var(--primary)", fontSize: "1.8rem", fontWeight: 700 }}>₹{formatINR(r.employee)}</div>
              <div style={{ color: "#64748b", fontSize: "0.8rem", marginTop: 2 }}>per month</div>
            </div>
          </div>
          <div className="ctc-v4-summary-divider"></div>
          <div className="ctc-v4-summary-right">
            <div style={{ color: "#64748b", fontSize: "0.85rem", fontWeight: 500, marginBottom: 2 }}>Employer pays</div>
            <div style={{ color: "#0f172a", fontSize: "1.05rem", fontWeight: 700, marginBottom: 12 }}>₹{formatINR(r.employer)} per month</div>
            <div style={{ color: "#64748b", fontSize: "0.85rem", fontWeight: 500, marginBottom: 2 }}>PF wages used</div>
            <div style={{ color: "#0f172a", fontSize: "1.05rem", fontWeight: 600 }}>
              ₹{formatINR(r.pfWages)}{r.capped ? ` (capped at ₹${formatINR(r.ceiling ?? 0)})` : ""}
            </div>
          </div>
        </div>
      </div>

      <div className="ctc-calc-v4-grid-bottom">
        {/* Calculation */}
        <div className="ctc-calc-v4-card" style={{ display: "flex", flexDirection: "column", padding: 0, overflow: "hidden" }}>
          <div className="card-header-v3" style={{ padding: "24px 24px 20px" }}>
            <div className="icon-square-v3 tint-primary-light">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" /><path d="M14 2v6h6" /></svg>
            </div>
            <h2 style={{ fontSize: "1.05rem", fontWeight: 600, color: "#0f172a", margin: "1em 0" }}>How It Was Calculated</h2>
          </div>
          <div style={{ padding: "0 24px 8px", flex: 1 }}>
            <div className="ctc-result-row" style={ROW}>
              <span style={{ color: "#475569" }}>Wages before the ceiling</span>
              <strong style={{ color: "#0f172a" }}>₹{formatINR(r.wages)}</strong>
            </div>
            <div className="ctc-result-row" style={ROW}>
              <span style={{ color: "#475569" }}>50% wage rule</span>
              <strong style={{ color: "#0f172a" }}>{r.ruleApplied ? "Applied (half of total pay)" : "Not applied"}</strong>
            </div>
            <div className="ctc-result-row" style={ROW}>
              <span style={{ color: "#475569" }}>Ceiling</span>
              <strong style={{ color: "#0f172a" }}>{r.ceiling === null ? "None (full wages)" : `₹${formatINR(r.ceiling)}`}</strong>
            </div>
            <div className="ctc-result-row" style={ROW_LAST}>
              <span style={{ color: "#475569" }}>Formula</span>
              <strong style={{ color: "#0f172a" }}>₹{formatINR(r.pfWages)} × 12%</strong>
            </div>
          </div>
        </div>

        {/* Totals */}
        <div className="ctc-calc-v4-card" style={{ display: "flex", flexDirection: "column", padding: 0, overflow: "hidden" }}>
          <div className="card-header-v3" style={{ padding: "24px 24px 20px" }}>
            <div className="icon-square-v3 tint-primary-light">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2l8 4v6c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6z" /></svg>
            </div>
            <h2 style={{ fontSize: "1.05rem", fontWeight: 600, color: "#0f172a", margin: "1em 0" }}>Total PF Cost</h2>
          </div>
          <div style={{ padding: "0 24px 8px", flex: 1 }}>
            <div className="ctc-result-row" style={ROW}>
              <span style={{ color: "#475569" }}>Employee (12%)</span>
              <strong style={{ color: "#0f172a" }}>₹{formatINR(r.employee)}</strong>
            </div>
            <div className="ctc-result-row" style={ROW}>
              <span style={{ color: "#475569" }}>Employer (12%)</span>
              <strong style={{ color: "#0f172a" }}>₹{formatINR(r.employer)}</strong>
            </div>
            <div className="ctc-result-row" style={ROW}>
              <span style={{ color: "#475569" }}>Total per month</span>
              <strong style={{ color: "#0f172a" }}>₹{formatINR(r.monthlyTotal)}</strong>
            </div>
            <div className="ctc-result-row" style={ROW_LAST}>
              <span style={{ color: "#475569" }}>Total per year</span>
              <strong style={{ color: "#0f172a" }}>₹{formatINR(r.annualTotal)}</strong>
            </div>
          </div>
        </div>
      </div>

      <div className="ctc-calc-v4-footer">
        <div className="ctc-calc-v4-footer-inner" style={{ background: "#f5f3ff", borderRadius: 12, padding: "24px 32px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <p style={{ color: "var(--primary)", fontSize: "1.2rem", fontWeight: 700, margin: 0, marginBottom: 4 }}>Total PF going in each month</p>
            <p style={{ color: "var(--primary)", opacity: 0.8, fontSize: "0.85rem", margin: 0 }}>Employee 12% + employer 12% of PF wages</p>
          </div>
          <div style={{ color: "var(--primary)", fontSize: "2.5rem", fontWeight: 700 }}>₹{formatINR(r.monthlyTotal)}</div>
        </div>
        <p style={{ marginTop: 12, fontSize: "0.8rem", color: "#64748b", lineHeight: 1.5, paddingLeft: 8 }}>
          This is an estimate. The employer&apos;s 12% is shown as a total: how it divides between the pension scheme (EPS)
          and the EPF account depends on EPS rules that should be confirmed on EPFO&apos;s website. EDLI and administrative
          charges are not included. Contributions are rounded to the nearest rupee.
        </p>
      </div>
    </div>
  );
}
