import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { SiteChrome } from "../components/SiteChrome";
import { CtaBanner } from "../components/CtaBanner";
import { COMPANY_ADDRESS_INLINE, COMPANY_ADDRESS_LINES } from "../../lib/company";

// People shown on the About page. Photos live in public/team/<slug>.<ext>;
// if no photo file exists yet, the card shows the person's initials.
// `founder: true` puts the person in the first row (and in schema `founder`).
const PEOPLE = [
  { slug: "sadiq-ali", name: "Sadiq Ali", role: "Co-Founder", founder: true, linkedin: "https://www.linkedin.com/in/sadiq-ali-526218191/" },
  { slug: "abdul-bari", name: "Abdul Bari", role: "Co-Founder", founder: true, linkedin: "https://www.linkedin.com/in/barixl/" },
  { slug: "hamza-iqbal", name: "Hamza Iqbal", role: "Business Development Head", founder: false, linkedin: "https://www.linkedin.com/in/hamzai/" },
  { slug: "sushain-kaushal", name: "Sushain Kaushal", role: "Lead Developer", founder: false, linkedin: "https://www.linkedin.com/in/sushain-kaushal-8586221ba/" },
];
type Person = (typeof PEOPLE)[number];
const FOUNDERS = PEOPLE.filter((p) => p.founder);
const TEAM = PEOPLE.filter((p) => !p.founder);

// Facts only; each one is stated elsewhere on the site.
const AT_A_GLANCE = [
  { big: "₹149", small: "per user, per month, flat pricing" },
  { big: "One platform", small: "Attendance, leave, payroll, shifts, expenses and self-service" },
  { big: "PF, ESI & TDS", small: "Indian payroll compliance built in" },
  { big: "Any browser", small: "Works on desktop and phone, nothing to install" },
];

function teamPhoto(slug: string): string | null {
  for (const ext of ["webp", "jpg", "jpeg", "png"]) {
    if (fs.existsSync(path.join(process.cwd(), "public", "team", `${slug}.${ext}`))) {
      return `/team/${slug}.${ext}`;
    }
  }
  return null;
}

const TITLE = "About Meagle 360 — Built by Nexa Solutions in Aligarh";
const DESCRIPTION =
  "Meagle 360 is built by Nexa Solutions for companies that outgrew spreadsheets. Meet the team and learn how to reach us.";
const SITE_URL = "https://www.meagle360.com";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/about",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "About", item: `${SITE_URL}/about` },
  ],
};

// Links the people to the Organization defined on the homepage (same @id).
const personJsonLd = (p: Person) => ({
  "@type": "Person",
  name: p.name,
  jobTitle: p.role,
  sameAs: [p.linkedin],
  worksFor: { "@id": `${SITE_URL}/#organization` },
});
const teamJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "Meagle 360",
  url: `${SITE_URL}/`,
  founder: FOUNDERS.map(personJsonLd),
  employee: TEAM.map(personJsonLd),
};

const LINKEDIN_ICON = (
  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="currentColor">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.28 2.38 4.28 5.47v6.27zM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
  </svg>
);

function PersonCard({ person, large }: { person: Person; large?: boolean }) {
  const photo = teamPhoto(person.slug);
  return (
    <div className={`ab-person${large ? " ab-person-lg" : ""}`}>
      <div className="ab-person-photo">
        {photo ? (
          <Image
            src={photo}
            alt={`${person.name}, ${person.role} at Meagle 360`}
            width={large ? 360 : 280}
            height={large ? 360 : 280}
          />
        ) : (
          <span aria-hidden="true">{person.name.split(" ").map((w) => w[0]).join("")}</span>
        )}
      </div>
      <h3>{person.name}</h3>
      <p className="ab-person-role">{person.role}</p>
      <a
        href={person.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="ab-person-linkedin"
        aria-label={`${person.name} on LinkedIn`}
      >
        {LINKEDIN_ICON}
        LinkedIn
      </a>
    </div>
  );
}

export default function AboutPage() {
  return (
    <SiteChrome>
      {/* Hero */}
      <section className="feature-banner ab-hero">
        <div className="container ab-hero-inner">
          <span className="feature-banner-badge">About Meagle 360</span>
          <h1 className="blog-post-title">
            We build HR software for companies that outgrew spreadsheets
          </h1>
          <p>
            One place for attendance, leave, payroll and employee records, built in
            India for Indian businesses.
          </p>
          <div className="ab-hero-ctas">
            <a href="/demo" className="btn btn-white">
              Book a 15-min demo
            </a>
            <a href="/contact" className="btn btn-outline-light">
              Contact us
            </a>
          </div>
        </div>
      </section>

      {/* What is Meagle 360 */}
      <section className="section ab-section">
        <div className="container ab-intro">
          <div className="ab-intro-text">
            <span className="eyebrow">Our product</span>
            <h2>What is Meagle 360?</h2>
            <p>
              Meagle 360 (also written Meagle360, and often searched as Meagle 360
              HRMS or Meagle360 HRMS) is a cloud-based HRMS for Indian businesses.
            </p>
            <p>
              It brings attendance, leave, payroll, employee self-service and
              employee records into one platform, so HR stops copying data between
              spreadsheets and employees get answers without chasing HR.
            </p>
            <a href="/features" className="ab-text-link">
              Explore all features →
            </a>
          </div>
          <div className="ab-glance">
            {AT_A_GLANCE.map((g) => (
              <div className="ab-glance-card" key={g.big}>
                <strong>{g.big}</strong>
                <span>{g.small}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* People */}
      <section className="section section-alt ab-section">
        <div className="container">
          <div className="ab-head">
            <span className="eyebrow">Our people</span>
            <h2>The people behind Meagle 360</h2>
          </div>

          <p className="ab-row-label">Co-Founders</p>
          <div className="ab-row ab-row-founders">
            {FOUNDERS.map((p) => (
              <PersonCard person={p} key={p.slug} large />
            ))}
          </div>

          <p className="ab-row-label">Team</p>
          <div className="ab-row">
            {TEAM.map((p) => (
              <PersonCard person={p} key={p.slug} />
            ))}
          </div>
        </div>
      </section>

      {/* Company + location */}
      <section className="section ab-section">
        <div className="container ab-company">
          <div className="ab-company-card">
            <span className="eyebrow">Company</span>
            <h2>Nexa Solutions</h2>
            <p>
              Meagle 360 is a product built by{" "}
              <a href="https://nexa-solutions.in" target="_blank" rel="noopener noreferrer">
                Nexa Solutions
              </a>{" "}
              and operated by Meagle360, the registered entity behind the platform.
            </p>
            <dl className="ab-facts">
              <div>
                <dt>Registered entity</dt>
                <dd>Meagle360</dd>
              </div>
              <div>
                <dt>Address</dt>
                <dd>
                  {COMPANY_ADDRESS_LINES[0]}
                  <br />
                  {COMPANY_ADDRESS_LINES[1]}
                </dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href="mailto:info@meagle360.com">info@meagle360.com</a>
                </dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd>
                  <a href="tel:+918077313241">+91 80773 13241</a>
                </dd>
              </div>
              <div>
                <dt>Business hours</dt>
                <dd>Mon–Sat, 10:00 AM – 10:00 PM IST</dd>
              </div>
            </dl>
          </div>
          <div className="ab-map">
            <iframe
              title="Meagle 360 office location on Google Maps"
              src={`https://www.google.com/maps?q=${encodeURIComponent(COMPANY_ADDRESS_INLINE)}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      <CtaBanner />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(teamJsonLd) }}
      />
    </SiteChrome>
  );
}
