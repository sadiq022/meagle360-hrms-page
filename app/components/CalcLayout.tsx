import type { ReactNode } from "react";

// Shared layout for the simple calculators (ESI, overtime, bonus): one inputs card,
// one headline-result card, two breakdown cards and a footer total. Same look as the
// gratuity and PF calculators.

export const LABEL = { fontSize: "0.85rem", fontWeight: 600, color: "#334155" } as const;
export const INPUT = { padding: "10px 12px", borderRadius: 6, border: "1px solid #cbd5e1", width: "100%" } as const;
export const HINT = { fontSize: "0.78rem", color: "#64748b", marginTop: 6, lineHeight: 1.4 } as const;
const ROW = { fontSize: "0.95rem", padding: "16px 0", borderBottom: "1px dashed #e2e8f0" } as const;
const ROW_LAST = { fontSize: "0.95rem", padding: "16px 0" } as const;

export type CalcRow = [string, ReactNode];

function Card({ title, rows, icon }: { title: string; rows: CalcRow[]; icon: ReactNode }) {
  return (
    <div className="ctc-calc-v4-card" style={{ display: "flex", flexDirection: "column", padding: 0, overflow: "hidden" }}>
      <div className="card-header-v3" style={{ padding: "24px 24px 20px" }}>
        <div className="icon-square-v3 tint-primary-light">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">{icon}</svg>
        </div>
        <h2 style={{ fontSize: "1.05rem", fontWeight: 600, color: "#0f172a", margin: "1em 0" }}>{title}</h2>
      </div>
      <div style={{ padding: "0 24px 8px", flex: 1 }}>
        {rows.map(([label, value], i) => (
          <div className="ctc-result-row" style={i === rows.length - 1 ? ROW_LAST : ROW} key={label}>
            <span style={{ color: "#475569" }}>{label}</span>
            <strong style={{ color: "#0f172a" }}>{value}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CalcLayout(props: {
  inputs: ReactNode;
  heroLabel: string;
  heroValue: string;
  heroSub?: string;
  side: { label: string; value: ReactNode; color?: string }[];
  cardA: { title: string; rows: CalcRow[] };
  cardB: { title: string; rows: CalcRow[] };
  footerTitle: string;
  footerSub: string;
  footerValue: string;
  note: string;
}) {
  return (
    <div className="ctc-calc-v4-container">
      <div className="ctc-calc-v4-grid-top">
        <div className="ctc-calc-v4-card">
          <div className="card-header-v3" style={{ marginBottom: 24 }}>
            <div className="icon-square-v3 tint-primary-light">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" /></svg>
            </div>
            <h2 style={{ fontSize: "1.05rem", fontWeight: 600, color: "#0f172a", margin: "1em 0" }}>Your Details</h2>
          </div>
          {props.inputs}
        </div>

        <div className="ctc-calc-v4-card ctc-v4-summary-card">
          <div className="ctc-v4-summary-left">
            <div className="ctc-v4-summary-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16" /></svg>
            </div>
            <div>
              <div style={{ color: "var(--primary)", fontSize: "0.85rem", fontWeight: 600, marginBottom: 4 }}>{props.heroLabel}</div>
              <div style={{ color: "var(--primary)", fontSize: "1.8rem", fontWeight: 700 }}>{props.heroValue}</div>
              {props.heroSub && <div style={{ color: "#64748b", fontSize: "0.8rem", marginTop: 2 }}>{props.heroSub}</div>}
            </div>
          </div>
          <div className="ctc-v4-summary-divider"></div>
          <div className="ctc-v4-summary-right">
            {props.side.map((s, i) => (
              <div key={s.label}>
                <div style={{ color: "#64748b", fontSize: "0.85rem", fontWeight: 500, marginBottom: 2 }}>{s.label}</div>
                <div style={{ color: s.color ?? "#0f172a", fontSize: "1.05rem", fontWeight: 700, marginBottom: i === props.side.length - 1 ? 0 : 12 }}>{s.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="ctc-calc-v4-grid-bottom">
        <Card title={props.cardA.title} rows={props.cardA.rows} icon={<><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" /><path d="M14 2v6h6" /></>} />
        <Card title={props.cardB.title} rows={props.cardB.rows} icon={<path d="M12 2l8 4v6c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6z" />} />
      </div>

      <div className="ctc-calc-v4-footer">
        <div className="ctc-calc-v4-footer-inner" style={{ background: "#f5f3ff", borderRadius: 12, padding: "24px 32px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <p style={{ color: "var(--primary)", fontSize: "1.2rem", fontWeight: 700, margin: 0, marginBottom: 4 }}>{props.footerTitle}</p>
            <p style={{ color: "var(--primary)", opacity: 0.8, fontSize: "0.85rem", margin: 0 }}>{props.footerSub}</p>
          </div>
          <div style={{ color: "var(--primary)", fontSize: "2.5rem", fontWeight: 700 }}>{props.footerValue}</div>
        </div>
        <p style={{ marginTop: 12, fontSize: "0.8rem", color: "#64748b", lineHeight: 1.5, paddingLeft: 8 }}>{props.note}</p>
      </div>
    </div>
  );
}
