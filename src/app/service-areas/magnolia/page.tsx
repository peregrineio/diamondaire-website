import type { Metadata } from "next";
import { CityPageTemplate } from "@/components/service-areas/CityPageTemplate";
import { SERVICE_AREAS } from "@/lib/constants";

/* =============================================================================
   SEO METADATA
   ============================================================================= */

export const metadata: Metadata = {
  title: "HVAC Services Magnolia TX | AC Repair & Installation | Diamond Aire",
  description:
    "Diamond Aire provides expert HVAC services in Magnolia, TX. Professional AC repair, installation, tune-ups, and heating services for Magnolia Ridge, Pinehurst, and Canyon Gate. 24/7 emergency service. Call (281) 255-4141.",
  keywords: [
    "HVAC Magnolia TX",
    "AC repair Magnolia",
    "AC installation Magnolia TX",
    "heating repair Magnolia",
    "air conditioning Magnolia Texas",
    "HVAC contractor Magnolia",
    "AC tune-up Magnolia TX",
    "emergency AC repair Magnolia",
    "Diamond Aire Magnolia",
    "Magnolia Ridge HVAC",
    "Pinehurst AC repair",
    "Canyon Gate HVAC service",
  ],
  openGraph: {
    title: "HVAC Services Magnolia TX | AC Repair & Installation | Diamond Aire",
    description:
      "Diamond Aire provides expert HVAC services in Magnolia, TX. Professional AC repair, installation, tune-ups, and heating services. 24/7 emergency service available.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "HVAC Services Magnolia TX | Diamond Aire Mechanical",
    description:
      "Expert HVAC services in Magnolia, TX. AC repair, installation, and maintenance for Magnolia Ridge, Pinehurst, and surrounding communities.",
  },
  alternates: {
    canonical: "/service-areas/magnolia",
  },
};

/* =============================================================================
   PAGE COMPONENT
   ============================================================================= */

/**
 * Magnolia City Page
 *
 * Serves the Magnolia, TX area including neighborhoods like Magnolia Ridge,
 * Pinehurst, and Canyon Gate.
 */
export default function MagnoliaCityPage() {
  // Get Magnolia data from constants
  const magnoliaData = SERVICE_AREAS.find((area) => area.slug === "magnolia");

  // Fallback data if not found (should never happen)
  const neighborhoods = magnoliaData?.neighborhoods || [
    "Magnolia Ridge",
    "Pinehurst",
    "Canyon Gate",
  ];
  const zipCodes = magnoliaData?.zipCodes || ["77354", "77355"];

  // Custom intro paragraph for Magnolia
  const introParagraph = `Diamond Aire Mechanical is proud to serve Magnolia, TX and its growing communities. Nestled in Montgomery County, Magnolia has experienced tremendous growth in recent years, attracting families seeking larger lots and a more relaxed pace of life while remaining connected to Houston. From established neighborhoods like Pinehurst to newer developments in Canyon Gate, Magnolia offers a wonderful place to call home.

Our team is experienced with the diverse housing stock in Magnolia, from custom-built homes on acreage to newer construction in planned communities. We understand that Magnolia homeowners value reliable service providers who will be there when needed - especially during those brutal Texas summer months when your AC system works hardest.

As a family-owned business serving the Northwest Houston area, we provide Magnolia residents with honest, professional HVAC service. No pressure sales, no hidden fees - just straightforward solutions to keep your home comfortable year-round.`;

  return (
    <CityPageTemplate
      cityName="Magnolia"
      neighborhoods={neighborhoods}
      zipCodes={zipCodes}
      metaTitle="HVAC Services Magnolia TX | AC Repair & Installation | Diamond Aire"
      metaDescription="Diamond Aire provides expert HVAC services in Magnolia, TX. Professional AC repair, installation, tune-ups, and heating services. 24/7 emergency service."
      introParagraph={introParagraph}
    />
  );
}
