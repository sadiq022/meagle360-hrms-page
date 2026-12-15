import type { Metadata } from "next";
import { SiteChrome } from "../components/SiteChrome";

const TITLE = "Refund Policy";
const DESCRIPTION =
  "How refunds work for Meagle 360 HRMS plans: when fees are refundable, how to request a refund, and how long it takes.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/refund-policy",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/refund-policy",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function RefundPolicyPage() {
  return (
    <SiteChrome>
      <section
        className="blog-post-banner"
        style={{ display: "flex", alignItems: "center", minHeight: "220px" }}
      >
        <div className="container">
          <h1 className="blog-post-title" style={{ textAlign: "center" }}>
            Refund Policy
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
                This Refund Policy explains when fees paid for the Meagle 360
                HRMS software (the &quot;Service&quot;), operated by Nexa
                Solutions (&quot;Meagle 360&quot;, &quot;we&quot;, &quot;us&quot;,
                or &quot;our&quot;), can be refunded. It forms part of our{" "}
                <a href="/terms">Terms of Service</a>.
              </p>

              <h2>1. Try Before You Buy</h2>
              <p>
                We want you to be confident before you pay. You can{" "}
                <a href="/demo">book a personalized demo</a> and, where
                available, use a free trial to evaluate the Service before
                purchasing a paid plan.
              </p>

              <h2>2. General Rule</h2>
              <p>
                Paid plans are billed in advance, currently at a flat ₹149 per
                user per month unless otherwise agreed in writing. Fees that
                have been paid are generally non-refundable, and we do not
                provide pro-rated refunds for unused time or unused user seats
                in a billing period.
              </p>

              <h2>3. When We Will Refund</h2>
              <p>We will issue a refund in these cases:</p>
              <ul>
                <li>
                  <strong>Duplicate or incorrect charges:</strong> you were
                  charged more than once for the same period, or charged an
                  amount different from the price shown at purchase.
                </li>
                <li>
                  <strong>Unauthorized charges:</strong> a payment was made on
                  your account without your authorization, and you report it to
                  us promptly.
                </li>
                <li>
                  <strong>Payment taken without activation:</strong> your
                  payment was successful but the plan could not be activated and
                  we were unable to resolve it.
                </li>
                <li>
                  <strong>Required by law or by written agreement:</strong> a
                  refund is due under applicable law or under a separate written
                  agreement with us.
                </li>
              </ul>

              <h2>4. When Refunds Are Not Available</h2>
              <ul>
                <li>
                  Change of mind, or not using the Service after purchase
                </li>
                <li>
                  Cancelling in the middle of a billing period (see our{" "}
                  <a href="/cancellation-policy">Cancellation Policy</a>)
                </li>
                <li>Reducing the number of users after the period has begun</li>
                <li>
                  Accounts suspended or terminated for violating our Terms of
                  Service
                </li>
              </ul>

              <h2>5. How to Request a Refund</h2>
              <p>
                Email{" "}
                <a href="mailto:info@meagle360.com">info@meagle360.com</a> from
                the address registered on your account with the subject line
                &quot;Refund Request&quot;. Please include your organization
                name, the payment date and amount, the payment reference or
                invoice number, and the reason for the request. We may ask for
                additional details to verify the request.
              </p>

              <h2>6. Processing Time</h2>
              <p>
                We will review your request and respond within a reasonable
                time. Approved refunds are returned to the original payment
                method. Once we have initiated a refund, it typically takes 5 to
                10 business days to appear in your account, depending on your
                bank or payment provider.
              </p>

              <h2>7. Changes to This Policy</h2>
              <p>
                We may update this Refund Policy from time to time. The
                &quot;Last updated&quot; date above shows when it last changed.
                Changes apply to payments made after the update.
              </p>

              <h2>8. Contact Us</h2>
              <p>
                Questions about this policy can be sent to{" "}
                <a href="mailto:info@meagle360.com">info@meagle360.com</a>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}
