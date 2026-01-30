/**
 * Service Areas constants
 * Diamond Aire Mechanical Website
 */

export interface ServiceArea {
  name: string;
  slug: string;
  zipCodes: string[];
  neighborhoods: string[];
  isPrimary?: boolean;
  seoTitle?: string;
  seoDescription?: string;
}

export const SERVICE_AREAS: ServiceArea[] = [
  {
    name: "Cypress",
    slug: "cypress",
    zipCodes: ["77429", "77433"],
    neighborhoods: ["Bridgeland", "Towne Lake", "Fairfield", "Lakeland Village"],
    isPrimary: true,
    seoTitle: "HVAC Services Cypress TX | AC Repair & Installation | Diamond Aire",
    seoDescription:
      "Diamond Aire Mechanical is your trusted HVAC company in Cypress, TX. As our headquarters location, we provide the fastest response times for AC repair, installation, and maintenance. 24/7 emergency service. Call (281) 255-4141.",
  },
  {
    name: "Katy",
    slug: "katy",
    zipCodes: ["77449", "77450", "77493", "77494"],
    neighborhoods: ["Cinco Ranch", "Seven Meadows", "Firethorne", "Elyson"],
    isPrimary: false,
    seoTitle: "HVAC Services Katy TX | AC Repair & Installation | Diamond Aire",
    seoDescription:
      "Diamond Aire provides expert HVAC services in Katy, TX. AC repair, installation, tune-ups. 24/7 emergency service. Call (281) 255-4141.",
  },
  {
    name: "Tomball",
    slug: "tomball",
    zipCodes: ["77375", "77377"],
    neighborhoods: ["Northpointe", "Lakewood Forest", "Rosehill Reserve"],
    isPrimary: false,
    seoTitle: "HVAC Services Tomball TX | AC Repair & Installation | Diamond Aire",
    seoDescription:
      "Diamond Aire provides expert HVAC services in Tomball, TX. AC repair, installation, tune-ups. 24/7 emergency service. Call (281) 255-4141.",
  },
  {
    name: "Spring",
    slug: "spring",
    zipCodes: ["77379", "77389", "77373", "77388"],
    neighborhoods: ["Klein", "Champions", "Spring Branch", "Gleannloch Farms"],
    isPrimary: false,
    seoTitle: "HVAC Services Spring TX | AC Repair & Installation | Diamond Aire",
    seoDescription:
      "Diamond Aire provides expert HVAC services in Spring, TX. AC repair, installation, tune-ups. 24/7 emergency service. Call (281) 255-4141.",
  },
  {
    name: "The Woodlands",
    slug: "the-woodlands",
    zipCodes: ["77380", "77381", "77382", "77384", "77385", "77386"],
    neighborhoods: ["Creekside", "Alden Bridge", "Sterling Ridge", "Panther Creek"],
    isPrimary: false,
    seoTitle: "HVAC Services The Woodlands TX | AC Repair & Installation | Diamond Aire",
    seoDescription:
      "Diamond Aire provides expert HVAC services in The Woodlands, TX. AC repair, installation, tune-ups. 24/7 emergency service. Call (281) 255-4141.",
  },
  {
    name: "Hockley",
    slug: "hockley",
    zipCodes: ["77447"],
    neighborhoods: ["Rural Hockley", "Hockley Heights"],
    isPrimary: false,
    seoTitle: "HVAC Services Hockley TX | AC Repair & Installation | Diamond Aire",
    seoDescription:
      "Diamond Aire provides expert HVAC services in Hockley, TX. AC repair, installation, tune-ups. 24/7 emergency service. Call (281) 255-4141.",
  },
  {
    name: "Magnolia",
    slug: "magnolia",
    zipCodes: ["77354", "77355"],
    neighborhoods: ["Magnolia Ridge", "Pinehurst", "Canyon Gate"],
    isPrimary: false,
    seoTitle: "HVAC Services Magnolia TX | AC Repair & Installation | Diamond Aire",
    seoDescription:
      "Diamond Aire provides expert HVAC services in Magnolia, TX. AC repair, installation, tune-ups. 24/7 emergency service. Call (281) 255-4141.",
  },
  {
    name: "Waller",
    slug: "waller",
    zipCodes: ["77484"],
    neighborhoods: ["Downtown Waller", "Fieldstore", "Fields Store"],
    isPrimary: false,
    seoTitle: "HVAC Services Waller TX | AC Repair & Installation | Diamond Aire",
    seoDescription:
      "Diamond Aire provides expert HVAC services in Waller, TX. AC repair, installation, tune-ups. 24/7 emergency service. Call (281) 255-4141.",
  },
] as const;

// Get all zip codes served
export const ALL_ZIP_CODES = SERVICE_AREAS.flatMap((area) => area.zipCodes);

// Get primary service area
export const PRIMARY_SERVICE_AREA = SERVICE_AREAS.find((area) => area.isPrimary);

// Simple list for dropdowns
export const SERVICE_AREAS_LIST = SERVICE_AREAS.map((area) => ({
  name: area.name,
  slug: area.slug,
  href: `/service-areas/${area.slug}`,
}));
