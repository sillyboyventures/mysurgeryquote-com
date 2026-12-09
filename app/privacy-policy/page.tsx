import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How MySurgeryQuote collects, uses, and protects your data, including PHI handled as a HIPAA Business Associate. BAA accepted in-app before patient data is used.",
  alternates: { canonical: "https://www.mysurgeryquote.com/privacy-policy/" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        subhead="How MySurgeryQuote collects, uses, and protects your information."
      />
      <section className="bg-white py-16">
        <div className="mx-auto max-w-3xl px-6">
          <div className="mb-10 rounded-lg bg-bg-accent p-4 text-sm text-text-muted">
            Last updated December 9, 2026.
          </div>

          <div className="prose prose-slate max-w-none prose-headings:font-poppins prose-headings:text-navy prose-a:text-primary">
            <h2>Overview</h2>
            <p>
              MySurgeryQuote LLC, a South Dakota limited liability company
              (&quot;MySurgeryQuote,&quot; &quot;we,&quot; &quot;us&quot;),
              provides quoting software for surgical practices and
              medical spas. This Privacy Policy explains what information we
              collect, how we use it, and the choices you have. It applies to our
              marketing site and to the MySurgeryQuote application. Effective date:
              August 6, 2026.
            </p>

            <h2>Information We Collect</h2>
            <p>We collect three categories of information:</p>
            <ul>
              <li>
                <strong>Account data.</strong> Name, work email, phone, practice
                name, role, and billing details you provide when you create or
                manage an account.
              </li>
              <li>
                <strong>Usage data.</strong> Log data, device and browser
                information, and product analytics about how you use the
                application, used to operate and improve the service.
              </li>
              <li>
                <strong>Patient data.</strong> Information your practice enters to
                build quotes, which may include protected health information (PHI)
                that you process through the application.
              </li>
            </ul>

            <h2>HIPAA &amp; PHI Handling</h2>
            <p>
              When we handle PHI on behalf of a Covered Entity, we act as a
              Business Associate under HIPAA. Before patient information can be
              used in the application, a practice administrator must review and
              accept our Business Associate Agreement, and we keep a record of
              that acceptance. If we publish a materially updated version, your
              practice is prompted to accept it. We handle PHI only as permitted
              by that BAA and applicable law. Please do not send PHI through our
              marketing forms; use the application for any patient-related data.
            </p>

            <h2>How We Use Information</h2>
            <p>We use information to:</p>
            <ul>
              <li>Provide, maintain, and secure the service.</li>
              <li>Respond to support requests and communicate with customers.</li>
              <li>Improve product features, performance, and reliability.</li>
              <li>Process billing and prevent fraud or abuse.</li>
            </ul>

            <h2>How We Share Information</h2>
            <p>
              We do not sell your data. We share information with subprocessors
              that help us run the service: hosting providers (such as AWS,
              Vercel, and Render), payment processing (Stripe), transactional
              email (Resend), and website analytics (Google Analytics). Each subprocessor is bound by contractual
              confidentiality and security obligations. We may also disclose
              information when required by law.
            </p>

            <h2>Analytics and Cookies</h2>
            <p>
              Every page of our marketing site at www.mysurgeryquote.com loads{" "}
              <strong>Google Analytics 4</strong> (measurement ID{" "}
              <code>G-LM5F06L9QX</code>) through Google&apos;s gtag.js tag.
              Google Analytics records page views and, through its enhanced
              measurement, scrolls, outbound link clicks, file downloads, form
              interactions, site search, and embedded video plays. With each
              event it collects the page address and title, the referring page,
              device type, browser, operating system, screen size, language, and
              an approximate location (city, region, and country) that Google
              derives from your IP address; Google Analytics does not log or
              store the IP address itself. It sets first-party cookies
              (<code>_ga</code> and <code>_ga_LM5F06L9QX</code>) that give your
              browser a random identifier so a returning visitor can be
              recognized across visits; these cookies last up to two years
              unless you clear them.
            </p>
            <p>
              <strong>Google Signals is turned on.</strong> When a visitor is
              signed in to a Google account and has Ads Personalization turned
              on in that account, Google associates the visit with that account.
              This lets Google Analytics report visitors across devices and
              estimate aggregate demographics and interests, and it makes
              audiences built from site visits available to Google&apos;s
              advertising products. To support this, your browser also sends
              requests to Google advertising domains (such as
              stats.g.doubleclick.net and google.com/ads/ga-audiences). Google
              does not tell us who signed-in visitors are.
              You can control this in your Google account&apos;s ad settings; see{" "}
              <a
                href="https://policies.google.com/technologies/partner-sites"
                target="_blank"
                rel="noopener noreferrer"
              >
                how Google uses information from sites that use its services
              </a>
              .
            </p>
            <p>
              <strong>How to opt out.</strong> Install Google&apos;s{" "}
              <a
                href="https://tools.google.com/dlpage/gaoptout"
                target="_blank"
                rel="noopener noreferrer"
              >
                Google Analytics Opt-out Browser Add-on
              </a>
              , use a content blocker, or block or clear cookies for this site
              in your browser. Google Analytics does not act on your
              browser&apos;s &quot;Do Not Track&quot; setting.
            </p>

            <h2>Data Retention</h2>
            <p>
              We retain account data for as long as your account is active and for
              up to seven years thereafter for billing and tax records. PHI is
              retained and disposed of in accordance with the terms of your BAA
              and your instructions.
            </p>

            <h2>Security</h2>
            <p>
              We protect data with encryption at rest and in transit, multi-factor
              authentication, role-based access control, access logging, and
              automatic session timeouts. No system is perfectly secure, but we
              work to apply industry-standard safeguards appropriate to the
              sensitivity of the data.
            </p>

            <h2>Your Rights</h2>
            <p>
              You may request access to, correction of, or deletion of your
              personal information, subject to legal and contractual retention
              requirements. For data within the application, your practice
              controls patient records and is responsible for responding to
              patient requests as the Covered Entity.
            </p>

            <h2>Children&apos;s Privacy</h2>
            <p>
              The service is intended for medical practices and is not directed to
              children under 18. We do not knowingly collect personal information
              from children.
            </p>

            <h2>Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. For material
              changes, we will notify customers by email or through the
              application. Continued use of the service after an update constitutes
              acceptance of the revised policy.
            </p>

            <h2>Contact</h2>
            <p>
              Questions about this policy? Reach us through the{" "}
              <Link href="/contact/">contact form</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
