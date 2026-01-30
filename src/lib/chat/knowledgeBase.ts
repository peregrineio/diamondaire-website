/* =============================================================================
   DIAMOND AIRE CHATBOT - KNOWLEDGE BASE
   All information the chatbot knows about the company.
   ============================================================================= */

/* =============================================================================
   INTERFACES
   ============================================================================= */

export interface CompanyInfo {
  name: string;
  phone: string;
  email: string;
  address: string;
  founded: number;
  yearsExperience: string;
  originalFounder: string;
  googleRating: number;
  googleReviewCount: string;
  type: string;
  hours: {
    regular: string;
    emergency: string;
  };
  keyDifferentiator: string;
}

export interface ServiceDetail {
  name: string;
  slug: string;
  emergencyAvailable: boolean;
  brands?: string[];
  commonIssues?: string[];
  process?: string[];
  includes?: string[];
  benefits?: string[];
  recommendation?: string;
  idealFor?: string[];
  services?: string[];
  warningSignals?: string[];
  financingAvailable?: boolean;
  signsYouNeed?: string[];
}

export interface MembershipInfo {
  name: string;
  slug: string;
  benefits: string[];
  springTuneUp: string[];
  fallTuneUp: string[];
}

export interface FinancingInfo {
  provider: string;
  slug: string;
  options: string[];
  covers: string[];
}

export interface ServiceArea {
  city: string;
  slug: string;
  isHQ: boolean;
  neighborhoods: string[];
  zipCodes: string[];
}

export interface KeyTechnician {
  name: string;
  praise: string;
}

/* =============================================================================
   COMPANY INFO
   ============================================================================= */

export const companyInfo: CompanyInfo = {
  name: "Diamond Aire Mechanical",
  phone: "(281) 255-4141",
  email: "admin@diamondairemechanical.com",
  address: "17844 Mound Rd Suite B, Cypress, TX 77433",
  founded: 1993,
  yearsExperience: "30+",
  originalFounder: "Rick Koenig",
  googleRating: 5.0,
  googleReviewCount: "15+",
  type: "Family-owned, locally operated (NOT a franchise)",
  hours: {
    regular: "Mon-Sun 8:00 AM - 6:00 PM",
    emergency: "24/7 Available",
  },
  keyDifferentiator: "NO pressure sales - we fix what's broken, period",
};

/* =============================================================================
   SERVICES
   ============================================================================= */

export const services: Record<string, ServiceDetail> = {
  acRepair: {
    name: "AC Repair",
    slug: "/ac-repair",
    emergencyAvailable: true,
    brands: [
      "Ruud",
      "Rheem",
      "Goodman",
      "Daikin",
      "Carrier",
      "American Standard",
      "Amana",
      "Trane",
      "Lennox",
    ],
    commonIssues: [
      "Not cooling",
      "Strange noises",
      "Won't turn on",
      "Warm air",
      "Cycling on and off",
      "Frozen coils",
      "Leaks",
    ],
    process: [
      "Schedule",
      "Diagnosis",
      "Transparent estimate",
      "Repair",
      "Testing",
    ],
  },
  acInstallation: {
    name: "AC Installation",
    slug: "/ac-installation",
    emergencyAvailable: false,
    brands: [
      "Ruud",
      "Rheem",
      "Goodman",
      "Daikin",
      "Carrier",
      "American Standard",
      "Amana",
    ],
    includes: [
      "System replacement",
      "Ductwork evaluation",
      "Smart thermostat integration",
    ],
    financingAvailable: true,
    signsYouNeed: [
      "10-15 years old",
      "Frequent repairs",
      "Rising bills",
      "R-22 system",
    ],
  },
  acTuneUp: {
    name: "AC Tune-Up",
    slug: "/ac-tune-up",
    emergencyAvailable: false,
    includes: [
      "Full inspection",
      "Coil cleaning",
      "Refrigerant check",
      "Thermostat calibration",
      "Electrical testing",
      "Filter check",
      "Safety controls",
      "Airflow check",
    ],
    benefits: [
      "Better efficiency",
      "Fewer breakdowns",
      "Longer system life",
      "Lower bills",
    ],
    recommendation: "Annual, ideally before summer",
  },
  miniSplit: {
    name: "Mini Split Systems",
    slug: "/mini-split",
    emergencyAvailable: false,
    idealFor: [
      "No ductwork",
      "Room additions",
      "Garages",
      "Sunrooms",
      "Zone control",
    ],
    benefits: [
      "Energy efficient",
      "Easy install",
      "Quiet operation",
      "Heating AND cooling",
    ],
    services: ["Installation", "Repair", "Maintenance"],
  },
  heating: {
    name: "Heating Services",
    slug: "/heating",
    emergencyAvailable: true,
    services: [
      "Furnace repair",
      "Furnace installation",
      "Furnace tune-ups",
      "Heat pump services",
    ],
    warningSignals: [
      "No heat",
      "Strange noises",
      "High bills",
      "Uneven heating",
      "Yellow flame",
    ],
  },
};

/* =============================================================================
   MEMBERSHIP
   ============================================================================= */

export const membership: MembershipInfo = {
  name: "Diamond Aire VIP Membership",
  slug: "/membership",
  benefits: [
    "Priority service (skip the line)",
    "10% off ALL repairs",
    "No diagnostic charges",
    "Seasonal tune-ups included",
  ],
  springTuneUp: [
    "Air leak check",
    "Compressor inspection",
    "Voltage testing",
    "Coil wash",
    "Drain check",
  ],
  fallTuneUp: [
    "Heat exchanger inspection",
    "Ventilation eval",
    "Safety testing",
    "Amp draw testing",
  ],
};

/* =============================================================================
   FINANCING
   ============================================================================= */

export const financing: FinancingInfo = {
  provider: "Wells Fargo",
  slug: "/financing",
  options: [
    "0% interest",
    "Low monthly payments",
    "Quick approval",
    "No money down",
  ],
  covers: ["New installs", "Replacements", "Major repairs"],
};

/* =============================================================================
   SERVICE AREAS
   ============================================================================= */

export const serviceAreas: ServiceArea[] = [
  {
    city: "Cypress",
    slug: "/service-areas/cypress",
    isHQ: true,
    neighborhoods: [
      "Bridgeland",
      "Towne Lake",
      "Fairfield",
      "Lakeland Village",
      "Coles Crossing",
    ],
    zipCodes: ["77429", "77433"],
  },
  {
    city: "Katy",
    slug: "/service-areas/katy",
    isHQ: false,
    neighborhoods: ["Cinco Ranch", "Seven Meadows", "Firethorne", "Elyson"],
    zipCodes: ["77449", "77450", "77493", "77494"],
  },
  {
    city: "Tomball",
    slug: "/service-areas/tomball",
    isHQ: false,
    neighborhoods: ["Northpointe", "Lakewood Forest", "Rosehill Reserve"],
    zipCodes: ["77375", "77377"],
  },
  {
    city: "Spring",
    slug: "/service-areas/spring",
    isHQ: false,
    neighborhoods: ["Klein", "Champions", "Champion Forest"],
    zipCodes: ["77379", "77389"],
  },
  {
    city: "The Woodlands",
    slug: "/service-areas/the-woodlands",
    isHQ: false,
    neighborhoods: ["Creekside", "Alden Bridge", "Sterling Ridge"],
    zipCodes: ["77380", "77381", "77382"],
  },
  {
    city: "Hockley",
    slug: "/service-areas/hockley",
    isHQ: false,
    neighborhoods: [],
    zipCodes: ["77447"],
  },
  {
    city: "Magnolia",
    slug: "/service-areas/magnolia",
    isHQ: false,
    neighborhoods: ["Magnolia Ridge", "High Meadow Ranch"],
    zipCodes: ["77354", "77355"],
  },
  {
    city: "Waller",
    slug: "/service-areas/waller",
    isHQ: false,
    neighborhoods: [],
    zipCodes: ["77484"],
  },
];

/* =============================================================================
   KEY TECHNICIANS
   ============================================================================= */

export const keyTechnicians: KeyTechnician[] = [
  {
    name: "Josh",
    praise: "Gone above and beyond every single time",
  },
  {
    name: "Brandon",
    praise: "Expert in ductwork, excellent communication",
  },
];
