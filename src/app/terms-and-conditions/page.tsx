import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SITE_CONFIG, CONTACT_INFO } from "@/lib/constants";

/* =============================================================================
   SEO METADATA
   ============================================================================= */

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and Conditions for ${SITE_CONFIG.name}. Review our service agreement, user responsibilities, and policies for HVAC services in Cypress, TX.`,
  robots: {
    index: true,
    follow: true,
  },
};

/* =============================================================================
   TERMS AND CONDITIONS PAGE COMPONENT
   ============================================================================= */

export default function TermsAndConditionsPage() {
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
            Terms & Conditions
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
                Welcome to {SITE_CONFIG.name}. These Terms and Conditions (&quot;Terms&quot;) govern
                your use of our website and HVAC services. By accessing our website or engaging
                our services, you agree to be bound by these Terms. Please read them carefully.
              </p>

              {/* Acceptance of Terms */}
              <section className="mb-10">
                <h2 className="font-heading text-2xl font-bold text-primary mb-4">
                  1. Acceptance of Terms
                </h2>
                <p className="text-foreground/80 mb-4">
                  By accessing or using our website, scheduling services, or otherwise engaging
                  with {SITE_CONFIG.name}, you acknowledge that you have read, understood, and
                  agree to be bound by these Terms and Conditions. If you do not agree to these
                  Terms, please do not use our website or services.
                </p>
                <p className="text-foreground/80">
                  We reserve the right to modify these Terms at any time. Changes will be effective
                  immediately upon posting to our website. Your continued use of our services
                  constitutes acceptance of any modified Terms.
                </p>
              </section>

              {/* Services Description */}
              <section className="mb-10">
                <h2 className="font-heading text-2xl font-bold text-primary mb-4">
                  2. Services Description
                </h2>
                <p className="text-foreground/80 mb-4">
                  {SITE_CONFIG.name} provides professional heating, ventilation, and air conditioning
                  (HVAC) services including but not limited to:
                </p>
                <ul className="list-disc list-inside text-foreground/80 space-y-2 ml-4">
                  <li>AC repair and maintenance</li>
                  <li>AC installation and replacement</li>
                  <li>Heating system repair and installation</li>
                  <li>Mini-split system installation</li>
                  <li>Seasonal tune-ups and preventive maintenance</li>
                  <li>Emergency HVAC services</li>
                  <li>Indoor air quality solutions</li>
                </ul>
                <p className="text-foreground/80 mt-4">
                  Service availability may vary based on location, equipment requirements, and
                  scheduling. All services are subject to our service area coverage in Cypress, TX
                  and surrounding communities.
                </p>
              </section>

              {/* Service Appointments */}
              <section className="mb-10">
                <h2 className="font-heading text-2xl font-bold text-primary mb-4">
                  3. Service Appointments and Scheduling
                </h2>
                <p className="text-foreground/80 mb-4">
                  When scheduling a service appointment:
                </p>
                <ul className="list-disc list-inside text-foreground/80 space-y-2 ml-4">
                  <li>You agree to provide accurate contact and property information</li>
                  <li>An adult (18 years or older) must be present during service calls</li>
                  <li>You agree to provide safe access to HVAC equipment and relevant areas</li>
                  <li>Rescheduling or cancellation should be made at least 24 hours in advance when possible</li>
                </ul>
                <p className="text-foreground/80 mt-4">
                  We strive to arrive within scheduled appointment windows. However, due to the
                  nature of service work, times may occasionally vary. We will communicate any
                  significant delays.
                </p>
              </section>

              {/* User Responsibilities */}
              <section className="mb-10">
                <h2 className="font-heading text-2xl font-bold text-primary mb-4">
                  4. User Responsibilities
                </h2>
                <p className="text-foreground/80 mb-4">
                  As a customer, you agree to:
                </p>
                <ul className="list-disc list-inside text-foreground/80 space-y-2 ml-4">
                  <li>Provide accurate and complete information when requesting services</li>
                  <li>Ensure safe working conditions for our technicians</li>
                  <li>Secure pets and clear access to HVAC equipment</li>
                  <li>Disclose any known hazards or conditions that may affect service</li>
                  <li>Make timely payment for services rendered</li>
                  <li>Not interfere with or modify equipment during warranty periods</li>
                </ul>
              </section>

              {/* Pricing and Payment */}
              <section className="mb-10">
                <h2 className="font-heading text-2xl font-bold text-primary mb-4">
                  5. Pricing and Payment
                </h2>
                <p className="text-foreground/80 mb-4">
                  Our pricing policies include:
                </p>
                <ul className="list-disc list-inside text-foreground/80 space-y-2 ml-4">
                  <li>
                    <strong>Estimates:</strong> We provide upfront pricing before work begins.
                    Estimates are based on information provided and initial assessment.
                  </li>
                  <li>
                    <strong>Additional Work:</strong> If additional issues are discovered during
                    service, we will inform you and obtain approval before proceeding.
                  </li>
                  <li>
                    <strong>Payment:</strong> Payment is due upon completion of services unless
                    otherwise arranged. We accept major credit cards, checks, and cash.
                  </li>
                  <li>
                    <strong>Financing:</strong> Financing options are available through {CONTACT_INFO.financing} for qualifying purchases, subject to credit approval.
                  </li>
                </ul>
              </section>

              {/* Warranties */}
              <section className="mb-10">
                <h2 className="font-heading text-2xl font-bold text-primary mb-4">
                  6. Warranties and Guarantees
                </h2>
                <p className="text-foreground/80 mb-4">
                  Our warranty coverage includes:
                </p>
                <ul className="list-disc list-inside text-foreground/80 space-y-2 ml-4">
                  <li>
                    <strong>Labor Warranty:</strong> We stand behind our workmanship. Labor
                    warranties vary by service type and will be specified in your service agreement.
                  </li>
                  <li>
                    <strong>Equipment Warranty:</strong> New equipment installations include
                    manufacturer warranties. Terms and coverage vary by brand and model.
                  </li>
                  <li>
                    <strong>Warranty Conditions:</strong> Warranties may be voided if equipment
                    is tampered with, improperly maintained, or serviced by unauthorized parties.
                  </li>
                </ul>
                <p className="text-foreground/80 mt-4">
                  Specific warranty terms will be provided in writing with your service agreement
                  or invoice.
                </p>
              </section>

              {/* Limitation of Liability */}
              <section className="mb-10">
                <h2 className="font-heading text-2xl font-bold text-primary mb-4">
                  7. Limitation of Liability
                </h2>
                <p className="text-foreground/80 mb-4">
                  To the fullest extent permitted by applicable law:
                </p>
                <ul className="list-disc list-inside text-foreground/80 space-y-2 ml-4">
                  <li>
                    {SITE_CONFIG.name} shall not be liable for any indirect, incidental, special,
                    consequential, or punitive damages arising from your use of our services.
                  </li>
                  <li>
                    Our total liability for any claim shall not exceed the amount paid for the
                    specific service giving rise to the claim.
                  </li>
                  <li>
                    We are not responsible for pre-existing conditions, code violations, or
                    issues unrelated to our services.
                  </li>
                  <li>
                    Force majeure events (natural disasters, supply shortages, etc.) may affect
                    service delivery and are outside our control.
                  </li>
                </ul>
              </section>

              {/* Intellectual Property */}
              <section className="mb-10">
                <h2 className="font-heading text-2xl font-bold text-primary mb-4">
                  8. Intellectual Property
                </h2>
                <p className="text-foreground/80">
                  All content on our website, including text, graphics, logos, images, and software,
                  is the property of {SITE_CONFIG.name} or its content suppliers and is protected
                  by intellectual property laws. You may not reproduce, distribute, modify, or
                  create derivative works from any content without our written permission.
                </p>
              </section>

              {/* Website Use */}
              <section className="mb-10">
                <h2 className="font-heading text-2xl font-bold text-primary mb-4">
                  9. Website Use
                </h2>
                <p className="text-foreground/80 mb-4">
                  When using our website, you agree not to:
                </p>
                <ul className="list-disc list-inside text-foreground/80 space-y-2 ml-4">
                  <li>Use the website for any unlawful purpose</li>
                  <li>Attempt to gain unauthorized access to our systems</li>
                  <li>Transmit viruses, malware, or other harmful code</li>
                  <li>Interfere with the proper functioning of the website</li>
                  <li>Collect user information without consent</li>
                  <li>Submit false or misleading information</li>
                </ul>
              </section>

              {/* Governing Law */}
              <section className="mb-10">
                <h2 className="font-heading text-2xl font-bold text-primary mb-4">
                  10. Governing Law
                </h2>
                <p className="text-foreground/80 mb-4">
                  These Terms shall be governed by and construed in accordance with the laws of
                  the State of Texas, without regard to its conflict of law provisions.
                </p>
                <p className="text-foreground/80">
                  Any disputes arising from these Terms or our services shall be resolved in the
                  courts of Harris County, Texas, and you consent to the exclusive jurisdiction
                  of such courts.
                </p>
              </section>

              {/* Indemnification */}
              <section className="mb-10">
                <h2 className="font-heading text-2xl font-bold text-primary mb-4">
                  11. Indemnification
                </h2>
                <p className="text-foreground/80">
                  You agree to indemnify, defend, and hold harmless {SITE_CONFIG.name}, its owners,
                  employees, and affiliates from any claims, damages, losses, liabilities, and
                  expenses (including reasonable attorney&apos;s fees) arising from your use of our
                  services, violation of these Terms, or infringement of any third-party rights.
                </p>
              </section>

              {/* Severability */}
              <section className="mb-10">
                <h2 className="font-heading text-2xl font-bold text-primary mb-4">
                  12. Severability
                </h2>
                <p className="text-foreground/80">
                  If any provision of these Terms is found to be invalid, illegal, or unenforceable,
                  the remaining provisions shall continue in full force and effect. The invalid
                  provision shall be modified to the minimum extent necessary to make it valid
                  and enforceable.
                </p>
              </section>

              {/* Changes to Terms */}
              <section className="mb-10">
                <h2 className="font-heading text-2xl font-bold text-primary mb-4">
                  13. Changes to Terms
                </h2>
                <p className="text-foreground/80">
                  We reserve the right to update or modify these Terms at any time without prior
                  notice. Changes will be effective immediately upon posting to our website. We
                  encourage you to review these Terms periodically. Your continued use of our
                  services after any changes constitutes acceptance of the modified Terms.
                </p>
              </section>

              {/* Contact Information */}
              <section className="mb-10">
                <h2 className="font-heading text-2xl font-bold text-primary mb-4">
                  14. Contact Information
                </h2>
                <p className="text-foreground/80 mb-4">
                  If you have any questions about these Terms and Conditions, please contact us:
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

              {/* Agreement Notice */}
              <section className="mb-10 bg-primary/5 border border-primary/20 rounded-lg p-6">
                <p className="text-foreground/80 text-sm">
                  <strong>Important Notice:</strong> By using our services, you acknowledge that
                  you have read, understood, and agree to be bound by these Terms and Conditions.
                  If you do not agree to these Terms, please do not use our website or services.
                </p>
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
