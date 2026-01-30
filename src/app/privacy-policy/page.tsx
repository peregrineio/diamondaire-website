import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SITE_CONFIG, CONTACT_INFO } from "@/lib/constants";

/* =============================================================================
   SEO METADATA
   ============================================================================= */

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_CONFIG.name}. Learn how we collect, use, and protect your personal information when you use our HVAC services in Cypress, TX.`,
  robots: {
    index: true,
    follow: true,
  },
};

/* =============================================================================
   PRIVACY POLICY PAGE COMPONENT
   ============================================================================= */

export default function PrivacyPolicyPage() {
  const lastUpdated = "January 29, 2026";

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <section className="bg-primary py-16 md:py-24">
        <div className="container mx-auto px-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            Privacy Policy
          </h1>
          <p className="mt-4 text-white/80 text-lg">
            Last updated: {lastUpdated}
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="prose prose-lg prose-slate max-w-none">
              {/* Introduction */}
              <p className="text-foreground/80 text-lg leading-relaxed mb-8">
                {SITE_CONFIG.name} (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting
                your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard
                your information when you visit our website, use our services, or contact us for HVAC
                services in Cypress, TX and surrounding areas.
              </p>

              {/* Information We Collect */}
              <section className="mb-10">
                <h2 className="font-heading text-2xl font-bold text-primary mb-4">
                  Information We Collect
                </h2>
                <p className="text-foreground/80 mb-4">
                  We may collect information about you in a variety of ways, including:
                </p>

                <h3 className="font-heading text-lg font-semibold text-foreground mt-6 mb-3">
                  Personal Data
                </h3>
                <p className="text-foreground/80 mb-4">
                  When you contact us or request services, we may collect personally identifiable
                  information, such as:
                </p>
                <ul className="list-disc list-inside text-foreground/80 space-y-2 ml-4">
                  <li>Name</li>
                  <li>Email address</li>
                  <li>Phone number</li>
                  <li>Mailing address and service location</li>
                  <li>Payment information (processed securely through third-party providers)</li>
                </ul>

                <h3 className="font-heading text-lg font-semibold text-foreground mt-6 mb-3">
                  Usage Data
                </h3>
                <p className="text-foreground/80">
                  We may automatically collect certain information when you visit our website,
                  including your IP address, browser type, operating system, access times, and
                  the pages you have viewed directly before and after accessing the website.
                </p>
              </section>

              {/* How We Use Your Information */}
              <section className="mb-10">
                <h2 className="font-heading text-2xl font-bold text-primary mb-4">
                  How We Use Your Information
                </h2>
                <p className="text-foreground/80 mb-4">
                  We use the information we collect for various purposes, including to:
                </p>
                <ul className="list-disc list-inside text-foreground/80 space-y-2 ml-4">
                  <li>Provide, operate, and maintain our HVAC services</li>
                  <li>Process and complete service requests and transactions</li>
                  <li>Send you service confirmations, invoices, and support communications</li>
                  <li>Respond to your comments, questions, and customer service requests</li>
                  <li>Send promotional communications (with your consent)</li>
                  <li>Improve our website and services</li>
                  <li>Monitor and analyze usage patterns and trends</li>
                  <li>Comply with legal obligations</li>
                </ul>
              </section>

              {/* Information Sharing */}
              <section className="mb-10">
                <h2 className="font-heading text-2xl font-bold text-primary mb-4">
                  Information Sharing
                </h2>
                <p className="text-foreground/80 mb-4">
                  We do not sell, trade, or otherwise transfer your personal information to outside
                  parties except in the following circumstances:
                </p>
                <ul className="list-disc list-inside text-foreground/80 space-y-2 ml-4">
                  <li>
                    <strong>Service Providers:</strong> We may share your information with trusted
                    third-party service providers who assist us in operating our business (e.g.,
                    payment processors, scheduling software)
                  </li>
                  <li>
                    <strong>Legal Requirements:</strong> We may disclose your information if required
                    by law or in response to valid requests by public authorities
                  </li>
                  <li>
                    <strong>Business Transfers:</strong> In the event of a merger, acquisition, or
                    sale of assets, your information may be transferred as part of that transaction
                  </li>
                  <li>
                    <strong>With Your Consent:</strong> We may share your information with third
                    parties when you give us explicit consent to do so
                  </li>
                </ul>
              </section>

              {/* Data Security */}
              <section className="mb-10">
                <h2 className="font-heading text-2xl font-bold text-primary mb-4">
                  Data Security
                </h2>
                <p className="text-foreground/80 mb-4">
                  We implement appropriate technical and organizational security measures to protect
                  your personal information against unauthorized access, alteration, disclosure, or
                  destruction. However, please be aware that no method of transmission over the
                  Internet or electronic storage is 100% secure, and we cannot guarantee absolute
                  security.
                </p>
                <p className="text-foreground/80">
                  Our security measures include:
                </p>
                <ul className="list-disc list-inside text-foreground/80 space-y-2 ml-4 mt-2">
                  <li>Secure SSL encryption for all data transmission</li>
                  <li>Regular security assessments and updates</li>
                  <li>Limited access to personal information by authorized personnel only</li>
                  <li>Secure third-party payment processing</li>
                </ul>
              </section>

              {/* Your Rights */}
              <section className="mb-10">
                <h2 className="font-heading text-2xl font-bold text-primary mb-4">
                  Your Rights
                </h2>
                <p className="text-foreground/80 mb-4">
                  Depending on your location, you may have certain rights regarding your personal
                  information, including:
                </p>
                <ul className="list-disc list-inside text-foreground/80 space-y-2 ml-4">
                  <li>
                    <strong>Access:</strong> The right to request copies of your personal data
                  </li>
                  <li>
                    <strong>Correction:</strong> The right to request that we correct any
                    information you believe is inaccurate or incomplete
                  </li>
                  <li>
                    <strong>Deletion:</strong> The right to request that we delete your personal
                    data, under certain conditions
                  </li>
                  <li>
                    <strong>Opt-Out:</strong> The right to opt out of marketing communications
                    at any time
                  </li>
                </ul>
                <p className="text-foreground/80 mt-4">
                  To exercise any of these rights, please contact us using the information provided
                  below.
                </p>
              </section>

              {/* Cookies */}
              <section className="mb-10">
                <h2 className="font-heading text-2xl font-bold text-primary mb-4">
                  Cookies and Tracking Technologies
                </h2>
                <p className="text-foreground/80 mb-4">
                  Our website may use cookies and similar tracking technologies to enhance your
                  experience. Cookies are small files placed on your device that help us analyze
                  web traffic and improve our services. You can choose to disable cookies through
                  your browser settings, although this may affect your ability to use certain
                  features of our website.
                </p>
              </section>

              {/* Third-Party Links */}
              <section className="mb-10">
                <h2 className="font-heading text-2xl font-bold text-primary mb-4">
                  Third-Party Links
                </h2>
                <p className="text-foreground/80">
                  Our website may contain links to third-party websites. We are not responsible
                  for the privacy practices or content of these external sites. We encourage you
                  to review the privacy policies of any third-party sites you visit.
                </p>
              </section>

              {/* Children's Privacy */}
              <section className="mb-10">
                <h2 className="font-heading text-2xl font-bold text-primary mb-4">
                  Children&apos;s Privacy
                </h2>
                <p className="text-foreground/80">
                  Our services are not directed to individuals under the age of 18. We do not
                  knowingly collect personal information from children. If you are a parent or
                  guardian and believe your child has provided us with personal information,
                  please contact us so we can take appropriate action.
                </p>
              </section>

              {/* Changes to This Policy */}
              <section className="mb-10">
                <h2 className="font-heading text-2xl font-bold text-primary mb-4">
                  Changes to This Privacy Policy
                </h2>
                <p className="text-foreground/80">
                  We may update this Privacy Policy from time to time. We will notify you of any
                  changes by posting the new Privacy Policy on this page and updating the
                  &quot;Last updated&quot; date. We encourage you to review this Privacy Policy periodically
                  for any changes.
                </p>
              </section>

              {/* Contact Us */}
              <section className="mb-10">
                <h2 className="font-heading text-2xl font-bold text-primary mb-4">
                  Contact Us
                </h2>
                <p className="text-foreground/80 mb-4">
                  If you have any questions about this Privacy Policy or our data practices,
                  please contact us:
                </p>
                <div className="bg-muted rounded-lg p-6 mt-4">
                  <p className="font-semibold text-foreground mb-2">{SITE_CONFIG.name}</p>
                  <p className="text-foreground/80">{CONTACT_INFO.address.full}</p>
                  <p className="text-foreground/80 mt-2">
                    Phone:{" "}
                    <a
                      href={`tel:${CONTACT_INFO.phoneRaw}`}
                      className="text-primary hover:underline"
                    >
                      {CONTACT_INFO.phone}
                    </a>
                  </p>
                  <p className="text-foreground/80">
                    Email:{" "}
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="text-primary hover:underline"
                    >
                      {CONTACT_INFO.email}
                    </a>
                  </p>
                </div>
              </section>
            </div>

            {/* Back to Home Link */}
            <div className="mt-12 pt-8 border-t border-border">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
