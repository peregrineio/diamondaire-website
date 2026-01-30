import type { Metadata } from "next";
import {
  ServicePageTemplate,
  type Step,
  type Benefit,
  type FAQ,
  type ServiceItem,
} from "@/components/services/ServicePageTemplate";
import { SERVICES } from "@/lib/constants";
import { H2, H3, Paragraph } from "@/components/Typography";
import { TrackedPhoneLink } from "@/components/TrackedPhoneLink";
import {
  Flame,
  Thermometer,
  Clock,
  ShieldCheck,
  Wrench,
  AlertTriangle,
  CheckCircle,
  DollarSign,
  Volume2,
  TrendingUp,
  RefreshCw,
} from "lucide-react";

/* =============================================================================
   SEO METADATA
   ============================================================================= */

export const metadata: Metadata = {
  title: "Heating Repair Cypress TX | Furnace Service | Diamond Aire",
  description:
    "Heating repair & furnace service in Cypress TX. 24/7 emergency service, all brands serviced. Furnace repair, installation & maintenance. Stay warm this winter. Call (281) 255-4141.",
  keywords: [
    "heating repair Cypress TX",
    "furnace repair Cypress",
    "furnace installation",
    "heating service near me",
    "emergency heating repair",
    "heat pump service",
    "furnace tune-up",
    "heating system maintenance",
    "HVAC heating Houston",
    "Diamond Aire Mechanical",
  ],
  openGraph: {
    title: "Heating Repair Cypress TX | Furnace Service | Diamond Aire",
    description:
      "Heating repair & furnace service in Cypress TX. 24/7 emergency service, all brands. Stay warm this winter. Call (281) 255-4141.",
    type: "website",
  },
  alternates: {
    canonical: "/heating",
  },
};

/* =============================================================================
   PAGE DATA
   ============================================================================= */

// Convert SERVICES constant to ServiceItem format for sidebar
const sidebarServices: ServiceItem[] = SERVICES.map((service) => ({
  name: service.name,
  slug: service.slug,
  shortDescription: service.shortDescription,
  icon: service.icon,
}));

// How It Works steps
const howItWorksSteps: Step[] = [
  {
    number: 1,
    title: "Schedule Appointment",
    description:
      "Call us or book online. We offer same-day appointments and 24/7 emergency service for heating emergencies.",
    icon: "Calendar",
  },
  {
    number: 2,
    title: "System Inspection",
    description:
      "Our licensed technician performs a comprehensive inspection of your heating system to identify the exact problem.",
    icon: "Search",
  },
  {
    number: 3,
    title: "Upfront Pricing",
    description:
      "We explain what's wrong and provide transparent pricing before any work begins. No hidden fees or surprises.",
    icon: "FileText",
  },
  {
    number: 4,
    title: "Expert Repairs",
    description:
      "Our experienced technicians complete the repair using quality parts backed by our satisfaction guarantee.",
    icon: "Wrench",
  },
  {
    number: 5,
    title: "System Verification",
    description:
      "We thoroughly test your heating system to ensure proper operation and your complete comfort before leaving.",
    icon: "CheckCircle",
  },
];

// Benefits of choosing Diamond Aire for heating services
const benefits: Benefit[] = [
  {
    title: "24/7 Emergency Service",
    description:
      "When Texas cold snaps hit, we're here around the clock to restore your heat quickly and safely.",
    icon: "Clock",
  },
  {
    title: "All Brands Serviced",
    description:
      "Our technicians are trained to repair and service all major furnace and heating system brands.",
    icon: "Wrench",
  },
  {
    title: "Upfront Pricing",
    description:
      "Know exactly what you'll pay before we start. No surprise charges or hidden fees, ever.",
    icon: "DollarSign",
  },
  {
    title: "Licensed Technicians",
    description:
      "All our technicians are fully licensed, insured, and background-checked for your peace of mind.",
    icon: "Award",
  },
  {
    title: "30+ Years Experience",
    description:
      "Our family-owned business has been keeping Cypress families warm since 1993.",
    icon: "Shield",
  },
  {
    title: "Satisfaction Guaranteed",
    description:
      "We stand behind our work with a 100% satisfaction guarantee on all heating repairs.",
    icon: "ThumbsUp",
  },
];

// FAQ items
const faqs: FAQ[] = [
  {
    question: "Do I really need heating in Cypress, TX?",
    answer:
      "Yes! While Texas is known for its heat, Cypress can experience sudden cold snaps with temperatures dropping into the 30s or even 20s. A reliable heating system is essential for those cold winter nights and unexpected freezes. When your heater fails during a cold snap, you need fast, reliable service to keep your family safe and comfortable.",
  },
  {
    question: "What are signs that my furnace needs repair?",
    answer:
      "Watch for these warning signs: no heat or insufficient heat, strange noises (banging, squealing, or rattling), unusual odors (burning, musty, or gas smell), yellow pilot light (should be blue), higher than normal energy bills, frequent cycling on and off, uneven heating throughout your home, or the system running constantly without reaching the set temperature.",
  },
  {
    question: "How often should I have my heating system serviced?",
    answer:
      "We recommend annual heating system maintenance before the winter season begins. A professional tune-up helps prevent breakdowns, improves efficiency, extends system lifespan, and ensures safe operation. Many issues can be caught early during routine maintenance before they become expensive repairs.",
  },
  {
    question: "Should I repair or replace my furnace?",
    answer:
      "Consider replacement if: your furnace is over 15-20 years old, repair costs exceed 50% of a new system, you're experiencing frequent breakdowns, or your energy bills are steadily increasing. Our technicians will give you honest advice and never push unnecessary replacements. We'll explain all options so you can make the best decision for your home and budget.",
  },
  {
    question: "What brands of furnaces do you service?",
    answer:
      "We service all major heating brands including Carrier, Trane, Lennox, Rheem, Goodman, American Standard, York, Bryant, Ruud, Amana, and many more. Whether you have a gas furnace, electric furnace, or heat pump, we have the expertise to repair and maintain it.",
  },
  {
    question: "How much does furnace repair cost?",
    answer:
      "Furnace repair costs vary based on the issue. Minor repairs like igniter replacement may cost $150-$300, while major repairs like heat exchanger replacement can range from $500-$1,500+. We always provide upfront pricing before starting any work, and we offer 0% financing options through Wells Fargo for larger repairs or replacements.",
  },
  {
    question: "Is a yellow pilot light dangerous?",
    answer:
      "A yellow or orange pilot light can indicate incomplete combustion and potential carbon monoxide production, which is dangerous. A healthy pilot light should burn blue. If you notice a yellow pilot light, turn off your furnace and call us immediately for an inspection. This is a safety concern that should be addressed promptly.",
  },
];

// Warning signs for heating systems
const warningSignsData = [
  {
    title: "No Heat",
    description:
      "System runs but doesn't produce heat, or won't turn on at all. Could be igniter, thermostat, or pilot light issues.",
    icon: Thermometer,
  },
  {
    title: "Strange Noises",
    description:
      "Banging, squealing, rattling, or rumbling sounds indicate worn bearings, loose parts, or serious mechanical issues.",
    icon: Volume2,
  },
  {
    title: "High Energy Bills",
    description:
      "Sudden increase in heating costs often indicates your system is working harder than it should due to inefficiency.",
    icon: TrendingUp,
  },
  {
    title: "Uneven Heating",
    description:
      "Some rooms are warm while others stay cold. May indicate ductwork issues, blower problems, or system sizing.",
    icon: Thermometer,
  },
  {
    title: "Frequent Cycling",
    description:
      "System turns on and off repeatedly. Usually caused by thermostat issues, clogged filter, or improper sizing.",
    icon: RefreshCw,
  },
  {
    title: "Yellow Pilot Light",
    description:
      "Pilot light should be blue. Yellow indicates incomplete combustion and potential carbon monoxide danger.",
    icon: AlertTriangle,
  },
];

// Heating services offered
const heatingServicesList = [
  "Furnace Repair & Diagnostics",
  "Furnace Installation & Replacement",
  "Heat Pump Service & Repair",
  "Heating System Tune-Up",
  "Emergency Heating Repair",
  "Thermostat Repair & Installation",
  "Igniter & Pilot Light Repair",
  "Heat Exchanger Inspection",
  "Blower Motor Repair",
  "Ductwork Inspection & Repair",
];

/* =============================================================================
   PAGE COMPONENT
   ============================================================================= */

export default function HeatingPage() {
  return (
    <ServicePageTemplate
      title="Heating Services in Cypress, TX"
      subtitle="Furnace Repair - Installation - Maintenance"
      metaTitle="Heating Repair Cypress TX | Furnace Service | Diamond Aire"
      metaDescription="Heating repair & furnace service in Cypress TX. 24/7 emergency service, all brands. Stay warm this winter. Call (281) 255-4141."
      services={sidebarServices}
      currentServiceSlug="heating"
      howItWorks={howItWorksSteps}
      benefits={benefits}
      faqs={faqs}
    >
      {/* Main Content - Service-Specific Information */}
      <div className="space-y-12">
        {/* Introduction */}
        <section>
          <H2 className="mb-6">Expert Heating Services for Texas Winters</H2>
          <Paragraph size="lg" textColor="muted" className="mb-6">
            While Texas is known for its heat, Cypress homeowners know that cold
            snaps can strike without warning. When temperatures drop into the
            30s or 20s, you need a heating system that works reliably. Diamond
            Aire Mechanical has been keeping Cypress families warm for over 30
            years with expert furnace repair, installation, and maintenance.
          </Paragraph>
          <Paragraph textColor="muted" className="mb-6">
            Our licensed technicians are available 24/7 for emergency heating
            repairs because we understand that heating failures don&apos;t wait for
            convenient times. Whether you need a quick repair or a complete
            furnace replacement, we provide fast, reliable service with upfront
            pricing and a satisfaction guarantee.
          </Paragraph>

          {/* Quick Service Highlights */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            <div className="bg-muted rounded-lg p-4 text-center">
              <Clock className="h-8 w-8 mx-auto mb-2 text-primary" />
              <Paragraph weight="semibold" size="sm">
                24/7 Emergency
              </Paragraph>
            </div>
            <div className="bg-muted rounded-lg p-4 text-center">
              <Flame className="h-8 w-8 mx-auto mb-2 text-primary" />
              <Paragraph weight="semibold" size="sm">
                All Brands
              </Paragraph>
            </div>
            <div className="bg-muted rounded-lg p-4 text-center">
              <DollarSign className="h-8 w-8 mx-auto mb-2 text-primary" />
              <Paragraph weight="semibold" size="sm">
                Upfront Pricing
              </Paragraph>
            </div>
            <div className="bg-muted rounded-lg p-4 text-center">
              <ShieldCheck className="h-8 w-8 mx-auto mb-2 text-primary" />
              <Paragraph weight="semibold" size="sm">
                Licensed Techs
              </Paragraph>
            </div>
          </div>
        </section>

        {/* Heating Services We Offer */}
        <section>
          <H3 className="mb-6">Heating Services We Offer</H3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {heatingServicesList.map((service, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg"
              >
                <CheckCircle className="h-5 w-5 text-secondary flex-shrink-0" />
                <Paragraph>{service}</Paragraph>
              </div>
            ))}
          </div>
        </section>

        {/* Warning Signs Section */}
        <section>
          <H3 className="mb-4">Warning Signs Your Heating System Needs Service</H3>
          <Paragraph textColor="muted" className="mb-6">
            Don&apos;t ignore these warning signs. Early detection and repair can
            prevent costly breakdowns and keep your family safe and warm.
          </Paragraph>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {warningSignsData.map((sign, index) => {
              const IconComponent = sign.icon;
              return (
                <div
                  key={index}
                  className="border border-border rounded-lg p-4 hover:border-secondary/50 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <IconComponent className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5" />
                    <div>
                      <Paragraph weight="semibold" className="mb-1">
                        {sign.title}
                      </Paragraph>
                      <Paragraph size="sm" textColor="muted">
                        {sign.description}
                      </Paragraph>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Seasonal CTA - Stay Warm This Winter */}
        <section className="bg-gradient-to-br from-primary to-diamond-dark-blue rounded-xl p-6 md:p-8 text-white">
          <div className="flex items-start gap-4">
            <Flame className="h-12 w-12 text-secondary flex-shrink-0" />
            <div>
              <H3 textColor="white" className="mb-3">
                Stay Warm This Winter
              </H3>
              <Paragraph className="text-white/90 mb-4">
                Don&apos;t wait until the next cold snap to discover your heating
                system isn&apos;t working. Schedule a heating tune-up now to ensure
                your family stays comfortable all winter long. Our preventive
                maintenance catches problems early and keeps your system running
                efficiently.
              </Paragraph>
              <div className="flex flex-wrap gap-3">
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center px-6 py-3 bg-secondary text-secondary-foreground font-semibold rounded-lg hover:bg-secondary/90 transition-colors"
                >
                  Schedule Service
                </a>
                <TrackedPhoneLink
                  location="heating-page-cta"
                  className="inline-flex items-center justify-center px-6 py-3 bg-white/10 text-white font-semibold rounded-lg hover:bg-white/20 transition-colors"
                >
                  Call (281) 255-4141
                </TrackedPhoneLink>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="bg-primary/5 rounded-xl p-6 md:p-8 border border-primary/10">
          <H3 className="mb-4">Why Cypress Homeowners Trust Diamond Aire</H3>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Wrench className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
              <div>
                <Paragraph weight="semibold">30+ Years of Experience</Paragraph>
                <Paragraph size="sm" textColor="muted">
                  Our family-owned business has been serving the Cypress and
                  Houston area since 1993. We&apos;ve seen and fixed it all.
                </Paragraph>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
              <div>
                <Paragraph weight="semibold">Licensed & Insured</Paragraph>
                <Paragraph size="sm" textColor="muted">
                  All our technicians are fully licensed, insured, and
                  background-checked for your peace of mind.
                </Paragraph>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
              <div>
                <Paragraph weight="semibold">Fast Emergency Response</Paragraph>
                <Paragraph size="sm" textColor="muted">
                  When cold snaps hit Cypress, we respond quickly. 24/7
                  emergency service means you won&apos;t be left in the cold.
                </Paragraph>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <DollarSign className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
              <div>
                <Paragraph weight="semibold">Fair, Upfront Pricing</Paragraph>
                <Paragraph size="sm" textColor="muted">
                  No hidden fees or surprise charges. We provide detailed
                  estimates before starting any work.
                </Paragraph>
              </div>
            </div>
          </div>
        </section>

        {/* Service Areas Mention */}
        <section>
          <H3 className="mb-4">Serving Cypress & Surrounding Areas</H3>
          <Paragraph textColor="muted">
            Diamond Aire Mechanical proudly provides heating services throughout
            Cypress, TX and the greater Houston area, including Tomball, Spring,
            The Woodlands, Katy, Jersey Village, Copperfield, and Fairfield.
            When the temperature drops, we&apos;re here to keep your home warm and
            comfortable.
          </Paragraph>
        </section>
      </div>
    </ServicePageTemplate>
  );
}
