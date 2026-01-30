import type { Metadata } from "next";
import { CityPageTemplate } from "@/components/service-areas/CityPageTemplate";
import { SERVICE_AREAS } from "@/lib/constants";

/* =============================================================================
   SEO METADATA
   ============================================================================= */

export const metadata: Metadata = {
  title: "HVAC Services Waller TX | AC Repair & Installation | Diamond Aire",
  description:
    "Diamond Aire provides expert HVAC services in Waller, TX. Professional AC repair, installation, tune-ups, and heating services for Downtown Waller, Fieldstore, and surrounding areas. 24/7 emergency service. Call (281) 255-4141.",
  keywords: [
    "HVAC Waller TX",
    "AC repair Waller",
    "AC installation Waller TX",
    "heating repair Waller",
    "air conditioning Waller Texas",
    "HVAC contractor Waller",
    "AC tune-up Waller TX",
    "emergency AC repair Waller",
    "Diamond Aire Waller",
    "Downtown Waller HVAC",
    "Fieldstore AC repair",
    "Fields Store HVAC service",
  ],
  openGraph: {
    title: "HVAC Services Waller TX | AC Repair & Installation | Diamond Aire",
    description:
      "Diamond Aire provides expert HVAC services in Waller, TX. Professional AC repair, installation, tune-ups, and heating services. 24/7 emergency service available.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "HVAC Services Waller TX | Diamond Aire Mechanical",
    description:
      "Expert HVAC services in Waller, TX. AC repair, installation, and maintenance for Downtown Waller, Fieldstore, and surrounding areas.",
  },
  alternates: {
    canonical: "/service-areas/waller",
  },
};

/* =============================================================================
   PAGE COMPONENT
   ============================================================================= */

/**
 * Waller City Page
 *
 * Serves the Waller, TX area including Downtown Waller, Fieldstore,
 * and Fields Store communities.
 */
export default function WallerCityPage() {
  // Get Waller data from constants
  const wallerData = SERVICE_AREAS.find((area) => area.slug === "waller");

  // Fallback data if not found (should never happen)
  const neighborhoods = wallerData?.neighborhoods || [
    "Downtown Waller",
    "Fieldstore",
    "Fields Store",
  ];
  const zipCodes = wallerData?.zipCodes || ["77484"];

  // Custom intro paragraph for Waller
  const introParagraph = `Diamond Aire Mechanical is proud to serve Waller, TX and its tight-knit community. As the county seat of Waller County, this historic Texas town offers residents a true small-town atmosphere with easy access to the Houston metropolitan area. From the charming downtown district to the surrounding rural properties, Waller is a community where neighbors look out for each other.

Our team understands the HVAC needs of Waller's diverse properties. Whether you have a historic home in downtown Waller that needs careful system upgrades or a newer property in the surrounding area requiring routine maintenance, our experienced technicians deliver professional service with a personal touch.

As a family-owned business based nearby in Cypress, we share the values of hard work and honest service that Waller residents appreciate. When your heating or cooling system needs attention, you can count on Diamond Aire for prompt, reliable service at fair prices. We treat every customer like a neighbor - because in our service area, you are.`;

  return (
    <CityPageTemplate
      cityName="Waller"
      neighborhoods={neighborhoods}
      zipCodes={zipCodes}
      metaTitle="HVAC Services Waller TX | AC Repair & Installation | Diamond Aire"
      metaDescription="Diamond Aire provides expert HVAC services in Waller, TX. Professional AC repair, installation, tune-ups, and heating services. 24/7 emergency service."
      introParagraph={introParagraph}
    />
  );
}
