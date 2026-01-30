/**
 * Constants Index
 * Diamond Aire Mechanical Website
 *
 * Central export point for all site constants
 */

// Site configuration and company info
export {
  SITE_CONFIG,
  CONTACT_INFO,
  BRAND_COLORS,
  BRAND_PARTNERS,
  VALUE_PROPOSITIONS,
  TEAM_MEMBERS,
} from "./site";

// Services
export { SERVICES, SERVICES_LIST } from "./services";
export type { Service } from "./services";

// Service Areas
export {
  SERVICE_AREAS,
  SERVICE_AREAS_LIST,
  ALL_ZIP_CODES,
  PRIMARY_SERVICE_AREA,
} from "./serviceAreas";
export type { ServiceArea } from "./serviceAreas";

// Navigation
export {
  NAV_LINKS,
  SERVICES_DROPDOWN,
  SERVICE_AREAS_DROPDOWN,
  FOOTER_QUICK_LINKS,
  FOOTER_SERVICES,
  FOOTER_SERVICE_AREAS,
} from "./navigation";
export type { NavItem, NavItemWithDropdown } from "./navigation";

// Testimonials
export {
  TESTIMONIALS,
  FEATURED_TESTIMONIALS,
  KEY_TESTIMONIAL,
  TESTIMONIAL_THEMES,
} from "./testimonials";
export type { Testimonial } from "./testimonials";
