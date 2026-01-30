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
import {
  Zap,
  Home,
  Wrench,
  ShieldCheck,
  CheckCircle,
  Volume2,
  ThermometerSun,
  Leaf,
  Settings,
  Gauge,
  Building2,
  ArrowUpRight,
  CircleDollarSign,
} from "lucide-react";
import { CTAButton } from "@/components/CTAButton";

/* =============================================================================
   SEO METADATA
   ============================================================================= */

export const metadata: Metadata = {
  title: "Mini Split Installation Cypress TX | Ductless AC | Diamond Aire",
  description:
    "Mini split installation in Cypress TX. Ductless heating and cooling systems for homes without ductwork, room additions, and zone control. Energy-efficient, quiet operation. Call (281) 255-4141.",
  keywords: [
    "mini split installation Cypress TX",
    "ductless AC Cypress",
    "mini split systems",
    "ductless mini split",
    "mini split repair",
    "ductless heating and cooling",
    "zone cooling",
    "mini split maintenance",
    "Diamond Aire Mechanical",
  ],
  openGraph: {
    title: "Mini Split Installation Cypress TX | Ductless AC | Diamond Aire",
    description:
      "Mini split installation in Cypress TX. Ductless heating and cooling for homes without ductwork. Energy-efficient, quiet operation. Call (281) 255-4141.",
    type: "website",
  },
  alternates: {
    canonical: "/mini-split",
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

// How It Works steps for Mini Split Installation
const howItWorksSteps: Step[] = [
  {
    number: 1,
    title: "Free Consultation",
    description:
      "Call us or book online for a free in-home consultation. We'll discuss your cooling and heating needs and evaluate your space.",
    icon: "Calendar",
  },
  {
    number: 2,
    title: "Custom System Design",
    description:
      "Our experts design a mini split solution tailored to your home, determining the right size, number of zones, and optimal placement.",
    icon: "ClipboardCheck",
  },
  {
    number: 3,
    title: "Upfront Quote",
    description:
      "We provide a detailed, transparent quote with no hidden fees. We'll explain all options so you can make an informed decision.",
    icon: "FileText",
  },
  {
    number: 4,
    title: "Professional Installation",
    description:
      "Our licensed technicians install your mini split system with precision, ensuring minimal disruption and clean workmanship.",
    icon: "Wrench",
  },
  {
    number: 5,
    title: "System Testing & Training",
    description:
      "We thoroughly test your new system, walk you through the controls and remote, and ensure your complete satisfaction.",
    icon: "CheckCircle",
  },
];

// Benefits of Mini Split Systems
const benefits: Benefit[] = [
  {
    title: "Energy Efficiency",
    description:
      "Mini splits use 25-50% less energy than traditional HVAC systems. No ductwork means no energy loss through leaky ducts.",
    icon: "Leaf",
  },
  {
    title: "Easy Installation",
    description:
      "Installation typically takes just one day. Only a small 3-inch hole is needed, causing minimal disruption to your home.",
    icon: "Wrench",
  },
  {
    title: "Zone Control",
    description:
      "Heat or cool only the rooms you're using. Each unit has its own thermostat, giving you complete control over comfort and costs.",
    icon: "Settings",
  },
  {
    title: "Quiet Operation",
    description:
      "Mini splits are whisper-quiet, operating at just 19-32 decibels - quieter than a library. Perfect for bedrooms and offices.",
    icon: "Volume2",
  },
  {
    title: "No Ductwork Required",
    description:
      "Perfect for older homes, additions, and spaces where installing ductwork is impractical, expensive, or impossible.",
    icon: "Home",
  },
  {
    title: "Year-Round Comfort",
    description:
      "Mini splits provide both heating and cooling in one system, keeping you comfortable through Texas's hot summers and mild winters.",
    icon: "ThermometerSun",
  },
];

// FAQ items for Mini Split Systems
const faqs: FAQ[] = [
  {
    question: "What is a mini split system?",
    answer:
      "A mini split (also called a ductless mini split or ductless AC) is a heating and cooling system that doesn't require ductwork. It consists of an outdoor compressor/condenser unit and one or more indoor air-handling units mounted on walls or ceilings. The indoor and outdoor units are connected by a small conduit containing refrigerant lines and electrical wiring, requiring only a 3-inch hole through the wall. This makes mini splits perfect for homes without existing ductwork, room additions, garages, or areas where you want individual temperature control.",
  },
  {
    question: "How much does mini split installation cost?",
    answer:
      "Mini split installation costs vary based on the number of zones, system capacity (BTUs), and installation complexity. A single-zone system typically costs $3,000-$5,000 installed, while multi-zone systems (2-4 zones) range from $5,000-$15,000. Factors affecting cost include: number of indoor units needed, wall or ceiling mount type, length of refrigerant lines, and any electrical upgrades required. We provide free, no-obligation estimates so you know exactly what to expect.",
  },
  {
    question: "Are mini splits energy efficient?",
    answer:
      "Yes! Mini splits are among the most energy-efficient HVAC systems available. They typically achieve SEER ratings of 20-30+ compared to 14-16 for traditional central AC. You can save 25-50% on energy costs because: (1) There's no duct loss - traditional ducts can lose 20-30% of conditioned air; (2) Inverter technology adjusts compressor speed for precise temperature control; (3) Zone control means you only cool/heat occupied spaces. Many homeowners see their investment pay for itself through energy savings within 3-5 years.",
  },
  {
    question: "How long does mini split installation take?",
    answer:
      "Most residential mini split installations are completed in a single day. A single-zone system typically takes 4-6 hours, while multi-zone systems (2-4 zones) may take 6-10 hours. Factors that can affect installation time include wall construction, distance between indoor and outdoor units, and any electrical work needed. We'll give you a clear timeline during your consultation.",
  },
  {
    question: "Can mini splits heat as well as cool?",
    answer:
      "Yes! Mini split heat pumps provide both cooling and heating in one system. They're extremely efficient at heating, even in cold weather, because they transfer heat rather than generate it. In Texas's mild winters, mini splits are an excellent heating solution. Some high-performance models can heat efficiently even when outdoor temperatures drop below freezing.",
  },
  {
    question: "How many rooms can one mini split system cool?",
    answer:
      "A single outdoor unit can typically support 2-5 indoor units (zones), depending on the system capacity. Each indoor unit can independently control the temperature in its zone. We'll assess your home during the consultation to determine the optimal number of zones and the right system size for each area. Popular configurations include cooling a master bedroom suite, home office, garage workshop, or a whole section of the home.",
  },
];

// Ideal use cases for mini splits
const idealUseCases = [
  {
    title: "Homes Without Ductwork",
    description:
      "Older homes, historic properties, and converted buildings often lack ductwork. Mini splits provide efficient climate control without the expense of installing new ducts.",
    icon: Home,
  },
  {
    title: "Room Additions",
    description:
      "Adding a room, sunroom, or bonus space? Mini splits are the perfect solution without modifying your existing HVAC system or ductwork.",
    icon: Building2,
  },
  {
    title: "Garage & Workshop",
    description:
      "Turn your garage or workshop into a comfortable year-round space. Mini splits can handle the extreme heat of Texas summers.",
    icon: Wrench,
  },
  {
    title: "Targeted Climate Control",
    description:
      "Have a room that's always too hot or cold? Add a mini split zone to solve comfort issues without affecting the rest of your home.",
    icon: ThermometerSun,
  },
  {
    title: "Home Offices",
    description:
      "Working from home? A mini split lets you keep your office at the perfect temperature without cooling the entire house.",
    icon: Settings,
  },
  {
    title: "Above-Garage Apartments",
    description:
      "Guest suites, in-law apartments, or rental units above the garage benefit from independent climate control.",
    icon: ArrowUpRight,
  },
];

// Services we offer for mini splits
const miniSplitServices = [
  {
    title: "Mini Split Installation",
    description:
      "Professional installation of new ductless mini split systems. Single-zone or multi-zone configurations for any space.",
  },
  {
    title: "Mini Split Repair",
    description:
      "Expert diagnosis and repair for all mini split brands. We fix refrigerant leaks, electrical issues, sensor problems, and more.",
  },
  {
    title: "Mini Split Maintenance",
    description:
      "Regular maintenance to keep your system running efficiently. Includes cleaning, filter replacement, and performance optimization.",
  },
];

/* =============================================================================
   PAGE COMPONENT
   ============================================================================= */

export default function MiniSplitPage() {
  return (
    <ServicePageTemplate
      title="Mini Split Systems in Cypress, TX"
      subtitle="Ductless Heating & Cooling Solutions"
      metaTitle="Mini Split Installation Cypress TX | Ductless AC | Diamond Aire"
      metaDescription="Mini split installation in Cypress TX. Ductless heating and cooling for homes without ductwork. Energy-efficient, quiet operation. Call (281) 255-4141."
      services={sidebarServices}
      currentServiceSlug="mini-split-systems"
      howItWorks={howItWorksSteps}
      benefits={benefits}
      faqs={faqs}
    >
      {/* Main Content - Service-Specific Information */}
      <div className="space-y-12">
        {/* Introduction */}
        <section>
          <H2 className="mb-6">What is a Mini Split System?</H2>
          <Paragraph size="lg" textColor="muted" className="mb-6">
            A mini split, also known as a ductless air conditioner or ductless
            heat pump, is a versatile heating and cooling system that doesn&apos;t
            require traditional ductwork. It&apos;s the perfect solution for homes
            that lack ducts, room additions, or anywhere you need precise
            climate control.
          </Paragraph>
          <Paragraph textColor="muted" className="mb-6">
            Mini split systems consist of a compact outdoor unit connected to
            one or more indoor units mounted on walls or ceilings. Only a small
            3-inch hole is needed to connect them, making installation quick
            and minimally invasive. Each indoor unit operates independently,
            giving you complete control over the temperature in each zone.
          </Paragraph>

          {/* Quick Service Highlights */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            <div className="bg-muted rounded-lg p-4 text-center">
              <Leaf className="h-8 w-8 mx-auto mb-2 text-primary" />
              <Paragraph weight="semibold" size="sm">
                25-50% Energy Savings
              </Paragraph>
            </div>
            <div className="bg-muted rounded-lg p-4 text-center">
              <Volume2 className="h-8 w-8 mx-auto mb-2 text-primary" />
              <Paragraph weight="semibold" size="sm">
                Whisper Quiet
              </Paragraph>
            </div>
            <div className="bg-muted rounded-lg p-4 text-center">
              <Gauge className="h-8 w-8 mx-auto mb-2 text-primary" />
              <Paragraph weight="semibold" size="sm">
                Zone Control
              </Paragraph>
            </div>
            <div className="bg-muted rounded-lg p-4 text-center">
              <ShieldCheck className="h-8 w-8 mx-auto mb-2 text-primary" />
              <Paragraph weight="semibold" size="sm">
                Expert Installation
              </Paragraph>
            </div>
          </div>
        </section>

        {/* Ideal Use Cases */}
        <section>
          <H3 className="mb-6">Ideal Use Cases for Mini Splits</H3>
          <Paragraph textColor="muted" className="mb-6">
            Mini split systems are incredibly versatile. Here are the most
            common scenarios where ductless systems shine:
          </Paragraph>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {idealUseCases.map((useCase, index) => (
              <div
                key={index}
                className="border border-border rounded-lg p-4 hover:border-secondary/50 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <useCase.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <Paragraph weight="semibold" className="mb-1">
                      {useCase.title}
                    </Paragraph>
                    <Paragraph size="sm" textColor="muted">
                      {useCase.description}
                    </Paragraph>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Our Mini Split Services */}
        <section>
          <H3 className="mb-6">Our Mini Split Services</H3>
          <div className="space-y-4">
            {miniSplitServices.map((service, index) => (
              <div
                key={index}
                className="bg-muted/50 rounded-lg p-6 border border-border"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="h-5 w-5 text-secondary-foreground" />
                  </div>
                  <div>
                    <Paragraph weight="semibold" className="mb-2 text-lg">
                      {service.title}
                    </Paragraph>
                    <Paragraph textColor="muted">{service.description}</Paragraph>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Key Benefits Deep Dive */}
        <section className="bg-primary/5 rounded-xl p-6 md:p-8 border border-primary/10">
          <H3 className="mb-6">Why Choose a Mini Split System?</H3>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center flex-shrink-0">
                <Zap className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <Paragraph weight="semibold" className="mb-1">
                  Superior Energy Efficiency
                </Paragraph>
                <Paragraph textColor="muted">
                  Mini splits achieve SEER ratings of 20-30+, far exceeding
                  traditional systems. Without ductwork, you eliminate the
                  20-30% energy loss typical of ducted systems. Inverter
                  technology means the compressor adjusts speed rather than
                  cycling on and off, reducing energy consumption.
                </Paragraph>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center flex-shrink-0">
                <Settings className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <Paragraph weight="semibold" className="mb-1">
                  Precise Temperature Control
                </Paragraph>
                <Paragraph textColor="muted">
                  Each zone has its own thermostat and remote control. Set the
                  bedroom to 68°F while keeping the living room at 72°F. Only
                  heat or cool the rooms you&apos;re using, maximizing comfort and
                  savings.
                </Paragraph>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center flex-shrink-0">
                <Wrench className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <Paragraph weight="semibold" className="mb-1">
                  Quick, Clean Installation
                </Paragraph>
                <Paragraph textColor="muted">
                  Most installations are completed in a single day. Only a small
                  3-inch hole is needed - no tearing out walls or ceilings for
                  ductwork. Our technicians leave your home clean and your new
                  system ready to use.
                </Paragraph>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center flex-shrink-0">
                <Volume2 className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <Paragraph weight="semibold" className="mb-1">
                  Whisper-Quiet Operation
                </Paragraph>
                <Paragraph textColor="muted">
                  Indoor units operate at just 19-32 decibels - quieter than a
                  library or a whispered conversation. Outdoor units are also
                  remarkably quiet, keeping your outdoor spaces peaceful.
                </Paragraph>
              </div>
            </div>
          </div>
        </section>

        {/* Services Checklist */}
        <section>
          <H3 className="mb-6">Complete Mini Split Solutions</H3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              "Single-Zone Mini Split Systems",
              "Multi-Zone Mini Split Systems (2-5 zones)",
              "Wall-Mounted Indoor Units",
              "Ceiling Cassette Units",
              "Floor-Mounted Units",
              "Mini Split Repair (All Brands)",
              "Refrigerant Leak Repair",
              "Compressor & Fan Motor Repair",
              "Remote Control Programming",
              "Annual Maintenance Plans",
              "Filter Cleaning & Replacement",
              "System Performance Optimization",
            ].map((service, index) => (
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

        {/* Financing CTA */}
        <section className="bg-secondary/10 rounded-xl p-6 md:p-8 border border-secondary/20">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="flex-shrink-0">
              <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center">
                <CircleDollarSign className="h-8 w-8 text-secondary-foreground" />
              </div>
            </div>
            <div className="flex-1 text-center md:text-left">
              <H3 className="mb-2">Flexible Financing Available</H3>
              <Paragraph textColor="muted" className="mb-4">
                A mini split system is an investment in your comfort and energy
                savings. We offer 0% interest financing through Wells Fargo with
                low monthly payments. Get approved in minutes and enjoy
                year-round comfort without breaking the bank.
              </Paragraph>
              <CTAButton variant="primary" size="default" href="/financing" showArrow>
                Learn About Financing
              </CTAButton>
            </div>
          </div>
        </section>

        {/* Service Areas Mention */}
        <section>
          <H3 className="mb-4">Serving Cypress & Surrounding Areas</H3>
          <Paragraph textColor="muted">
            Diamond Aire Mechanical proudly provides mini split installation,
            repair, and maintenance services throughout Cypress, TX and the
            greater Houston area, including Tomball, Spring, The Woodlands,
            Katy, Jersey Village, Copperfield, and Fairfield. Whether you&apos;re
            adding climate control to a new space or replacing an existing
            system, we have the expertise to deliver excellent results.
          </Paragraph>
        </section>
      </div>
    </ServicePageTemplate>
  );
}
