import { SiteChrome } from "./SiteChrome";
import { FaqAccordion } from "./FaqAccordion";

const SITE_URL = "https://www.meagle360.com";
const CHECK = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M20 6L9 17l-5-5" /></svg>
);

type Table = { head: string[]; rows: string[][]; note?: string };

// Shared body of the "<vendor> alternative" pages. Facts about the vendor must carry a
// source or a "reported" label; the page data lives in the two page files.
export function AlternativeView(props: {
  path: string;
  breadcrumbName: string;
  h1: string;
  intro: string;
  lastChecked: string;
  reasonsTitle: string;
  reasons: string[];
  compareTitle: string;
  compareIntro: string;
  compare: Table;
  costTitle: string;
  costIntro: string;
  cost: Table;
  verdict: string[];
  vendorFitTitle: string;
  vendorFit: string;
  meagleFit: string[];
  faqs: { q: string; a: string }[];
  related: { href: string; label: string }[];
}) {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: props.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: props.breadcrumbName, item: `${SITE_URL}${props.path}` },
    ],
  };
  const TableView = ({ t, highlightFirst }: { t: Table; highlightFirst?: boolean }) => (
    <>
      <div className="pricing-compare-scroll">
        <table className="pricing-compare-table">
          <thead><tr>{t.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
          <tbody>
            {t.rows.map((r, ri) => (
              <tr key={r[0]} className={highlightFirst && ri === 0 ? "pricing-compare-highlight" : ""}>
                {r.map((c, i) => <td key={i} data-label={t.head[i]}>{c}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {t.note && <p style={{ fontSize: 14, color: "var(--text-3)", marginTop: 16, textAlign: "center" }}>{t.note}</p>}
    </>
  );

  return (
    <SiteChrome>
      <section className="blog-post-banner" style={{ display: "flex", alignItems: "center", minHeight: "260px" }}>
        <div className="container" style={{ textAlign: "center", maxWidth: 780, margin: "0 auto" }}>
          <h1 className="blog-post-title" style={{ margin: "0 0 16px" }}>{props.h1}</h1>
          <p style={{ fontSize: 18, color: "rgba(255,255,255,0.85)", margin: "0 0 12px" }}>{props.intro}</p>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", margin: "0 0 24px" }}>{props.lastChecked}</p>
          <a href="/demo" className="btn btn-white">Book a 15-min demo</a>
        </div>
      </section>

      <section className="section" style={{ padding: "48px 0" }}>
        <div className="container" style={{ maxWidth: 760 }}>
          <h2 style={{ textAlign: "center", marginBottom: 24 }}>{props.reasonsTitle}</h2>
          <ul className="check-list" style={{ maxWidth: 640, margin: "0 auto" }}>
            {props.reasons.map((r) => (<li key={r}><div className="ico">{CHECK}</div>{r}</li>))}
          </ul>
        </div>
      </section>

      <section className="section section-alt" style={{ padding: "48px 0" }}>
        <div className="container" style={{ maxWidth: 900 }}>
          <h2 style={{ textAlign: "center", marginBottom: 12 }}>{props.compareTitle}</h2>
          <p style={{ textAlign: "center", color: "var(--text-2)", marginBottom: 32, fontSize: 18 }}>{props.compareIntro}</p>
          <TableView t={props.compare} highlightFirst />
        </div>
      </section>

      <section className="section" style={{ padding: "48px 0" }}>
        <div className="container" style={{ maxWidth: 900 }}>
          <h2 style={{ textAlign: "center", marginBottom: 12 }}>{props.costTitle}</h2>
          <p style={{ textAlign: "center", color: "var(--text-2)", marginBottom: 32, fontSize: 18 }}>{props.costIntro}</p>
          <TableView t={props.cost} />
          <div style={{ maxWidth: 700, margin: "32px auto 0" }}>
            {props.verdict.map((v) => (<p key={v} style={{ color: "var(--text-2)", fontSize: 17, lineHeight: 1.7 }}>{v}</p>))}
          </div>
        </div>
      </section>

      <section className="section section-alt" style={{ padding: "48px 0" }}>
        <div className="container" style={{ maxWidth: 760 }}>
          <h2 style={{ textAlign: "center", marginBottom: 12 }}>{props.vendorFitTitle}</h2>
          <p style={{ textAlign: "center", color: "var(--text-2)", fontSize: 18, lineHeight: 1.7, marginBottom: 48 }}>{props.vendorFit}</p>
          <h2 style={{ textAlign: "center", marginBottom: 24 }}>Who Meagle 360 is the right choice for</h2>
          <ul className="check-list" style={{ maxWidth: 600, margin: "0 auto" }}>
            {props.meagleFit.map((m) => (<li key={m}><div className="ico">{CHECK}</div>{m}</li>))}
          </ul>
        </div>
      </section>

      <section className="section" style={{ padding: "48px 0" }}>
        <div className="container" style={{ maxWidth: 760 }}>
          <h2 style={{ textAlign: "center", marginBottom: 32 }}>Frequently asked questions</h2>
          <FaqAccordion items={props.faqs} />
        </div>
      </section>

      <section className="section section-alt" style={{ padding: "48px 0" }}>
        <div className="container" style={{ maxWidth: 760, textAlign: "center" }}>
          <h2 style={{ marginBottom: 24 }}>Related reading</h2>
          <ul className="feature-related-links">
            {props.related.map((l) => (<li key={l.href}><a href={l.href}>{l.label} →</a></li>))}
          </ul>
        </div>
      </section>

      <section className="section" style={{ textAlign: "center", padding: "48px 0" }}>
        <div className="container">
          <h2 style={{ marginBottom: 24 }}>See it running on your own data</h2>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="/demo" className="btn btn-primary">Book a 15-min demo</a>
            <a href="/pricing" className="btn btn-outline">See pricing</a>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
    </SiteChrome>
  );
}
