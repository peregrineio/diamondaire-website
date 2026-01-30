import type { Metadata } from "next";
import { CONTACT_INFO } from "@/lib/constants";
import { FAQsPageContent } from "./FAQsPageContent";

/* =============================================================================
   SEO METADATA
   ============================================================================= */

export const metadata: Metadata = {
  title: "HVAC FAQs Cypress TX | Diamond Aire Mechanical",
  description:
    "Get answers to common HVAC questions about air conditioning repair, installation, maintenance, and heating services in Cypress, TX. Learn about our services, pricing, and more. Call (281) 255-4141.",
  keywords: [
    "HVAC FAQs Cypress TX",
    "AC repair questions",
    "HVAC maintenance questions",
    "air conditioning FAQ",
    "heating FAQ",
    "HVAC service questions",
    "AC installation questions",
    "mini split FAQ",
    "HVAC pricing questions",
    "Diamond Aire FAQ",
  ],
  openGraph: {
    title: "HVAC FAQs Cypress TX | Diamond Aire Mechanical",
    description:
      "Get answers to common HVAC questions about air conditioning repair, installation, maintenance, and heating services. Call (281) 255-4141.",
    type: "website",
  },
  alternates: {
    canonical: "/faqs",
  },
};

/* =============================================================================
   FAQ STRUCTURED DATA (JSON-LD)
   ============================================================================= */

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What HVAC services do you offer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We offer comprehensive HVAC services including AC repair, AC installation and replacement, AC tune-ups and maintenance, heating repair and installation, mini split systems, and 24/7 emergency services. We service all major brands and provide solutions for both residential and light commercial properties.",
      },
    },
    {
      "@type": "Question",
      name: "Are your technicians certified?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, all our technicians are fully licensed, insured, and certified. They undergo regular training to stay current with the latest HVAC technologies and best practices. We're proud of our team's expertise and professionalism.",
      },
    },
    {
      "@type": "Question",
      name: "What brands do you work with?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We work with all major HVAC brands including Ruud, Rheem, Goodman, Daikin, Carrier, American Standard, Amana, and more. Whether you need repairs on an existing system or want to install a new unit, we have the expertise to help.",
      },
    },
    {
      "@type": "Question",
      name: "Do you offer warranties?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, we stand behind our work. We offer warranties on all installations and repairs. New equipment comes with manufacturer warranties, and we provide additional labor warranties. Ask our team for specific warranty details on your service.",
      },
    },
    {
      "@type": "Question",
      name: "How often should I get an AC tune-up?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We recommend getting your AC system tuned up at least once a year, ideally in the spring before the cooling season begins. Regular maintenance helps prevent breakdowns, improves efficiency, extends system life, and can reduce energy bills by 15-25%.",
      },
    },
    {
      "@type": "Question",
      name: "Do you offer free estimates?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, we offer free estimates for AC installation and replacement projects. For repairs, we charge a diagnostic fee that is waived if you proceed with the repair. Our pricing is always transparent with no hidden fees or surprise charges.",
      },
    },
    {
      "@type": "Question",
      name: "Are there financing options available?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, we offer flexible financing options through Wells Fargo to help make your HVAC investment more affordable. We have plans to fit various budgets, including options with low monthly payments. Contact us to learn about current financing promotions.",
      },
    },
  ],
};

/* =============================================================================
   PAGE COMPONENT
   ============================================================================= */

export default function FAQsPage() {
  return (
    <>
      {/* FAQ Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
      />
      <FAQsPageContent contactInfo={CONTACT_INFO} />
    </>
  );
}
