import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { HeroSection, ValuePropsSection, ServicesSection } from "@/components/home";
import {
  MembershipCTASectionSkeleton,
  ReviewsSectionSkeleton,
  ServiceAreasSectionSkeleton,
  ContactFormSectionSkeleton,
} from "@/components/home/loading";

/**
 * Homepage SEO Metadata
 * Optimized for local HVAC searches in Cypress, TX area
 */
export const metadata: Metadata = {
  title: "AC Repair Cypress TX | Diamond Aire Mechanical | 24/7 HVAC",
  description:
    "Family-owned HVAC experts serving Cypress TX since 1993. Fast, affordable AC repair, installation, and maintenance. 24/7 emergency service. Call (281) 255-4141",
  keywords: [
    "AC repair Cypress TX",
    "HVAC Cypress TX",
    "air conditioning repair",
    "AC installation Cypress",
    "24/7 emergency AC repair",
    "heating repair Cypress TX",
    "Diamond Aire Mechanical",
    "HVAC service near me",
  ],
  openGraph: {
    title: "AC Repair Cypress TX | Diamond Aire Mechanical | 24/7 HVAC",
    description:
      "Family-owned HVAC experts serving Cypress TX since 1993. Fast, affordable AC repair, installation, and maintenance. 24/7 emergency service.",
    type: "website",
    locale: "en_US",
    siteName: "Diamond Aire Mechanical",
  },
  twitter: {
    card: "summary_large_image",
    title: "AC Repair Cypress TX | Diamond Aire Mechanical | 24/7 HVAC",
    description:
      "Family-owned HVAC experts serving Cypress TX since 1993. Fast, affordable AC repair, installation, and maintenance.",
  },
  alternates: {
    canonical: "https://diamondairemechanical.com",
  },
};

/* =============================================================================
   DYNAMIC IMPORTS FOR CODE SPLITTING

   Below-the-fold components are dynamically imported to reduce initial bundle
   size and improve Time to Interactive (TTI). These components load with
   skeleton placeholders for smooth progressive rendering.
   ============================================================================= */

const MembershipCTASection = dynamic(
  () => import("@/components/home/MembershipCTASection"),
  {
    loading: () => <MembershipCTASectionSkeleton />,
    ssr: true,
  }
);

const ReviewsSection = dynamic(
  () => import("@/components/home/ReviewsSection"),
  {
    loading: () => <ReviewsSectionSkeleton />,
    ssr: true,
  }
);

const ServiceAreasSection = dynamic(
  () => import("@/components/home/ServiceAreasSection"),
  {
    loading: () => <ServiceAreasSectionSkeleton />,
    ssr: true,
  }
);

const ContactFormSection = dynamic(
  () => import("@/components/home/ContactFormSection"),
  {
    loading: () => <ContactFormSectionSkeleton />,
    ssr: true,
  }
);

/**
 * Homepage Component
 *
 * Assembles all homepage sections in the correct order:
 * 1. HeroSection - Full viewport hero with headline and CTAs (static import - above fold)
 * 2. ValuePropsSection - 3 value proposition cards (static import - above fold)
 * 3. ServicesSection - 4 service cards grid (static import - visible on scroll)
 * 4. MembershipCTASection - VIP membership call-to-action (dynamic import)
 * 5. ReviewsSection - Customer testimonials from Google (dynamic import)
 * 6. ServiceAreasSection - Map and service area grid (dynamic import)
 * 7. ContactFormSection - Contact form with company info (dynamic import)
 *
 * Above-the-fold content (Hero, Value Props, Services) is statically imported
 * for immediate rendering. Below-the-fold content uses dynamic imports with
 * skeleton loading states for optimal performance.
 */
export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Above-the-fold content - Critical Path */}
      <HeroSection />
      <ValuePropsSection />
      <ServicesSection />

      {/* Below-the-fold content - Dynamically Loaded */}
      <MembershipCTASection />
      <ReviewsSection />
      <ServiceAreasSection />
      <ContactFormSection />
    </div>
  );
}
