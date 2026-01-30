import type { Metadata } from "next";
import { CONTACT_INFO } from "@/lib/constants";
import { FinancingPageContent } from "./FinancingPageContent";

/* =============================================================================
   SEO METADATA
   ============================================================================= */

export const metadata: Metadata = {
  title: "HVAC Financing Cypress TX | 0% Interest Options | Diamond Aire",
  description:
    "Affordable HVAC financing in Cypress TX. Quick approval, no money down, low monthly payments. Upgrade your comfort without breaking the bank. Apply online through Wells Fargo or call (281) 255-4141.",
  keywords: [
    "HVAC financing Cypress TX",
    "AC financing Houston",
    "air conditioning payment plans",
    "HVAC payment options",
    "0% interest HVAC financing",
    "Wells Fargo HVAC financing",
    "affordable AC installation",
    "HVAC financing near me",
    "AC unit financing",
    "heating system financing",
  ],
  openGraph: {
    title: "HVAC Financing Cypress TX | 0% Interest Options | Diamond Aire",
    description:
      "Affordable HVAC financing with quick approval and low monthly payments. Apply online through Wells Fargo or call (281) 255-4141.",
    type: "website",
  },
  alternates: {
    canonical: "/financing",
  },
};

/* =============================================================================
   PAGE COMPONENT
   ============================================================================= */

export default function FinancingPage() {
  return <FinancingPageContent contactInfo={CONTACT_INFO} />;
}
