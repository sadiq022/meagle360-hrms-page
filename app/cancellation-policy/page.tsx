import type { Metadata } from "next";
import { SiteChrome } from "../components/SiteChrome";

const TITLE = "Cancellation Policy";
const DESCRIPTION =
  "How to cancel your Meagle 360 HRMS plan, what happens to your access and data after cancellation, and how billing stops.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/cancellation-policy",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/cancellation-policy",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function CancellationPolicyPage() {
  return (
    <SiteChrome>
      <section
        className="blog-post-banner"
        style={{ display: "flex", alignItems: "center", minHeight: "220px" }}
      >
        <div className="container">
          <h1 className="blog-post-title" style={{ textAlign: "center" }}>
            Cancellation Policy
          </h1>
        </div>
      </section>

      <section className="section blog-post-body-section">
        <div className="container blog-post-container">
          <div className="blog-article-wrapper">
            <div className="blog-content">
              <p>
                <strong>Last updated:</strong> December 15, 2026
              </p>
              <p>
                This Cancellation Policy explains how you can cancel your paid
                plan for the Meagle 360 HRMS software (the &quot;Service&quot;),
                operated by Nexa Solutions (&quot;Meagle 360&quot;,
                &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;). It forms
                part of our <a href="/terms">Terms of Service</a>.
              </p>

              <h2>1. Cancel Anytime</h2>
              <p>
                There is no lock-in. You can cancel your paid plan at any time
                from your billing settings. If you cannot access your billing
                settings, email us at{" "}
                <a href="mailto:info@meagle360.com">info@meagle360.com</a> from
                the address registered on your account and we will cancel it for
                you.
              </p>

              <h2>2. When Cancellation Takes Effect</h2>
              <p>
                Your cancellation takes effect at the end of your current paid
                billing period. You keep full access to the Service until that
                date, and you will not be charged again after it. To avoid being
                billed for the next period, cancel before your renewal date.
              </p>

              <h2>3. Refunds on Cancellation</h2>
              <p>
                Because fees are billed in advance, cancelling does not entitle
                you to a refund or pro-rated credit for the remaining days of
                the current billing period. Refunds are handled only as set out
                in our <a href="/refund-policy">Refund Policy</a>.
              </p>

              <h2>4. Reducing or Changing Your Plan</h2>
              <p>
                You can change the number of users on your plan. Reductions
                apply from the next billing period, and fees already paid for the
                current period are not credited back.
              </p>

              <h2>5. Your Data After Cancellation</h2>
              <p>
                Before your access ends, you can export your organization&apos;s
                data, such as employee records, payroll and attendance reports.
                After your plan ends we will handle your data as described in
                our <a href="/privacy">Privacy Policy</a>. If you would like
                your data deleted, email us at{" "}
                <a href="mailto:info@meagle360.com">info@meagle360.com</a>.
              </p>

              <h2>6. Cancellation by Us</h2>
              <p>
                We may suspend or terminate your access if the Terms of Service
                are violated, or discontinue the Service with reasonable notice,
                as described in our Terms of Service.
              </p>

              <h2>7. Free Trial and Demo</h2>
              <p>
                A free trial or demo does not require payment details to
                cancel. You can simply stop using it, and no charges will apply
                unless you purchase a paid plan.
              </p>

              <h2>8. Changes to This Policy</h2>
              <p>
                We may update this Cancellation Policy from time to time. The
                &quot;Last updated&quot; date above shows when it last changed.
              </p>

              <h2>9. Contact Us</h2>
              <p>
                Questions about cancelling can be sent to{" "}
                <a href="mailto:info@meagle360.com">info@meagle360.com</a>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}
