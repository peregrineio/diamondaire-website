/**
 * Services constants
 * Diamond Aire Mechanical Website
 */

export interface Service {
  name: string;
  slug: string;
  shortDescription: string;
  icon: string;
  features?: string[];
  seoTitle?: string;
  seoDescription?: string;
}

export const SERVICES: Service[] = [
  {
    name: "AC Repair",
    slug: "ac-repair",
    shortDescription:
      "24/7 emergency AC repair service. Fast diagnostics and reliable repairs for all brands and models.",
    icon: "Wrench",
    features: [
      "Advanced Diagnostics",
      "All Brands & Models",
      "24/7 Emergency Service",
      "High-Quality Parts",
    ],
    seoTitle: "AC Repair Cypress TX | 24/7 Emergency Service | Diamond Aire",
    seoDescription:
      "Expert AC repair in Cypress TX. 24/7 emergency service, same-day appointments. Licensed technicians, fair prices. Call (281) 255-4141 now.",
  },
  {
    name: "AC Installation",
    slug: "ac-installation",
    shortDescription:
      "Professional air conditioning installation for homes and businesses. Energy-efficient systems with expert installation.",
    icon: "Snowflake",
    features: [
      "New AC System Installation",
      "System Replacement & Upgrades",
      "Ductwork Evaluation",
      "Smart Thermostat Integration",
      "Residential & Commercial",
    ],
    seoTitle: "AC Installation Cypress TX | New AC Systems | Diamond Aire",
    seoDescription:
      "Professional AC installation in Cypress TX. Energy-efficient systems, expert installation, 0% financing available. Free estimates. Call (281) 255-4141.",
  },
  {
    name: "AC Tune-Up",
    slug: "ac-tune-up",
    shortDescription:
      "Preventive maintenance to extend system life and prevent costly breakdowns. Seasonal tune-ups available.",
    icon: "Settings",
    features: [
      "Full System Inspection",
      "Coil Cleaning (Indoor & Outdoor)",
      "Refrigerant Level Check",
      "Thermostat Calibration",
      "Electrical Component Testing",
      "Filter Check & Replacement",
      "Safety Controls Testing",
      "Airflow and Temperature Check",
    ],
    seoTitle: "AC Tune-Up Cypress TX | Maintenance Plans | Diamond Aire",
    seoDescription:
      "Professional AC tune-up in Cypress TX. Prevent costly breakdowns, extend system life. Seasonal maintenance plans available. Call (281) 255-4141.",
  },
  {
    name: "Mini Split Systems",
    slug: "mini-split",
    shortDescription:
      "Ductless heating and cooling solutions. Perfect for homes without ductwork, room additions, and targeted climate control.",
    icon: "Wind",
    features: [
      "Mini Split Installation",
      "Mini Split Repair",
      "Mini Split Maintenance",
      "Energy Efficiency",
      "Zone Control",
      "Quiet Operation",
    ],
    seoTitle:
      "Mini Split Installation Cypress TX | Ductless AC | Diamond Aire",
    seoDescription:
      "Mini split installation in Cypress TX. Perfect for homes without ductwork. Energy-efficient heating & cooling. Call (281) 255-4141 for free estimate.",
  },
  {
    name: "Heating Services",
    slug: "heating",
    shortDescription:
      "Complete heating services including furnace repair, installation, and maintenance. Stay warm all winter.",
    icon: "Flame",
    features: [
      "Furnace Repair",
      "Furnace Installation",
      "Heat Pump Services",
      "Heating System Tune-Up",
      "Emergency Heating Repair",
    ],
    seoTitle: "Heating Repair Cypress TX | Furnace Service | Diamond Aire",
    seoDescription:
      "Heating repair & furnace service in Cypress TX. 24/7 emergency service, all brands. Stay warm this winter. Call (281) 255-4141.",
  },
] as const;

// Simple services array for dropdowns and quick access
export const SERVICES_LIST = SERVICES.map((service) => ({
  id: service.slug,
  title: service.name,
  description: service.shortDescription,
  icon: service.icon.toLowerCase(),
  href: `/${service.slug}`,
}));
