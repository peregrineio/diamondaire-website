/**
 * Navigation constants
 * Diamond Aire Mechanical Website
 */

export interface NavItem {
  href: string;
  label: string;
}

export interface NavItemWithDropdown extends NavItem {
  children?: NavItem[];
}

// Main navigation items
export const NAV_LINKS: NavItemWithDropdown[] = [
  { href: "/", label: "Home" },
  { href: "/about-us", label: "About Us" },
  {
    href: "/services",
    label: "Services",
    children: [
      { href: "/ac-repair", label: "AC Repair" },
      { href: "/ac-installation", label: "AC Installation" },
      { href: "/ac-tune-up", label: "AC Tune-Up" },
      { href: "/mini-split", label: "Mini Split Systems" },
      { href: "/heating", label: "Heating Services" },
    ],
  },
  {
    href: "/service-areas",
    label: "Service Areas",
    children: [
      { href: "/service-areas/cypress", label: "Cypress" },
      { href: "/service-areas/katy", label: "Katy" },
      { href: "/service-areas/tomball", label: "Tomball" },
      { href: "/service-areas/spring", label: "Spring" },
      { href: "/service-areas/the-woodlands", label: "The Woodlands" },
      { href: "/service-areas/hockley", label: "Hockley" },
      { href: "/service-areas/magnolia", label: "Magnolia" },
      { href: "/service-areas/waller", label: "Waller" },
    ],
  },
  { href: "/membership", label: "Membership" },
  { href: "/financing", label: "Financing" },
  { href: "/contact", label: "Contact Us" },
] as const;

// Services dropdown items (for header)
export const SERVICES_DROPDOWN: NavItem[] = [
  { href: "/ac-repair", label: "AC Repair" },
  { href: "/ac-installation", label: "AC Installation" },
  { href: "/ac-tune-up", label: "AC Tune-Up" },
  { href: "/mini-split", label: "Mini Split Systems" },
  { href: "/heating", label: "Heating Services" },
] as const;

// Service areas dropdown items (for header)
export const SERVICE_AREAS_DROPDOWN: NavItem[] = [
  { href: "/service-areas/cypress", label: "Cypress" },
  { href: "/service-areas/katy", label: "Katy" },
  { href: "/service-areas/tomball", label: "Tomball" },
  { href: "/service-areas/spring", label: "Spring" },
  { href: "/service-areas/the-woodlands", label: "The Woodlands" },
  { href: "/service-areas/hockley", label: "Hockley" },
  { href: "/service-areas/magnolia", label: "Magnolia" },
  { href: "/service-areas/waller", label: "Waller" },
] as const;

// Footer quick links
export const FOOTER_QUICK_LINKS: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/about-us", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
  { href: "/membership", label: "Membership" },
  { href: "/financing", label: "Financing" },
] as const;

// Footer services links
export const FOOTER_SERVICES: NavItem[] = [
  { href: "/ac-repair", label: "AC Repair" },
  { href: "/ac-installation", label: "AC Installation" },
  { href: "/ac-tune-up", label: "AC Tune-Up" },
  { href: "/mini-split", label: "Mini Split" },
  { href: "/heating", label: "Heating Services" },
] as const;

// Footer service areas links
export const FOOTER_SERVICE_AREAS: NavItem[] = [
  { href: "/service-areas/cypress", label: "Cypress" },
  { href: "/service-areas/katy", label: "Katy" },
  { href: "/service-areas/tomball", label: "Tomball" },
  { href: "/service-areas/spring", label: "Spring" },
  { href: "/service-areas/the-woodlands", label: "The Woodlands" },
] as const;
