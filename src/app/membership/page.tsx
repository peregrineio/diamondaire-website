import type { Metadata } from "next";
import { CONTACT_INFO } from "@/lib/constants";
import { MembershipPageContent } from "./MembershipPageContent";

/* =============================================================================
   SEO METADATA
   ============================================================================= */

export const metadata: Metadata = {
  title: "HVAC Maintenance Plan Cypress TX | Diamond Aire Membership",
  description:
    "Join Diamond Aire's VIP Membership Program for priority HVAC service, 10% off repairs, no diagnostic charges, and seasonal tune-ups. Protect your investment. Call (281) 255-4141.",
  keywords: [
    "HVAC maintenance plan Cypress TX",
    "AC maintenance membership",
    "HVAC service plan",
    "Diamond Aire VIP membership",
    "AC tune-up plan",
    "heating maintenance plan",
    "preventive HVAC maintenance",
    "HVAC membership program",
    "Cypress TX HVAC service",
    "annual AC maintenance",
  ],
  openGraph: {
    title: "HVAC Maintenance Plan Cypress TX | Diamond Aire Membership",
    description:
      "Join Diamond Aire's VIP Membership Program for priority service, savings, and peace of mind. Seasonal tune-ups included. Call (281) 255-4141.",
    type: "website",
  },
  alternates: {
    canonical: "/membership",
  },
};

/* =============================================================================
   PAGE COMPONENT
   ============================================================================= */

export default function MembershipPage() {
  return <MembershipPageContent contactInfo={CONTACT_INFO} />;
}
