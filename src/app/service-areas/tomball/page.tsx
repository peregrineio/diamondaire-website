import type { Metadata } from "next";
import { CityPageTemplate } from "@/components/service-areas/CityPageTemplate";
import { SERVICE_AREAS } from "@/lib/constants";

/* =============================================================================
   SEO METADATA
   ============================================================================= */

export const metadata: Metadata = {
  title: "HVAC Services Tomball TX | AC Repair & Installation | Diamond Aire",
  description:
    "Diamond Aire provides expert HVAC services in Tomball, TX. Professional AC repair, installation, tune-ups, and heating services for Northpointe, Lakewood Forest, and Rosehill Reserve. 24/7 emergency service. Call (281) 255-4141.",
  keywords: [
    "HVAC Tomball TX",
    "AC repair Tomball",
    "AC installation Tomball TX",
    "heating repair Tomball",
    "air conditioning Tomball Texas",
    "HVAC contractor Tomball",
    "AC tune-up Tomball TX",
    "emergency AC repair Tomball",
    "Diamond Aire Tomball",
    "Northpointe HVAC",
    "Lakewood Forest AC repair",
    "Rosehill Reserve HVAC service",
  ],
  openGraph: {
    title: "HVAC Services Tomball TX | AC Repair & Installation | Diamond Aire",
    description:
      "Diamond Aire provides expert HVAC services in Tomball, TX. Professional AC repair, installation, tune-ups, and heating services. 24/7 emergency service available.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "HVAC Services Tomball TX | Diamond Aire Mechanical",
    description:
      "Expert HVAC services in Tomball, TX. AC repair, installation, and maintenance for Northpointe, Lakewood Forest, and surrounding communities.",
  },
  alternates: {
    canonical: "/service-areas/tomball",
  },
};

/* =============================================================================
   PAGE COMPONENT
   ============================================================================= */

/**
 * Tomball City Page
 *
 * Serves the Tomball, TX area including neighborhoods like Northpointe,
 * Lakewood Forest, and Rosehill Reserve.
 */
export default function TomballCityPage() {
  // Get Tomball data from constants
  const tomballData = SERVICE_AREAS.find((area) => area.slug === "tomball");

  // Fallback data if not found (should never happen)
  const neighborhoods = tomballData?.neighborhoods || [
    "Northpointe",
    "Lakewood Forest",
    "Rosehill Reserve",
  ];
  const zipCodes = tomballData?.zipCodes || ["77375", "77377"];

  // Custom intro paragraph for Tomball
  const introParagraph = `Diamond Aire Mechanical is proud to serve Tomball, TX and its charming communities. Known for its historic downtown and family-friendly neighborhoods, Tomball combines small-town charm with modern amenities. Our team understands the HVAC needs of Tomball residents, from the established homes in Lakewood Forest to the newer developments in Rosehill Reserve.

Tomball's hot Texas summers demand reliable air conditioning, and our experienced technicians are ready to keep your home comfortable. Whether you need emergency AC repair, a complete system replacement, or routine maintenance to prevent breakdowns, Diamond Aire provides prompt, professional service at fair prices.

As a family-owned business serving the Northwest Houston area, we treat every Tomball customer like a neighbor. We're just a short drive away, which means faster response times when you need us most.`;

  return (
    <CityPageTemplate
      cityName="Tomball"
      neighborhoods={neighborhoods}
      zipCodes={zipCodes}
      metaTitle="HVAC Services Tomball TX | AC Repair & Installation | Diamond Aire"
      metaDescription="Diamond Aire provides expert HVAC services in Tomball, TX. Professional AC repair, installation, tune-ups, and heating services. 24/7 emergency service."
      introParagraph={introParagraph}
    />
  );
}
