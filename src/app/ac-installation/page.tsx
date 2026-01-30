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
  Snowflake,
  Zap,
  DollarSign,
  ShieldCheck,
  Leaf,
  Gauge,
  ThermometerSun,
  Home,
  Building2,
  CheckCircle,
  AlertTriangle,
  CreditCard,
} from "lucide-react";
import { CTAButton } from "@/components/CTAButton";

/* =============================================================================
   SEO METADATA
   ============================================================================= */

export const metadata: Metadata = {
  title: "AC Installation Cypress TX | New AC Systems | Diamond Aire",
  description:
    "Professional AC installation in Cypress TX. Energy-efficient systems, expert installation, 0% financing available. Free estimates. Call (281) 255-4141 for a consultation.",
  keywords: [
    "AC installation Cypress TX",
    "new AC system",
    "air conditioning installation",
    "AC replacement",
    "HVAC installation",
    "energy efficient AC",
    "AC upgrade",
    "central air installation Cypress",
    "Diamond Aire Mechanical",
  ],
  openGraph: {
    title: "AC Installation Cypress TX | New AC Systems | Diamond Aire",
    description:
      "Professional AC installation in Cypress TX. Energy-efficient systems, expert installation, 0% financing available. Call (281) 255-4141.",
    type: "website",
  },
  alternates: {
    canonical: "/ac-installation",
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

// How It Works steps for AC Installation
const howItWorksSteps: Step[] = [
  {
    number: 1,
    title: "Schedule Free Estimate",
    description:
      "Call us or book online to schedule your free, no-obligation consultation. We work around your schedule.",
    icon: "Calendar",
  },
  {
    number: 2,
    title: "In-Home Evaluation",
    description:
      "Our expert technician visits your home to assess your cooling needs, measure your space, and evaluate your existing ductwork.",
    icon: "ClipboardCheck",
  },
  {
    number: 3,
    title: "Upfront Quote & System Selection",
    description:
      "We provide a detailed, transparent quote with multiple system options tailored to your home size, budget, and efficiency goals.",
    icon: "FileText",
  },
  {
    number: 4,
    title: "Professional Installation",
    description:
      "Our licensed technicians install your new system with precision, following manufacturer specifications and local building codes.",
    icon: "Wrench",
  },
  {
    number: 5,
    title: "Final Inspection & Walkthrough",
    description:
      "We test your new system thoroughly, explain all features, register your warranty, and ensure your complete satisfaction.",
    icon: "CheckCircle",
  },
];

// Benefits of choosing Diamond Aire for AC Installation
const benefits: Benefit[] = [
  {
    title: "Customized Solutions",
    description:
      "We size and select your system based on your home's specific needs, ensuring optimal comfort and efficiency for every room.",
    icon: "Home",
  },
  {
    title: "Energy-Efficient Systems",
    description:
      "We install high-efficiency units (up to 20+ SEER) that can reduce your energy bills by 20-40% compared to older systems.",
    icon: "Leaf",
  },
  {
    title: "Expert Installation",
    description:
      "Proper installation is crucial for system performance. Our licensed technicians follow best practices for maximum efficiency and longevity.",
    icon: "Award",
  },
  {
    title: "Improved Air Quality",
    description:
      "New systems include advanced filtration options that remove allergens, dust, and pollutants for healthier indoor air.",
    icon: "Wind",
  },
  {
    title: "Upfront Pricing",
    description:
      "No hidden fees or surprises. You'll know the exact cost before we begin, and we offer flexible financing options to fit your budget.",
    icon: "DollarSign",
  },
  {
    title: "Warranty Protection",
    description:
      "New systems come with manufacturer warranties plus our workmanship guarantee, giving you peace of mind for years to come.",
    icon: "Shield",
  },
];

// FAQ items for AC Installation
const faqs: FAQ[] = [
  {
    question: "What size AC unit do I need?",
    answer:
      "AC system sizing depends on several factors: your home's square footage, ceiling height, insulation quality, number of windows, local climate, and sun exposure. An undersized unit won't cool effectively, while an oversized unit will short-cycle and waste energy. During our free in-home evaluation, we perform a detailed load calculation to determine the perfect size for your specific home. This ensures optimal comfort and efficiency.",
  },
  {
    question: "Is your work guaranteed?",
    answer:
      "Absolutely! Every installation comes with multiple layers of protection. First, all major equipment includes manufacturer warranties (typically 5-10 years on parts, sometimes longer on compressors). Second, we provide our own workmanship guarantee on the installation itself. If any issues arise related to our work, we'll make it right at no additional cost. We stand behind every system we install.",
  },
  {
    question: "How do I know if I need a new system?",
    answer:
      "Consider replacement if your system is 10-15+ years old, repair costs exceed 50% of a new system's value, you're experiencing frequent breakdowns, your energy bills are steadily increasing, some rooms won't cool properly, or your system uses R-22 refrigerant (being phased out). Our technicians will give you honest advice and never push unnecessary replacements.",
  },
  {
    question: "How long does AC installation take?",
    answer:
      "Most residential AC installations are completed in a single day (4-8 hours). However, if ductwork modifications or electrical upgrades are needed, it may take 1-2 days. During your consultation, we'll provide a clear timeline so you know exactly what to expect.",
  },
  {
    question: "Do you offer financing for new AC systems?",
    answer:
      "Yes! We understand that a new AC system is a significant investment. That's why we offer 0% interest financing options through Wells Fargo for qualified buyers. You can get approved quickly and enjoy low monthly payments that fit your budget. Ask about our current financing promotions during your free estimate.",
  },
  {
    question: "What brands do you install?",
    answer:
      "We install top-quality brands including Carrier, Trane, Lennox, Rheem, Goodman, American Standard, and more. We'll recommend the best options based on your needs, budget, and the specific requirements of your home. All the brands we offer are reliable, efficient, and backed by strong warranties.",
  },
];

// Signs you need a new AC system
const signsNeedNewSystem = [
  {
    title: "System is 10-15+ Years Old",
    description:
      "Older units are less efficient and more prone to breakdowns. New systems can cut energy costs by 20-40%.",
  },
  {
    title: "Frequent Repairs",
    description:
      "If you're calling for repairs multiple times a year, those costs add up. A new system may be more economical.",
  },
  {
    title: "Rising Energy Bills",
    description:
      "Increasing utility costs often indicate your system is losing efficiency and working harder to cool your home.",
  },
  {
    title: "Inconsistent Cooling",
    description:
      "Hot spots, temperature swings, or rooms that won't cool properly suggest your system is struggling.",
  },
  {
    title: "Uses R-22 Refrigerant",
    description:
      "R-22 is being phased out and is now expensive. New systems use environmentally friendly R-410A.",
  },
  {
    title: "Excessive Noise or Odors",
    description:
      "Strange sounds or musty smells can indicate serious problems that may not be worth repairing.",
  },
];

// Types of systems offered
const systemTypes = [
  {
    title: "Central Air Conditioning",
    description:
      "Traditional whole-home cooling through ductwork. Ideal for homes with existing duct systems.",
    icon: Home,
  },
  {
    title: "Heat Pump Systems",
    description:
      "Efficient heating and cooling in one unit. Perfect for Texas's mild winters and hot summers.",
    icon: ThermometerSun,
  },
  {
    title: "High-Efficiency Units (16-20+ SEER)",
    description:
      "Maximum energy savings with the latest technology. Qualify for utility rebates and tax credits.",
    icon: Leaf,
  },
  {
    title: "Ductless Mini-Split Systems",
    description:
      "Zone cooling without ductwork. Great for additions, garages, or homes without ducts.",
    icon: Snowflake,
  },
  {
    title: "Commercial HVAC Systems",
    description:
      "Powerful, reliable cooling for offices, retail spaces, and commercial buildings.",
    icon: Building2,
  },
];

/* =============================================================================
   PAGE COMPONENT
   ============================================================================= */

export default function ACInstallationPage() {
  return (
    <ServicePageTemplate
      title="AC Installation in Cypress, TX"
      subtitle="Energy-Efficient Systems - Expert Installation"
      metaTitle="AC Installation Cypress TX | New AC Systems | Diamond Aire"
      metaDescription="Professional AC installation in Cypress TX. Energy-efficient systems, expert installation, 0% financing available. Call (281) 255-4141."
      services={sidebarServices}
      currentServiceSlug="ac-installation"
      howItWorks={howItWorksSteps}
      benefits={benefits}
      faqs={faqs}
    >
      {/* Main Content - Service-Specific Information */}
      <div className="space-y-12">
        {/* Introduction */}
        <section>
          <H2 className="mb-6">Professional AC Installation You Can Trust</H2>
          <Paragraph size="lg" textColor="muted" className="mb-6">
            When it&apos;s time for a new air conditioning system, you want it done
            right the first time. Diamond Aire Mechanical has been installing
            AC systems in Cypress and the Houston area for over 30 years,
            delivering energy-efficient cooling solutions that keep your home
            comfortable for years to come.
          </Paragraph>
          <Paragraph textColor="muted" className="mb-6">
            A new AC system is a significant investment, and proper installation
            is crucial for performance, efficiency, and longevity. Our licensed
            technicians follow manufacturer specifications and industry best
            practices to ensure your new system operates at peak performance
            from day one.
          </Paragraph>

          {/* Quick Service Highlights */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            <div className="bg-muted rounded-lg p-4 text-center">
              <DollarSign className="h-8 w-8 mx-auto mb-2 text-primary" />
              <Paragraph weight="semibold" size="sm">
                Free Estimates
              </Paragraph>
            </div>
            <div className="bg-muted rounded-lg p-4 text-center">
              <Leaf className="h-8 w-8 mx-auto mb-2 text-primary" />
              <Paragraph weight="semibold" size="sm">
                Energy Efficient
              </Paragraph>
            </div>
            <div className="bg-muted rounded-lg p-4 text-center">
              <CreditCard className="h-8 w-8 mx-auto mb-2 text-primary" />
              <Paragraph weight="semibold" size="sm">
                0% Financing
              </Paragraph>
            </div>
            <div className="bg-muted rounded-lg p-4 text-center">
              <ShieldCheck className="h-8 w-8 mx-auto mb-2 text-primary" />
              <Paragraph weight="semibold" size="sm">
                Warranty Included
              </Paragraph>
            </div>
          </div>
        </section>

        {/* Services We Offer */}
        <section>
          <H3 className="mb-6">AC Installation Services We Offer</H3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              "New AC System Installation",
              "System Replacement & Upgrades",
              "Ductwork Evaluation & Modification",
              "Smart Thermostat Integration",
              "Residential Installation",
              "Commercial Installation",
              "Load Calculation & System Sizing",
              "Permit Processing",
              "Old System Removal & Disposal",
              "Warranty Registration",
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

        {/* Types of Systems */}
        <section>
          <H3 className="mb-6">Types of AC Systems We Install</H3>
          <Paragraph textColor="muted" className="mb-6">
            We offer a wide range of air conditioning systems to match your home,
            budget, and efficiency goals:
          </Paragraph>
          <div className="grid grid-cols-1 gap-4">
            {systemTypes.map((system, index) => (
              <div
                key={index}
                className="border border-border rounded-lg p-4 hover:border-secondary/50 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <system.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <Paragraph weight="semibold" className="mb-1">
                      {system.title}
                    </Paragraph>
                    <Paragraph size="sm" textColor="muted">
                      {system.description}
                    </Paragraph>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Signs You Need a New System */}
        <section>
          <H3 className="mb-6">Signs You Need a New AC System</H3>
          <Paragraph textColor="muted" className="mb-6">
            Not sure if it&apos;s time to replace your AC? Here are common signs that
            indicate a new system may be the best choice:
          </Paragraph>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {signsNeedNewSystem.map((sign, index) => (
              <div
                key={index}
                className="border border-border rounded-lg p-4 hover:border-secondary/50 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <AlertTriangle className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5" />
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
            ))}
          </div>
        </section>

        {/* Why Installation Matters */}
        <section className="bg-primary/5 rounded-xl p-6 md:p-8 border border-primary/10">
          <H3 className="mb-4">Why Professional Installation Matters</H3>
          <Paragraph textColor="muted" className="mb-6">
            Even the best AC system won&apos;t perform well if it&apos;s not installed
            correctly. Here&apos;s why proper installation is crucial:
          </Paragraph>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Gauge className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
              <div>
                <Paragraph weight="semibold">Optimal Performance</Paragraph>
                <Paragraph size="sm" textColor="muted">
                  Proper refrigerant charge, airflow calibration, and electrical
                  connections ensure your system runs at peak efficiency.
                </Paragraph>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Zap className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
              <div>
                <Paragraph weight="semibold">Maximum Energy Savings</Paragraph>
                <Paragraph size="sm" textColor="muted">
                  Improper installation can reduce efficiency by 30% or more.
                  Our precise installation ensures you get the efficiency you
                  paid for.
                </Paragraph>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
              <div>
                <Paragraph weight="semibold">Protected Warranty</Paragraph>
                <Paragraph size="sm" textColor="muted">
                  Many manufacturer warranties require professional installation
                  by a licensed contractor. We ensure your warranty is valid.
                </Paragraph>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Snowflake className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
              <div>
                <Paragraph weight="semibold">Longer System Life</Paragraph>
                <Paragraph size="sm" textColor="muted">
                  Correctly installed systems experience less stress and last
                  longer, often 15-20 years with proper maintenance.
                </Paragraph>
              </div>
            </div>
          </div>
        </section>

        {/* Financing CTA */}
        <section className="bg-secondary/10 rounded-xl p-6 md:p-8 border border-secondary/20">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="flex-shrink-0">
              <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center">
                <CreditCard className="h-8 w-8 text-secondary-foreground" />
              </div>
            </div>
            <div className="flex-1 text-center md:text-left">
              <H3 className="mb-2">Flexible Financing Available</H3>
              <Paragraph textColor="muted" className="mb-4">
                Don&apos;t let budget concerns stop you from getting the comfort you
                deserve. We offer 0% interest financing through Wells Fargo with
                low monthly payments that fit your budget. Get approved in minutes!
              </Paragraph>
              <CTAButton
                variant="primary"
                size="default"
                href="/financing"
                showArrow
              >
                Learn About Financing
              </CTAButton>
            </div>
          </div>
        </section>

        {/* Service Areas Mention */}
        <section>
          <H3 className="mb-4">Serving Cypress & Surrounding Areas</H3>
          <Paragraph textColor="muted">
            Diamond Aire Mechanical proudly provides AC installation services
            throughout Cypress, TX and the greater Houston area, including
            Tomball, Spring, The Woodlands, Katy, Jersey Village, Copperfield,
            and Fairfield. Whether you&apos;re upgrading an existing system or
            installing AC in a new construction home, we have the expertise to
            deliver exceptional results.
          </Paragraph>
        </section>
      </div>
    </ServicePageTemplate>
  );
}
