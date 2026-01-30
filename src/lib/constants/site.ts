/**
 * Site-wide constants and configuration
 * Diamond Aire Mechanical Website
 */

export const SITE_CONFIG = {
  name: "Diamond Aire Mechanical",
  description:
    "Professional HVAC installation, repair, and maintenance services in Cypress, TX and surrounding areas.",
  url: "https://diamondairemechanical.com",
  ogImage: "/images/og-image.jpg",
  tagline: "Family-owned HVAC experts serving Cypress, TX since 1993",
  founded: 1993,
  yearsExperience: "30+",
  googleRating: 5.0,
  googleReviewCount: 15,
  links: {
    facebook: "https://facebook.com/diamondairemechanical",
    google: "https://g.page/diamondairemechanical",
  },
} as const;

export const CONTACT_INFO = {
  phone: "(281) 255-4141",
  phoneRaw: "2812554141",
  email: "admin@diamondairemechanical.com",
  address: {
    street: "17844 Mound Rd Suite B",
    city: "Cypress",
    state: "TX",
    zip: "77433",
    full: "17844 Mound Rd Suite B, Cypress, TX 77433",
  },
  hours: {
    display: "Mon-Sun 8:00 AM - 6:00 PM",
    weekdays: "8:00 AM - 6:00 PM",
    saturday: "8:00 AM - 6:00 PM",
    sunday: "8:00 AM - 6:00 PM",
    emergency: "24/7 Emergency Service Available",
    structured: "Mo-Su 08:00-18:00",
  },
  financing: "Wells Fargo",
} as const;

export const BRAND_COLORS = {
  primary: "#1E3A5F",
  secondary: "#FFD700",
  background: "#FFFFFF",
  foreground: "#333333",
  muted: "#F5F5F5",
  accent: "#FFD700",
} as const;

export const BRAND_PARTNERS = [
  { name: "Ruud", logo: "/images/brands/ruud.png" },
  { name: "Rheem", logo: "/images/brands/rheem.png" },
  { name: "Goodman", logo: "/images/brands/goodman.png" },
  { name: "Daikin", logo: "/images/brands/daikin.png" },
  { name: "Carrier", logo: "/images/brands/carrier.png" },
  { name: "American Standard", logo: "/images/brands/american-standard.png" },
  { name: "Amana", logo: "/images/brands/amana.png" },
  { name: "AccuClean", logo: "/images/brands/accuclean.png" },
] as const;

export const VALUE_PROPOSITIONS = [
  {
    title: "Fast & Friendly",
    description: "Same-day and next-day service available",
    icon: "Clock",
  },
  {
    title: "Affordable Prices",
    description: "No surprise charges - ever",
    icon: "DollarSign",
  },
  {
    title: "No Sales Pressure",
    description: "We fix what's broken, period",
    icon: "Shield",
  },
] as const;

export const TEAM_MEMBERS = [
  {
    name: "Benoy Chacko",
    role: "Co-Owner",
    notes: "Praised for excellent communication",
  },
  {
    name: "Joshua McSpradden",
    role: "Lead Technician",
    notes: "Mentioned by name in multiple 5-star reviews",
  },
  {
    name: "Brandon Lippert",
    role: "Technician",
    notes: "Praised for ductwork and communication",
  },
] as const;
