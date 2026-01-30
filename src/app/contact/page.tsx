import type { Metadata } from "next";
import { CONTACT_INFO, SITE_CONFIG } from "@/lib/constants";
import { ContactPageContent } from "./ContactPageContent";

/* =============================================================================
   SEO METADATA
   ============================================================================= */

export const metadata: Metadata = {
  title: "Contact Diamond Aire Mechanical | Cypress TX HVAC",
  description: `Contact Diamond Aire Mechanical for HVAC service in Cypress, TX and surrounding areas. Call ${CONTACT_INFO.phone} for AC repair, installation, and maintenance. 24/7 emergency service available.`,
  keywords: [
    "contact HVAC Cypress TX",
    "Diamond Aire phone number",
    "HVAC service request",
    "Cypress TX air conditioning",
    "emergency AC repair contact",
    "HVAC quote Cypress",
    "schedule HVAC service",
  ],
  openGraph: {
    title: "Contact Diamond Aire Mechanical | Cypress TX HVAC",
    description: `Contact Diamond Aire Mechanical for HVAC service in Cypress, TX. Call ${CONTACT_INFO.phone} for AC repair, installation, and maintenance. 24/7 emergency service available.`,
    type: "website",
    url: `${SITE_CONFIG.url}/contact`,
  },
  alternates: {
    canonical: `${SITE_CONFIG.url}/contact`,
  },
};

/* =============================================================================
   STRUCTURED DATA (JSON-LD)
   ============================================================================= */

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact Diamond Aire Mechanical",
  description: `Contact page for ${SITE_CONFIG.name} - HVAC services in Cypress, TX`,
  url: `${SITE_CONFIG.url}/contact`,
  mainEntity: {
    "@type": "LocalBusiness",
    name: SITE_CONFIG.name,
    telephone: CONTACT_INFO.phone,
    email: CONTACT_INFO.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: CONTACT_INFO.address.street,
      addressLocality: CONTACT_INFO.address.city,
      addressRegion: CONTACT_INFO.address.state,
      postalCode: CONTACT_INFO.address.zip,
      addressCountry: "US",
    },
    openingHours: CONTACT_INFO.hours.structured,
  },
};

/* =============================================================================
   CONTACT PAGE COMPONENT
   ============================================================================= */

export default function ContactPage() {
  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <ContactPageContent contactInfo={CONTACT_INFO} />
    </>
  );
}
