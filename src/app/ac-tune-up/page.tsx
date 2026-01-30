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
  ClipboardCheck,
  Zap,
  DollarSign,
  ShieldCheck,
  Thermometer,
  Fan,
  Gauge,
  Battery,
  Droplets,
  CheckCircle,
  Calendar,
  BadgeCheck,
  ArrowRight,
} from "lucide-react";
import { CTAButton } from "@/components/CTAButton";
import Link from "next/link";

/* =============================================================================
   SEO METADATA
   ============================================================================= */

export const metadata: Metadata = {
  title: "AC Tune-Up Cypress TX | Maintenance Plans | Diamond Aire",
  description:
    "Professional AC tune-up in Cypress TX. Prevent costly breakdowns, extend system life, and improve efficiency. Seasonal maintenance plans available. Call (281) 255-4141.",
  keywords: [
    "AC tune-up Cypress TX",
    "AC maintenance",
    "air conditioning tune-up",
    "preventive maintenance",
    "HVAC maintenance",
    "AC service Cypress",
    "seasonal AC maintenance",
    "AC inspection",
    "Diamond Aire Mechanical",
  ],
  openGraph: {
    title: "AC Tune-Up Cypress TX | Maintenance Plans | Diamond Aire",
    description:
      "Professional AC tune-up in Cypress TX. Prevent costly breakdowns, extend system life. Seasonal maintenance plans available. Call (281) 255-4141.",
    type: "website",
  },
  alternates: {
    canonical: "/ac-tune-up",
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

// How It Works steps for AC Tune-Up
const howItWorksSteps: Step[] = [
  {
    number: 1,
    title: "Book Appointment",
    description:
      "Call us or book online to schedule your tune-up. We offer flexible scheduling to fit your busy life.",
    icon: "Calendar",
  },
  {
    number: 2,
    title: "On-Time Arrival",
    description:
      "Our licensed technician arrives at your scheduled time, ready with all the tools and equipment needed for a thorough tune-up.",
    icon: "Clock",
  },
  {
    number: 3,
    title: "Complete Tune-Up",
    description:
      "We perform our comprehensive 36-point inspection and tune-up, cleaning, calibrating, and testing every component of your system.",
    icon: "ClipboardCheck",
  },
  {
    number: 4,
    title: "Enjoy Comfort",
    description:
      "Leave with peace of mind knowing your AC is running at peak efficiency and ready to keep you cool all season long.",
    icon: "Snowflake",
  },
];

// Benefits of AC Tune-Up
const benefits: Benefit[] = [
  {
    title: "Improved Efficiency",
    description:
      "A well-maintained AC uses less energy to cool your home. Regular tune-ups can improve efficiency by 15-25%, lowering your utility bills.",
    icon: "Zap",
  },
  {
    title: "Fewer Breakdowns",
    description:
      "95% of AC breakdowns are preventable with regular maintenance. Catch small problems before they become expensive emergencies.",
    icon: "Shield",
  },
  {
    title: "Extended System Life",
    description:
      "With proper maintenance, your AC can last 15-20 years instead of the typical 10-12. That's significant savings on replacement costs.",
    icon: "Clock",
  },
  {
    title: "Better Indoor Comfort",
    description:
      "Clean coils, proper refrigerant levels, and calibrated controls mean more consistent temperatures and better humidity control.",
    icon: "Thermometer",
  },
  {
    title: "Healthier Air Quality",
    description:
      "We clean components that affect air quality, ensuring your system circulates clean, healthy air throughout your home.",
    icon: "Wind",
  },
  {
    title: "Protected Warranty",
    description:
      "Most manufacturer warranties require regular maintenance. Keep your warranty valid with documented professional tune-ups.",
    icon: "Award",
  },
];

// FAQ items for AC Tune-Up
const faqs: FAQ[] = [
  {
    question: "How often should I have my AC tuned up?",
    answer:
      "We recommend at least once a year, ideally in the spring before the cooling season begins. This ensures your system is ready for the hot Texas summer. If you have an older system or use your AC year-round, twice-yearly maintenance (spring and fall) is even better. Our membership plans include scheduled maintenance so you never have to remember.",
  },
  {
    question: "What's included in an AC tune-up?",
    answer:
      "Our comprehensive tune-up includes: full system inspection, indoor and outdoor coil cleaning, refrigerant level check and top-off if needed, thermostat calibration, electrical component testing, capacitor and contactor inspection, filter check and replacement, safety controls testing, condensate drain clearing, airflow and temperature differential check, and a written report of findings. We check 36 points in total.",
  },
  {
    question: "How long does an AC tune-up take?",
    answer:
      "A standard residential AC tune-up typically takes 45 minutes to 1.5 hours, depending on the system's condition and accessibility. If we discover issues that need attention, we'll discuss them with you and can often address minor repairs during the same visit.",
  },
  {
    question: "Will a tune-up lower my energy bills?",
    answer:
      "Yes! A properly maintained AC system operates more efficiently, which directly impacts your energy bills. Studies show that regular maintenance can improve efficiency by 15-25%. You may also qualify for utility rebates for maintaining your system. The tune-up typically pays for itself in energy savings within the first season.",
  },
  {
    question: "What if you find a problem during the tune-up?",
    answer:
      "If we discover any issues, we'll explain what we found, show you the problem when possible, and provide upfront pricing for repairs. You're never obligated to proceed - we simply give you the information you need to make an informed decision. Minor issues can often be addressed during the same visit.",
  },
  {
    question: "Do you offer maintenance plans?",
    answer:
      "Yes! Our membership program includes annual tune-ups, priority scheduling, discounts on repairs, and other valuable benefits. It's the easiest way to keep your system running efficiently year after year. Visit our membership page or ask your technician for details.",
  },
];

// Tune-Up Checklist Items
const tuneUpChecklist = [
  {
    category: "Inspection",
    items: [
      "Full system inspection",
      "Electrical connections check",
      "Capacitor and contactor inspection",
      "Safety controls testing",
      "Thermostat calibration",
    ],
    icon: ClipboardCheck,
  },
  {
    category: "Cleaning",
    items: [
      "Indoor coil cleaning",
      "Outdoor coil cleaning",
      "Condensate drain clearing",
      "Cabinet and housing cleaning",
      "Filter check & replacement",
    ],
    icon: Fan,
  },
  {
    category: "Performance",
    items: [
      "Refrigerant level check",
      "Airflow measurement",
      "Temperature differential test",
      "Voltage and amp draw testing",
      "System cycle testing",
    ],
    icon: Gauge,
  },
];

// Stats for the page
const maintenanceStats = [
  {
    stat: "95%",
    label: "of breakdowns are preventable with regular maintenance",
  },
  {
    stat: "15-25%",
    label: "energy savings from a well-maintained system",
  },
  {
    stat: "5-7 Years",
    label: "added lifespan with proper maintenance",
  },
  {
    stat: "$500+",
    label: "average savings vs. emergency repair costs",
  },
];

/* =============================================================================
   PAGE COMPONENT
   ============================================================================= */

export default function ACTuneUpPage() {
  return (
    <ServicePageTemplate
      title="AC Tune-Up in Cypress, TX"
      subtitle="Prevent Breakdowns - Extend System Life"
      metaTitle="AC Tune-Up Cypress TX | Maintenance Plans | Diamond Aire"
      metaDescription="Professional AC tune-up in Cypress TX. Prevent costly breakdowns, extend system life. Seasonal maintenance plans available. Call (281) 255-4141."
      services={sidebarServices}
      currentServiceSlug="ac-tune-up"
      howItWorks={howItWorksSteps}
      benefits={benefits}
      faqs={faqs}
    >
      {/* Main Content - Service-Specific Information */}
      <div className="space-y-12">
        {/* Introduction */}
        <section>
          <H2 className="mb-6">Protect Your Investment with Regular Maintenance</H2>
          <Paragraph size="lg" textColor="muted" className="mb-6">
            Your air conditioning system is one of the most important investments
            in your home. Just like your car needs regular oil changes, your AC
            needs annual tune-ups to run efficiently and reliably. Diamond Aire
            Mechanical&apos;s comprehensive AC tune-up service keeps your system
            running at peak performance all season long.
          </Paragraph>
          <Paragraph textColor="muted" className="mb-6">
            With over 30 years of experience serving Cypress and the Houston area,
            our licensed technicians know exactly what your system needs to
            deliver consistent comfort while minimizing energy costs. Don&apos;t wait
            for a breakdown in the middle of a Texas summer - schedule your
            tune-up today.
          </Paragraph>

          {/* Quick Service Highlights */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            <div className="bg-muted rounded-lg p-4 text-center">
              <ClipboardCheck className="h-8 w-8 mx-auto mb-2 text-primary" />
              <Paragraph weight="semibold" size="sm">
                36-Point Inspection
              </Paragraph>
            </div>
            <div className="bg-muted rounded-lg p-4 text-center">
              <Zap className="h-8 w-8 mx-auto mb-2 text-primary" />
              <Paragraph weight="semibold" size="sm">
                Improved Efficiency
              </Paragraph>
            </div>
            <div className="bg-muted rounded-lg p-4 text-center">
              <ShieldCheck className="h-8 w-8 mx-auto mb-2 text-primary" />
              <Paragraph weight="semibold" size="sm">
                Prevent Breakdowns
              </Paragraph>
            </div>
            <div className="bg-muted rounded-lg p-4 text-center">
              <DollarSign className="h-8 w-8 mx-auto mb-2 text-primary" />
              <Paragraph weight="semibold" size="sm">
                Lower Bills
              </Paragraph>
            </div>
          </div>
        </section>

        {/* What's Included Checklist */}
        <section>
          <H3 className="mb-6">What&apos;s Included in Our AC Tune-Up</H3>
          <Paragraph textColor="muted" className="mb-6">
            Our comprehensive tune-up covers every aspect of your AC system to
            ensure peak performance:
          </Paragraph>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {tuneUpChecklist.map((category, index) => (
              <div
                key={index}
                className="bg-muted/50 rounded-xl p-6 border border-border"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <category.icon className="h-5 w-5 text-primary" />
                  </div>
                  <H3 className="text-lg">{category.category}</H3>
                </div>
                <ul className="space-y-3">
                  {category.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-secondary flex-shrink-0 mt-1" />
                      <Paragraph size="sm">{item}</Paragraph>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Maintenance Statistics */}
        <section className="bg-primary rounded-xl p-6 md:p-8">
          <H3 textColor="white" className="text-center mb-8">
            Why Regular Maintenance Matters
          </H3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {maintenanceStats.map((item, index) => (
              <div key={index} className="text-center">
                <Paragraph
                  weight="semibold"
                  className="text-3xl md:text-4xl text-secondary mb-2 font-bold"
                >
                  {item.stat}
                </Paragraph>
                <Paragraph size="sm" className="text-white/80">
                  {item.label}
                </Paragraph>
              </div>
            ))}
          </div>
        </section>

        {/* Benefits Deep Dive */}
        <section>
          <H3 className="mb-6">Benefits of Regular AC Maintenance</H3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border border-border rounded-lg p-5 hover:border-secondary/50 transition-colors">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0">
                  <DollarSign className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <Paragraph weight="semibold" className="mb-2">
                    Save Money on Energy Bills
                  </Paragraph>
                  <Paragraph size="sm" textColor="muted">
                    Dirty coils, low refrigerant, and clogged filters force your
                    system to work harder. Our tune-up optimizes efficiency,
                    reducing energy consumption by 15-25%.
                  </Paragraph>
                </div>
              </div>
            </div>

            <div className="border border-border rounded-lg p-5 hover:border-secondary/50 transition-colors">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <Thermometer className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <Paragraph weight="semibold" className="mb-2">
                    Stay Cool All Summer
                  </Paragraph>
                  <Paragraph size="sm" textColor="muted">
                    A properly maintained system delivers consistent cooling
                    throughout your home. No more hot spots or temperature
                    fluctuations.
                  </Paragraph>
                </div>
              </div>
            </div>

            <div className="border border-border rounded-lg p-5 hover:border-secondary/50 transition-colors">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-red-100 flex items-center justify-center flex-shrink-0">
                  <Battery className="h-6 w-6 text-red-600" />
                </div>
                <div>
                  <Paragraph weight="semibold" className="mb-2">
                    Extend System Lifespan
                  </Paragraph>
                  <Paragraph size="sm" textColor="muted">
                    Regular maintenance can add 5-7 years to your system&apos;s life.
                    That&apos;s thousands of dollars in avoided replacement costs.
                  </Paragraph>
                </div>
              </div>
            </div>

            <div className="border border-border rounded-lg p-5 hover:border-secondary/50 transition-colors">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-amber-100 flex items-center justify-center flex-shrink-0">
                  <Droplets className="h-6 w-6 text-amber-600" />
                </div>
                <div>
                  <Paragraph weight="semibold" className="mb-2">
                    Better Humidity Control
                  </Paragraph>
                  <Paragraph size="sm" textColor="muted">
                    A well-maintained AC removes humidity effectively, keeping
                    your home comfortable and preventing mold and mildew growth.
                  </Paragraph>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Membership CTA - Highlighted Section */}
        <section className="bg-gradient-to-br from-secondary/20 via-secondary/10 to-secondary/5 rounded-xl p-6 md:p-8 border-2 border-secondary/30">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="flex-shrink-0">
              <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center">
                <BadgeCheck className="h-10 w-10 text-secondary-foreground" />
              </div>
            </div>
            <div className="flex-1 text-center md:text-left">
              <H3 className="mb-2">Get Year-Round Protection with Our Membership</H3>
              <Paragraph textColor="muted" className="mb-4">
                Never miss a tune-up again! Our membership program includes annual
                maintenance, priority scheduling, exclusive discounts on repairs,
                and more. It&apos;s the smartest way to protect your HVAC investment
                and ensure year-round comfort.
              </Paragraph>
              <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
                <CTAButton
                  variant="primary"
                  size="default"
                  href="/membership"
                  showArrow
                >
                  Explore Membership Benefits
                </CTAButton>
                <CTAButton
                  variant="outline"
                  size="default"
                  href="/contact"
                >
                  Schedule Tune-Up
                </CTAButton>
              </div>
            </div>
          </div>
        </section>

        {/* Membership Benefits Preview */}
        <section>
          <H3 className="mb-6">Membership Benefits Include:</H3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              "Annual AC tune-up included",
              "Annual heating tune-up included",
              "Priority scheduling (no waiting)",
              "15% discount on all repairs",
              "No overtime charges",
              "Extended parts warranty",
              "Exclusive member-only offers",
              "Peace of mind year-round",
            ].map((benefit, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg"
              >
                <CheckCircle className="h-5 w-5 text-secondary flex-shrink-0" />
                <Paragraph>{benefit}</Paragraph>
              </div>
            ))}
          </div>
          <div className="mt-6 text-center">
            <Link
              href="/membership"
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-semibold transition-colors"
            >
              View Full Membership Details
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* When to Schedule */}
        <section className="bg-primary/5 rounded-xl p-6 md:p-8 border border-primary/10">
          <H3 className="mb-4">When Should You Schedule a Tune-Up?</H3>
          <Paragraph textColor="muted" className="mb-6">
            The best time for an AC tune-up is in the spring, before the cooling
            season begins. However, it&apos;s never too late to maintain your system:
          </Paragraph>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Calendar className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
              <div>
                <Paragraph weight="semibold">Spring (Ideal)</Paragraph>
                <Paragraph size="sm" textColor="muted">
                  Schedule in March or April to ensure your system is ready
                  before the heat arrives. Beat the rush and enjoy priority
                  scheduling.
                </Paragraph>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Thermometer className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
              <div>
                <Paragraph weight="semibold">Before a Heat Wave</Paragraph>
                <Paragraph size="sm" textColor="muted">
                  If you haven&apos;t had maintenance yet, schedule before major
                  temperature increases to avoid breakdowns during peak demand.
                </Paragraph>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
              <div>
                <Paragraph weight="semibold">After Purchase</Paragraph>
                <Paragraph size="sm" textColor="muted">
                  Just moved into a new home? A tune-up confirms your system is
                  in good condition and establishes a maintenance baseline.
                </Paragraph>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Gauge className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
              <div>
                <Paragraph weight="semibold">If Performance Declines</Paragraph>
                <Paragraph size="sm" textColor="muted">
                  Notice higher bills, reduced cooling, or strange noises? A
                  tune-up can identify and address issues before they worsen.
                </Paragraph>
              </div>
            </div>
          </div>
        </section>

        {/* Service Areas Mention */}
        <section>
          <H3 className="mb-4">Serving Cypress & Surrounding Areas</H3>
          <Paragraph textColor="muted">
            Diamond Aire Mechanical proudly provides AC tune-up and maintenance
            services throughout Cypress, TX and the greater Houston area, including
            Tomball, Spring, The Woodlands, Katy, Jersey Village, Copperfield,
            and Fairfield. Regular maintenance is the key to reliable comfort -
            let our experienced technicians keep your system running smoothly.
          </Paragraph>
        </section>
      </div>
    </ServicePageTemplate>
  );
}
