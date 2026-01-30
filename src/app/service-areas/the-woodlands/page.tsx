import type { Metadata } from "next";
import { CityPageTemplate } from "@/components/service-areas/CityPageTemplate";
import { SERVICE_AREAS } from "@/lib/constants";

/* =============================================================================
   SEO METADATA
   ============================================================================= */

export const metadata: Metadata = {
  title: "HVAC Services The Woodlands TX | AC Repair | Diamond Aire",
  description:
    "Diamond Aire provides expert HVAC services in The Woodlands, TX. Professional AC repair, installation, tune-ups, and heating services for Creekside, Alden Bridge, and Sterling Ridge. 24/7 emergency service. Call (281) 255-4141.",
  keywords: [
    "HVAC The Woodlands TX",
    "AC repair The Woodlands",
    "AC installation The Woodlands TX",
    "heating repair The Woodlands",
    "air conditioning The Woodlands Texas",
    "HVAC contractor The Woodlands",
    "AC tune-up The Woodlands TX",
    "emergency AC repair The Woodlands",
    "Diamond Aire The Woodlands",
    "Creekside HVAC",
    "Alden Bridge AC repair",
    "Sterling Ridge HVAC service",
    "Panther Creek air conditioning",
  ],
  openGraph: {
    title: "HVAC Services The Woodlands TX | AC Repair | Diamond Aire",
    description:
      "Diamond Aire provides expert HVAC services in The Woodlands, TX. Professional AC repair, installation, tune-ups, and heating services. 24/7 emergency service available.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "HVAC Services The Woodlands TX | Diamond Aire Mechanical",
    description:
      "Expert HVAC services in The Woodlands, TX. AC repair, installation, and maintenance for Creekside, Alden Bridge, and surrounding communities.",
  },
  alternates: {
    canonical: "/service-areas/the-woodlands",
  },
};

/* =============================================================================
   PAGE COMPONENT
   ============================================================================= */

/**
 * The Woodlands City Page
 *
 * Serves The Woodlands, TX area including villages like Creekside,
 * Alden Bridge, Sterling Ridge, and Panther Creek.
 */
export default function TheWoodlandsCityPage() {
  // Get The Woodlands data from constants
  const woodlandsData = SERVICE_AREAS.find((area) => area.slug === "the-woodlands");

  // Fallback data if not found (should never happen)
  const neighborhoods = woodlandsData?.neighborhoods || [
    "Creekside",
    "Alden Bridge",
    "Sterling Ridge",
    "Panther Creek",
  ];
  const zipCodes = woodlandsData?.zipCodes || ["77380", "77381", "77382"];

  // Custom intro paragraph for The Woodlands
  const introParagraph = `Diamond Aire Mechanical is proud to serve The Woodlands, TX and its beautiful village communities. As one of the most sought-after master-planned communities in Texas, The Woodlands is known for its tree-lined streets, excellent schools, and high quality of life. Our team understands that Woodlands residents expect premium service to match their exceptional community.

From the newer homes in Creekside to the established neighborhoods of Alden Bridge and Sterling Ridge, The Woodlands features diverse housing styles with varying HVAC needs. Our experienced technicians are familiar with everything from high-efficiency split systems in modern construction to complete system replacements in older homes. We're also experts in maintaining the comfort of larger Woodlands homes that require properly sized and balanced systems.

As a family-owned business serving the Northwest Houston area, we provide The Woodlands residents with honest, professional HVAC service without the high-pressure sales tactics. When you call Diamond Aire, you get real solutions at fair prices.`;

  return (
    <CityPageTemplate
      cityName="The Woodlands"
      neighborhoods={neighborhoods}
      zipCodes={zipCodes}
      metaTitle="HVAC Services The Woodlands TX | AC Repair | Diamond Aire"
      metaDescription="Diamond Aire provides expert HVAC services in The Woodlands, TX. Professional AC repair, installation, tune-ups, and heating services. 24/7 emergency service."
      introParagraph={introParagraph}
    />
  );
}
