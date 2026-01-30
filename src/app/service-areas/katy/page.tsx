import type { Metadata } from "next";
import { CityPageTemplate } from "@/components/service-areas/CityPageTemplate";
import { SERVICE_AREAS } from "@/lib/constants";

/* =============================================================================
   SEO METADATA
   ============================================================================= */

export const metadata: Metadata = {
  title: "HVAC Services Katy TX | AC Repair & Installation | Diamond Aire",
  description:
    "Diamond Aire provides expert HVAC services in Katy, TX. Professional AC repair, installation, tune-ups, and heating services for Cinco Ranch, Seven Meadows, Firethorne, and Elyson. 24/7 emergency service. Call (281) 255-4141.",
  keywords: [
    "HVAC Katy TX",
    "AC repair Katy",
    "AC installation Katy TX",
    "heating repair Katy",
    "air conditioning Katy Texas",
    "HVAC contractor Katy",
    "AC tune-up Katy TX",
    "emergency AC repair Katy",
    "Diamond Aire Katy",
    "Cinco Ranch HVAC",
    "Seven Meadows AC repair",
    "Firethorne HVAC service",
    "Elyson air conditioning",
  ],
  openGraph: {
    title: "HVAC Services Katy TX | AC Repair & Installation | Diamond Aire",
    description:
      "Diamond Aire provides expert HVAC services in Katy, TX. Professional AC repair, installation, tune-ups, and heating services. 24/7 emergency service available.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "HVAC Services Katy TX | Diamond Aire Mechanical",
    description:
      "Expert HVAC services in Katy, TX. AC repair, installation, and maintenance for Cinco Ranch, Seven Meadows, and surrounding communities.",
  },
  alternates: {
    canonical: "/service-areas/katy",
  },
};

/* =============================================================================
   PAGE COMPONENT
   ============================================================================= */

/**
 * Katy City Page
 *
 * Serves the Katy, TX area including major master-planned communities
 * like Cinco Ranch, Seven Meadows, Firethorne, and Elyson.
 */
export default function KatyCityPage() {
  // Get Katy data from constants
  const katyData = SERVICE_AREAS.find((area) => area.slug === "katy");

  // Fallback data if not found (should never happen)
  const neighborhoods = katyData?.neighborhoods || [
    "Cinco Ranch",
    "Seven Meadows",
    "Firethorne",
    "Elyson",
  ];
  const zipCodes = katyData?.zipCodes || ["77449", "77450", "77493", "77494"];

  // Custom intro paragraph for Katy
  const introParagraph = `Diamond Aire Mechanical is proud to serve Katy, TX and its thriving communities. As one of the fastest-growing areas in the Greater Houston region, Katy is home to beautiful master-planned neighborhoods like Cinco Ranch, Seven Meadows, Firethorne, and Elyson. We understand that Katy homeowners expect reliable, high-quality HVAC service to keep their families comfortable year-round.

Our experienced technicians are familiar with the diverse housing stock in Katy, from newer construction in Elyson to established homes in Cinco Ranch. Whether you need emergency AC repair during a summer heat wave, a new energy-efficient system installation, or routine maintenance to keep your HVAC running at peak performance, Diamond Aire delivers honest service at fair prices.

As a family-owned business serving the Northwest Houston area, we treat every Katy customer like a neighbor. No pressure sales, no hidden fees - just reliable HVAC service you can count on.`;

  return (
    <CityPageTemplate
      cityName="Katy"
      neighborhoods={neighborhoods}
      zipCodes={zipCodes}
      metaTitle="HVAC Services Katy TX | AC Repair & Installation | Diamond Aire"
      metaDescription="Diamond Aire provides expert HVAC services in Katy, TX. Professional AC repair, installation, tune-ups, and heating services. 24/7 emergency service."
      introParagraph={introParagraph}
    />
  );
}
