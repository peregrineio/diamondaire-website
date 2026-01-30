import type { Metadata } from "next";
import {
  SITE_CONFIG,
  CONTACT_INFO,
  BRAND_PARTNERS,
} from "@/lib/constants";
import { AboutPageAnimations } from "./AboutPageAnimations";

/* =============================================================================
   SEO METADATA
   ============================================================================= */

export const metadata: Metadata = {
  title: "About Diamond Aire Mechanical | Cypress TX HVAC Experts",
  description:
    "Meet the team at Diamond Aire Mechanical - family-owned HVAC experts serving Cypress, TX since 1993. 30+ years experience, licensed technicians, 24/7 emergency service. Call (281) 255-4141.",
  keywords: [
    "about Diamond Aire Mechanical",
    "HVAC company Cypress TX",
    "family owned HVAC",
    "Houston HVAC experts",
    "Cypress air conditioning",
    "local HVAC contractor",
    "HVAC service history",
  ],
  openGraph: {
    title: "About Diamond Aire Mechanical | Cypress TX HVAC Experts",
    description:
      "Meet the team at Diamond Aire Mechanical - family-owned HVAC experts serving Cypress, TX since 1993. 30+ years experience, licensed technicians.",
    type: "website",
  },
  alternates: {
    canonical: "/about-us",
  },
};

/* =============================================================================
   ABOUT US PAGE COMPONENT
   ============================================================================= */

export default function AboutUsPage() {
  return (
    <AboutPageAnimations
      siteConfig={SITE_CONFIG}
      contactInfo={CONTACT_INFO}
      brandPartners={[...BRAND_PARTNERS]}
    />
  );
}
