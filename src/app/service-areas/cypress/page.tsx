import type { Metadata } from "next";
import { CityPageTemplate } from "@/components/service-areas/CityPageTemplate";
import { SERVICE_AREAS } from "@/lib/constants";

/* =============================================================================
   SEO METADATA
   ============================================================================= */

export const metadata: Metadata = {
  title: "HVAC Services Cypress TX | AC Repair & Installation | Diamond Aire",
  description:
    "Diamond Aire Mechanical is your trusted HVAC company in Cypress, TX. As our headquarters location, we provide the fastest response times for AC repair, installation, and maintenance. 24/7 emergency service. Call (281) 255-4141.",
  keywords: [
    "HVAC Cypress TX",
    "AC repair Cypress",
    "AC installation Cypress TX",
    "heating repair Cypress",
    "air conditioning Cypress Texas",
    "HVAC contractor Cypress",
    "AC tune-up Cypress TX",
    "emergency AC repair Cypress",
    "Diamond Aire Cypress",
    "Bridgeland HVAC",
    "Towne Lake AC repair",
    "Fairfield HVAC service",
    "Lakeland Village air conditioning",
  ],
  openGraph: {
    title: "HVAC Services Cypress TX | AC Repair & Installation | Diamond Aire",
    description:
      "Diamond Aire Mechanical is your trusted HVAC company in Cypress, TX. As our headquarters location, we provide the fastest response times for AC repair, installation, and maintenance.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "HVAC Services Cypress TX | Diamond Aire Mechanical",
    description:
      "Your trusted HVAC company headquartered in Cypress, TX. Fast response times, expert service.",
  },
  alternates: {
    canonical: "/service-areas/cypress",
  },
};

/* =============================================================================
   PAGE COMPONENT
   ============================================================================= */

/**
 * Cypress City Page - Flagship Location
 *
 * This is Diamond Aire Mechanical's headquarters and primary service area.
 * The page emphasizes that the company is based in Cypress with the fastest
 * response times to local residents.
 */
export default function CypressCityPage() {
  // Get Cypress data from constants
  const cypressData = SERVICE_AREAS.find((area) => area.slug === "cypress");

  // Fallback data if not found (should never happen)
  const neighborhoods = cypressData?.neighborhoods || [
    "Bridgeland",
    "Towne Lake",
    "Fairfield",
    "Lakeland Village",
  ];
  const zipCodes = cypressData?.zipCodes || ["77429", "77433"];

  // Custom intro paragraph for the flagship location
  const introParagraph = `Diamond Aire Mechanical is proud to call Cypress, TX home. As our headquarters location, Cypress residents enjoy the fastest response times and most convenient scheduling options we offer. With over 30 years of combined experience serving the Northwest Houston area, we've built our reputation on honest service, fair pricing, and treating every customer like family.

Our technicians live and work in the Cypress community, which means we understand the unique HVAC challenges that come with our Texas climate - from the brutal summer heat that pushes AC systems to their limits, to the occasional winter freeze that demands reliable heating. Whether you're in Bridgeland, Towne Lake, Fairfield, or Lakeland Village, you can count on Diamond Aire for prompt, professional HVAC service.

As a family-owned business headquartered right here in Cypress, we're invested in our community's comfort. We're not just your HVAC company - we're your neighbors.`;

  return (
    <CityPageTemplate
      cityName="Cypress"
      neighborhoods={neighborhoods}
      zipCodes={zipCodes}
      metaTitle="HVAC Services Cypress TX | AC Repair & Installation | Diamond Aire"
      metaDescription="Diamond Aire Mechanical is your trusted HVAC company in Cypress, TX. As our headquarters location, we provide the fastest response times for AC repair, installation, and maintenance."
      introParagraph={introParagraph}
    />
  );
}
