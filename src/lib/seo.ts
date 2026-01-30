/**
 * SEO Utilities
 * Diamond Aire Mechanical Website
 *
 * Comprehensive SEO helper functions for generating metadata,
 * schema markup, and other SEO-related configurations.
 */

import type { Metadata } from "next";
import { SITE_CONFIG, CONTACT_INFO } from "./constants";

/* =============================================================================
   TYPES
   ============================================================================= */

export interface PageSEO {
  title: string;
  description: string;
  keywords?: string[];
  canonical?: string;
  ogImage?: string;
  noIndex?: boolean;
}

export interface ServiceSchemaSEO {
  name: string;
  description: string;
  areaServed?: string[];
  offers?: {
    price?: string;
    priceCurrency?: string;
  };
}

export interface FAQItem {
  question: string;
  answer: string;
}

/* =============================================================================
   CONSTANTS
   ============================================================================= */

const BASE_URL = SITE_CONFIG.url;
const DEFAULT_OG_IMAGE = `${BASE_URL}/images/og-image.jpg`;
const COMPANY_NAME = SITE_CONFIG.name;

/* =============================================================================
   METADATA GENERATOR
   ============================================================================= */

/**
 * Generate page-specific metadata with all required SEO properties
 *
 * @param seo - SEO configuration for the page
 * @returns Complete Metadata object for Next.js
 *
 * @example
 * export const metadata = generateMetadata({
 *   title: "AC Repair Cypress TX",
 *   description: "Expert AC repair in Cypress TX...",
 *   keywords: ["AC repair", "Cypress TX"],
 *   canonical: "/ac-repair"
 * });
 */
export function generateMetadata(seo: PageSEO): Metadata {
  const {
    title,
    description,
    keywords = [],
    canonical,
    ogImage = DEFAULT_OG_IMAGE,
    noIndex = false,
  } = seo;

  // Ensure title is under 60 characters
  const truncatedTitle =
    title.length > 60 ? title.substring(0, 57) + "..." : title;

  // Ensure description is under 160 characters
  const truncatedDescription =
    description.length > 160 ? description.substring(0, 157) + "..." : description;

  const canonicalUrl = canonical
    ? `${BASE_URL}${canonical.startsWith("/") ? canonical : `/${canonical}`}`
    : BASE_URL;

  return {
    title: truncatedTitle,
    description: truncatedDescription,
    keywords: keywords.length > 0 ? keywords : undefined,
    authors: [{ name: COMPANY_NAME }],
    creator: COMPANY_NAME,
    publisher: COMPANY_NAME,
    openGraph: {
      title: truncatedTitle,
      description: truncatedDescription,
      url: canonicalUrl,
      siteName: COMPANY_NAME,
      images: [
        {
          url: ogImage.startsWith("http") ? ogImage : `${BASE_URL}${ogImage}`,
          width: 1200,
          height: 630,
          alt: `${COMPANY_NAME} - ${truncatedTitle}`,
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: truncatedTitle,
      description: truncatedDescription,
      images: [ogImage.startsWith("http") ? ogImage : `${BASE_URL}${ogImage}`],
    },
    alternates: {
      canonical: canonicalUrl,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}

/* =============================================================================
   SCHEMA MARKUP GENERATORS (JSON-LD)
   ============================================================================= */

/**
 * Generate LocalBusiness (HVACBusiness) schema for the company
 * Should be included in the root layout or homepage
 */
export function generateLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    "@id": `${BASE_URL}/#hvac-business`,
    name: COMPANY_NAME,
    image: `${BASE_URL}/images/logo.png`,
    logo: `${BASE_URL}/images/logo.png`,
    description: SITE_CONFIG.description,
    url: BASE_URL,
    telephone: CONTACT_INFO.phone,
    email: CONTACT_INFO.email,
    foundingDate: SITE_CONFIG.founded.toString(),
    address: {
      "@type": "PostalAddress",
      streetAddress: CONTACT_INFO.address.street,
      addressLocality: CONTACT_INFO.address.city,
      addressRegion: CONTACT_INFO.address.state,
      postalCode: CONTACT_INFO.address.zip,
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 29.9355, // Cypress, TX approximate coordinates
      longitude: -95.6835,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "08:00",
        closes: "18:00",
      },
    ],
    areaServed: [
      {
        "@type": "City",
        name: "Cypress",
        "@id": "https://en.wikipedia.org/wiki/Cypress,_Texas",
      },
      { "@type": "City", name: "Katy" },
      { "@type": "City", name: "Tomball" },
      { "@type": "City", name: "Spring" },
      { "@type": "City", name: "The Woodlands" },
      { "@type": "City", name: "Hockley" },
      { "@type": "City", name: "Magnolia" },
      { "@type": "City", name: "Waller" },
      { "@type": "City", name: "Houston" },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: SITE_CONFIG.googleRating.toString(),
      reviewCount: SITE_CONFIG.googleReviewCount.toString(),
      bestRating: "5",
      worstRating: "1",
    },
    priceRange: "$$",
    paymentAccepted: ["Cash", "Credit Card", "Check", "Financing"],
    currenciesAccepted: "USD",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "HVAC Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "AC Repair",
            description: "24/7 emergency AC repair service for all brands",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "AC Installation",
            description: "Professional air conditioning installation",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "AC Tune-Up",
            description: "Preventive maintenance and seasonal tune-ups",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Mini Split Systems",
            description: "Ductless heating and cooling solutions",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Heating Services",
            description: "Furnace repair, installation, and maintenance",
          },
        },
      ],
    },
    sameAs: [SITE_CONFIG.links.facebook, SITE_CONFIG.links.google],
  };
}

/**
 * Generate Service schema for individual service pages
 *
 * @param service - Service information for schema
 */
export function generateServiceSchema(service: ServiceSchemaSEO) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description,
    provider: {
      "@type": "HVACBusiness",
      name: COMPANY_NAME,
      telephone: CONTACT_INFO.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: CONTACT_INFO.address.street,
        addressLocality: CONTACT_INFO.address.city,
        addressRegion: CONTACT_INFO.address.state,
        postalCode: CONTACT_INFO.address.zip,
        addressCountry: "US",
      },
    },
    areaServed: service.areaServed?.map((area) => ({
      "@type": "City",
      name: area,
    })) || [
      { "@type": "City", name: "Cypress" },
      { "@type": "City", name: "Houston" },
    ],
    serviceType: "HVAC Service",
    ...(service.offers && {
      offers: {
        "@type": "Offer",
        price: service.offers.price,
        priceCurrency: service.offers.priceCurrency || "USD",
      },
    }),
  };
}

/**
 * Generate FAQPage schema for FAQ sections
 *
 * @param faqs - Array of FAQ items
 */
export function generateFAQSchema(faqs: FAQItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

/**
 * Generate BreadcrumbList schema for navigation
 *
 * @param items - Array of breadcrumb items with name and url
 */
export function generateBreadcrumbSchema(
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${BASE_URL}${item.url}`,
    })),
  };
}

/**
 * Generate Organization schema (for site-wide usage)
 */
export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${BASE_URL}/#organization`,
    name: COMPANY_NAME,
    url: BASE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${BASE_URL}/images/logo.png`,
      width: 300,
      height: 60,
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: CONTACT_INFO.phone,
      contactType: "customer service",
      areaServed: "US",
      availableLanguage: ["English", "Spanish"],
    },
    sameAs: [SITE_CONFIG.links.facebook, SITE_CONFIG.links.google],
  };
}

/**
 * Generate WebSite schema with search action
 */
export function generateWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${BASE_URL}/#website`,
    url: BASE_URL,
    name: COMPANY_NAME,
    description: SITE_CONFIG.description,
    publisher: {
      "@id": `${BASE_URL}/#organization`,
    },
    inLanguage: "en-US",
  };
}

/* =============================================================================
   HELPER COMPONENTS
   ============================================================================= */

/**
 * Create JSON-LD script tag content
 * Use with dangerouslySetInnerHTML in a script tag
 *
 * @param schema - Schema object to serialize
 * @returns JSON string for script tag
 */
export function serializeSchema<T>(schema: T): string {
  return JSON.stringify(schema, null, 0);
}
