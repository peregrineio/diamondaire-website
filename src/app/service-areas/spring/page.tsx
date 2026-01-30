import type { Metadata } from "next";
import { CityPageTemplate } from "@/components/service-areas/CityPageTemplate";
import { SERVICE_AREAS } from "@/lib/constants";

/* =============================================================================
   SEO METADATA
   ============================================================================= */

export const metadata: Metadata = {
  title: "HVAC Services Spring TX | AC Repair & Installation | Diamond Aire",
  description:
    "Diamond Aire provides expert HVAC services in Spring, TX. Professional AC repair, installation, tune-ups, and heating services for Klein, Champions, and Spring Branch. 24/7 emergency service. Call (281) 255-4141.",
  keywords: [
    "HVAC Spring TX",
    "AC repair Spring",
    "AC installation Spring TX",
    "heating repair Spring",
    "air conditioning Spring Texas",
    "HVAC contractor Spring",
    "AC tune-up Spring TX",
    "emergency AC repair Spring",
    "Diamond Aire Spring",
    "Klein HVAC",
    "Champions AC repair",
    "Spring Branch HVAC service",
    "Gleannloch Farms air conditioning",
  ],
  openGraph: {
    title: "HVAC Services Spring TX | AC Repair & Installation | Diamond Aire",
    description:
      "Diamond Aire provides expert HVAC services in Spring, TX. Professional AC repair, installation, tune-ups, and heating services. 24/7 emergency service available.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "HVAC Services Spring TX | Diamond Aire Mechanical",
    description:
      "Expert HVAC services in Spring, TX. AC repair, installation, and maintenance for Klein, Champions, and surrounding communities.",
  },
  alternates: {
    canonical: "/service-areas/spring",
  },
};

/* =============================================================================
   PAGE COMPONENT
   ============================================================================= */

/**
 * Spring City Page
 *
 * Serves the Spring, TX area including neighborhoods like Klein,
 * Champions, Spring Branch, and Gleannloch Farms.
 */
export default function SpringCityPage() {
  // Get Spring data from constants
  const springData = SERVICE_AREAS.find((area) => area.slug === "spring");

  // Fallback data if not found (should never happen)
  const neighborhoods = springData?.neighborhoods || [
    "Klein",
    "Champions",
    "Spring Branch",
    "Gleannloch Farms",
  ];
  const zipCodes = springData?.zipCodes || ["77379", "77389"];

  // Custom intro paragraph for Spring
  const introParagraph = `Diamond Aire Mechanical is proud to serve Spring, TX and its diverse communities. From the award-winning Klein ISD neighborhoods to the established Champions area, Spring offers a wonderful quality of life for families. Our team understands the HVAC needs of Spring residents and the importance of keeping your home comfortable throughout our hot Texas summers.

Spring's rapid growth means a mix of housing from different eras, each with unique HVAC requirements. Whether you have a newer home in Gleannloch Farms needing routine maintenance or an established property in Champions requiring system upgrades, our experienced technicians have the expertise to handle it all.

As a family-owned business serving the Northwest Houston area, we've built our reputation on honest service and fair pricing. When your AC breaks down on a sweltering August afternoon, you can count on Diamond Aire for fast, reliable service.`;

  return (
    <CityPageTemplate
      cityName="Spring"
      neighborhoods={neighborhoods}
      zipCodes={zipCodes}
      metaTitle="HVAC Services Spring TX | AC Repair & Installation | Diamond Aire"
      metaDescription="Diamond Aire provides expert HVAC services in Spring, TX. Professional AC repair, installation, tune-ups, and heating services. 24/7 emergency service."
      introParagraph={introParagraph}
    />
  );
}
