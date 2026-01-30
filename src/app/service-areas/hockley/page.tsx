import type { Metadata } from "next";
import { CityPageTemplate } from "@/components/service-areas/CityPageTemplate";
import { SERVICE_AREAS } from "@/lib/constants";

/* =============================================================================
   SEO METADATA
   ============================================================================= */

export const metadata: Metadata = {
  title: "HVAC Services Hockley TX | AC Repair & Installation | Diamond Aire",
  description:
    "Diamond Aire provides expert HVAC services in Hockley, TX. Professional AC repair, installation, tune-ups, and heating services for rural Hockley and surrounding areas. 24/7 emergency service. Call (281) 255-4141.",
  keywords: [
    "HVAC Hockley TX",
    "AC repair Hockley",
    "AC installation Hockley TX",
    "heating repair Hockley",
    "air conditioning Hockley Texas",
    "HVAC contractor Hockley",
    "AC tune-up Hockley TX",
    "emergency AC repair Hockley",
    "Diamond Aire Hockley",
    "rural Hockley HVAC",
    "Hockley Heights AC repair",
  ],
  openGraph: {
    title: "HVAC Services Hockley TX | AC Repair & Installation | Diamond Aire",
    description:
      "Diamond Aire provides expert HVAC services in Hockley, TX. Professional AC repair, installation, tune-ups, and heating services. 24/7 emergency service available.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "HVAC Services Hockley TX | Diamond Aire Mechanical",
    description:
      "Expert HVAC services in Hockley, TX. AC repair, installation, and maintenance for rural properties and surrounding areas.",
  },
  alternates: {
    canonical: "/service-areas/hockley",
  },
};

/* =============================================================================
   PAGE COMPONENT
   ============================================================================= */

/**
 * Hockley City Page
 *
 * Serves the Hockley, TX area including rural properties and
 * surrounding communities.
 */
export default function HockleyCityPage() {
  // Get Hockley data from constants
  const hockleyData = SERVICE_AREAS.find((area) => area.slug === "hockley");

  // Fallback data if not found (should never happen)
  const neighborhoods = hockleyData?.neighborhoods || [
    "Rural Hockley",
    "Hockley Heights",
  ];
  const zipCodes = hockleyData?.zipCodes || ["77447"];

  // Custom intro paragraph for Hockley
  const introParagraph = `Diamond Aire Mechanical is proud to serve Hockley, TX and its rural communities. Located in the heart of Waller County, Hockley offers residents the peace and space of country living while still being close to the amenities of Northwest Houston. We understand that rural properties often have unique HVAC challenges, from larger homes that require properly sized systems to properties with limited access that need experienced technicians.

Our team is equipped to handle the HVAC needs of Hockley's diverse properties, whether you have a sprawling ranch home, a farmhouse, or a newer subdivision property. We service all types of systems and understand the importance of reliable heating and cooling when the nearest HVAC company might otherwise be a long drive away.

As a family-owned business based nearby in Cypress, we provide Hockley residents with prompt, professional service. When your AC goes out on a hot summer day, you won't be waiting hours for help - Diamond Aire responds quickly to keep your family comfortable.`;

  return (
    <CityPageTemplate
      cityName="Hockley"
      neighborhoods={neighborhoods}
      zipCodes={zipCodes}
      metaTitle="HVAC Services Hockley TX | AC Repair & Installation | Diamond Aire"
      metaDescription="Diamond Aire provides expert HVAC services in Hockley, TX. Professional AC repair, installation, tune-ups, and heating services. 24/7 emergency service."
      introParagraph={introParagraph}
    />
  );
}
