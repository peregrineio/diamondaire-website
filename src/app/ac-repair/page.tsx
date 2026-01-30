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
  Thermometer,
  Zap,
  Clock,
  ShieldCheck,
  Wrench,
  AlertTriangle,
  CheckCircle,
} from "lucide-react";

/* =============================================================================
   SEO METADATA
   ============================================================================= */

export const metadata: Metadata = {
  title: "AC Repair Cypress TX | 24/7 Emergency Service | Diamond Aire",
  description:
    "Expert AC repair in Cypress TX. 24/7 emergency service, same-day appointments available. Licensed technicians, fair prices, all brands serviced. Call (281) 255-4141 now.",
  keywords: [
    "AC repair Cypress TX",
    "air conditioning repair",
    "emergency AC repair",
    "24/7 AC service",
    "AC repair near me",
    "air conditioner repair Cypress",
    "HVAC repair Houston",
    "Diamond Aire Mechanical",
  ],
  openGraph: {
    title: "AC Repair Cypress TX | 24/7 Emergency Service | Diamond Aire",
    description:
      "Expert AC repair in Cypress TX. 24/7 emergency service, same-day appointments. Licensed technicians, fair prices. Call (281) 255-4141.",
    type: "website",
  },
  alternates: {
    canonical: "/ac-repair",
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
      "Call us or book online. We offer same-day appointments and 24/7 emergency service for urgent repairs.",
    icon: "Calendar",
  },
  {
    number: 2,
    title: "System Diagnosis",
    description:
      "Our licensed technician performs a thorough inspection using advanced diagnostic tools to identify the exact problem.",
    icon: "Search",
  },
  {
    number: 3,
    title: "Transparent Estimate",
    description:
      "We explain what's wrong and provide upfront pricing before any work begins. No hidden fees or surprises.",
    icon: "FileText",
  },
  {
    number: 4,
    title: "Professional Repairs",
    description:
      "Our expert technicians complete the repair using high-quality OEM parts backed by our satisfaction guarantee.",
    icon: "Wrench",
  },
  {
    number: 5,
    title: "Final Testing",
    description:
      "We thoroughly test your system to ensure proper operation and verify your complete satisfaction before leaving.",
    icon: "CheckCircle",
  },
];

// Benefits of choosing Diamond Aire for AC repair
const benefits: Benefit[] = [
  {
    title: "Reliable Cooling",
    description:
      "Get your AC working properly again with repairs that last. We fix it right the first time, guaranteed.",
    icon: "Snowflake",
  },
  {
    title: "Improved Air Quality",
    description:
      "A properly functioning AC system filters out allergens, dust, and pollutants for healthier indoor air.",
    icon: "Wind",
  },
  {
    title: "Lower Energy Bills",
    description:
      "Efficient AC systems use less energy. Our repairs optimize your system to reduce monthly utility costs.",
    icon: "Zap",
  },
  {
    title: "Extended Equipment Lifespan",
    description:
      "Timely repairs prevent small issues from becoming major problems, extending your AC system's life.",
    icon: "Clock",
  },
  {
    title: "30+ Years Experience",
    description:
      "Benefit from our decades of experience diagnosing and repairing all types of AC systems and brands.",
    icon: "Award",
  },
  {
    title: "Satisfaction Guaranteed",
    description:
      "We stand behind our work with a 100% satisfaction guarantee. Your comfort is our priority.",
    icon: "Shield",
  },
];

// FAQ items
const faqs: FAQ[] = [
  {
    question: "How can I tell if my AC needs repair?",
    answer:
      "Common signs include: warm air blowing from vents, unusual noises (grinding, squealing, or banging), weak airflow, frequent cycling on and off, unusual odors, water leaks around the unit, or higher than normal energy bills. If you notice any of these issues, it's best to call a professional before the problem worsens.",
  },
  {
    question: "How quickly can you fix my AC?",
    answer:
      "For emergency repairs, we offer 24/7 service and can often arrive within 1-2 hours. For non-emergency repairs, we typically offer same-day or next-day appointments. Most common repairs can be completed in a single visit, usually within 1-3 hours depending on the issue.",
  },
  {
    question: "Should I repair or replace my AC system?",
    answer:
      "Consider replacement if: your system is over 10-15 years old, repair costs exceed 50% of a new system, you're experiencing frequent breakdowns, or your energy bills are steadily increasing. Our technicians will give you honest advice and never push unnecessary replacements. We'll explain all options so you can make the best decision for your home and budget.",
  },
  {
    question: "Do you service all AC brands and models?",
    answer:
      "Yes! Our technicians are trained to repair all major brands including Carrier, Trane, Lennox, Rheem, Goodman, American Standard, York, Bryant, and many more. Whether you have a central AC, heat pump, or ductless mini-split system, we have the expertise to fix it.",
  },
  {
    question: "What does AC repair cost?",
    answer:
      "AC repair costs vary based on the issue. Minor repairs like capacitor replacement may cost $150-$300, while major repairs like compressor replacement can range from $800-$2,000+. We always provide upfront pricing before starting any work, and we offer 0% financing options through Wells Fargo for larger repairs.",
  },
  {
    question: "Do you offer any guarantees on your repairs?",
    answer:
      "Absolutely! All our repairs come with a parts and labor warranty. We use high-quality OEM parts and stand behind our workmanship. If an issue arises with a repair we've completed, we'll make it right at no additional cost to you.",
  },
];

// Common AC problems we fix
const commonProblems = [
  {
    title: "AC Not Cooling",
    description:
      "System runs but doesn't produce cold air. Could be low refrigerant, dirty coils, or compressor issues.",
  },
  {
    title: "AC Won't Turn On",
    description:
      "Complete system failure. Often caused by electrical issues, thermostat problems, or a tripped breaker.",
  },
  {
    title: "Strange Noises",
    description:
      "Grinding, squealing, or banging sounds indicate worn bearings, loose parts, or failing components.",
  },
  {
    title: "Weak Airflow",
    description:
      "Reduced air coming from vents. Usually caused by clogged filters, ductwork issues, or blower problems.",
  },
  {
    title: "Short Cycling",
    description:
      "System turns on and off frequently. May indicate an oversized unit, refrigerant leak, or sensor issue.",
  },
  {
    title: "Water Leaks",
    description:
      "Water pooling around the unit. Typically caused by clogged drain lines or frozen evaporator coils.",
  },
];

/* =============================================================================
   PAGE COMPONENT
   ============================================================================= */

export default function ACRepairPage() {
  return (
    <ServicePageTemplate
      title="AC Repair in Cypress, TX"
      subtitle="24/7 Emergency Service - Same-Day Appointments Available"
      metaTitle="AC Repair Cypress TX | 24/7 Emergency Service | Diamond Aire"
      metaDescription="Expert AC repair in Cypress TX. 24/7 emergency service, same-day appointments. Licensed technicians, fair prices. Call (281) 255-4141."
      services={sidebarServices}
      currentServiceSlug="ac-repair"
      howItWorks={howItWorksSteps}
      benefits={benefits}
      faqs={faqs}
    >
      {/* Main Content - Service-Specific Information */}
      <div className="space-y-12">
        {/* Introduction */}
        <section>
          <H2 className="mb-6">Expert AC Repair When You Need It Most</H2>
          <Paragraph size="lg" textColor="muted" className="mb-6">
            When your air conditioning breaks down in the Texas heat, you need
            fast, reliable repair service. Diamond Aire Mechanical has been
            serving Cypress and the surrounding Houston area for over 30 years,
            providing expert AC repair that gets your home comfortable again
            quickly.
          </Paragraph>
          <Paragraph textColor="muted" className="mb-6">
            Our licensed technicians are available 24/7 for emergency repairs
            and offer same-day appointments for non-urgent issues. We service
            all brands and models, use high-quality parts, and back every repair
            with our satisfaction guarantee.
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
              <Thermometer className="h-8 w-8 mx-auto mb-2 text-primary" />
              <Paragraph weight="semibold" size="sm">
                All Brands
              </Paragraph>
            </div>
            <div className="bg-muted rounded-lg p-4 text-center">
              <Zap className="h-8 w-8 mx-auto mb-2 text-primary" />
              <Paragraph weight="semibold" size="sm">
                Same-Day Service
              </Paragraph>
            </div>
            <div className="bg-muted rounded-lg p-4 text-center">
              <ShieldCheck className="h-8 w-8 mx-auto mb-2 text-primary" />
              <Paragraph weight="semibold" size="sm">
                Guaranteed Work
              </Paragraph>
            </div>
          </div>
        </section>

        {/* Services We Offer */}
        <section>
          <H3 className="mb-6">AC Repair Services We Offer</H3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              "Advanced Diagnostics & Troubleshooting",
              "Refrigerant Leak Detection & Repair",
              "Compressor Repair & Replacement",
              "Condenser & Evaporator Coil Service",
              "Electrical Component Repair",
              "Thermostat Repair & Replacement",
              "Blower Motor Repair",
              "Capacitor & Contactor Replacement",
              "Ductwork Inspection & Repair",
              "Emergency 24/7 Repairs",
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

        {/* Common Problems We Fix */}
        <section>
          <H3 className="mb-6">Common AC Problems We Fix</H3>
          <Paragraph textColor="muted" className="mb-6">
            Our experienced technicians diagnose and repair all types of air
            conditioning issues. Here are some of the most common problems we
            see:
          </Paragraph>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {commonProblems.map((problem, index) => (
              <div
                key={index}
                className="border border-border rounded-lg p-4 hover:border-secondary/50 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <AlertTriangle className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5" />
                  <div>
                    <Paragraph weight="semibold" className="mb-1">
                      {problem.title}
                    </Paragraph>
                    <Paragraph size="sm" textColor="muted">
                      {problem.description}
                    </Paragraph>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="bg-primary/5 rounded-xl p-6 md:p-8 border border-primary/10">
          <H3 className="mb-4">Why Cypress Homeowners Choose Diamond Aire</H3>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Wrench className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
              <div>
                <Paragraph weight="semibold">30+ Years of Experience</Paragraph>
                <Paragraph size="sm" textColor="muted">
                  Our family-owned business has been serving the Cypress and
                  Houston area since 1992. We&apos;ve seen and fixed it all.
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
              <Zap className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
              <div>
                <Paragraph weight="semibold">Upfront, Fair Pricing</Paragraph>
                <Paragraph size="sm" textColor="muted">
                  No hidden fees or surprise charges. We provide detailed
                  estimates before starting any work.
                </Paragraph>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
              <div>
                <Paragraph weight="semibold">Fast Response Times</Paragraph>
                <Paragraph size="sm" textColor="muted">
                  Emergency service available 24/7. We understand that AC
                  breakdowns don&apos;t wait for business hours.
                </Paragraph>
              </div>
            </div>
          </div>
        </section>

        {/* Service Areas Mention */}
        <section>
          <H3 className="mb-4">Serving Cypress & Surrounding Areas</H3>
          <Paragraph textColor="muted">
            Diamond Aire Mechanical proudly provides AC repair services
            throughout Cypress, TX and the greater Houston area, including
            Tomball, Spring, The Woodlands, Katy, Jersey Village, Copperfield,
            and Fairfield. No matter where you are in our service area, we can
            get to you fast when your AC needs repair.
          </Paragraph>
        </section>
      </div>
    </ServicePageTemplate>
  );
}
