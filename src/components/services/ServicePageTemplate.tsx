"use client";

import * as React from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import {
  Phone,
  ChevronRight,
  CreditCard,
  CheckCircle2,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import * as Icons from "lucide-react";
import { cn } from "@/lib/utils";
import { CTAButton } from "@/components/CTAButton";
import { Container } from "@/components/Container";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CONTACT_INFO } from "@/lib/constants/site";

/* =============================================================================
   TYPE DEFINITIONS
   ============================================================================= */

export interface ServiceItem {
  /** Service name */
  name: string;
  /** URL slug for the service */
  slug: string;
  /** Short description of the service */
  shortDescription?: string;
  /** Icon name from lucide-react */
  icon?: string;
}

export interface Step {
  /** Step number (1, 2, 3, etc.) */
  number: number;
  /** Step title */
  title: string;
  /** Step description */
  description: string;
  /** Optional icon name from lucide-react */
  icon?: string;
}

export interface Benefit {
  /** Benefit title */
  title: string;
  /** Benefit description */
  description: string;
  /** Icon name from lucide-react */
  icon?: string;
}

export interface FAQ {
  /** Question text */
  question: string;
  /** Answer text (can include HTML) */
  answer: string;
}

export interface ServicePageTemplateProps {
  /** Page title (H1 in hero) */
  title: string;
  /** Page subtitle (below H1) */
  subtitle: string;
  /** SEO meta title */
  metaTitle: string;
  /** SEO meta description */
  metaDescription: string;
  /** Hero background image URL (optional) */
  heroImage?: string;
  /** List of all services for sidebar navigation */
  services: ServiceItem[];
  /** Current service slug (for highlighting in sidebar) */
  currentServiceSlug: string;
  /** How it works steps */
  howItWorks: Step[];
  /** Service benefits */
  benefits: Benefit[];
  /** FAQ items */
  faqs: FAQ[];
  /** Main content area - service-specific content */
  children?: React.ReactNode;
  /** Optional additional className */
  className?: string;
}

/* =============================================================================
   ANIMATION VARIANTS  —  "Refined Warmth" cubic-bezier easing
   ============================================================================= */

const refinedEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: refinedEase,
    },
  },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15,
      ease: refinedEase,
    },
  },
};

const staggerItem: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: refinedEase,
    },
  },
};

/* =============================================================================
   HELPER FUNCTION
   ============================================================================= */

/**
 * Get a Lucide icon component by name
 */
function getIconByName(iconName: string | undefined): LucideIcon | null {
  if (!iconName) return null;
  // Capitalize first letter and handle common patterns
  const formattedName = iconName.charAt(0).toUpperCase() + iconName.slice(1);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const IconComponent = (Icons as any)[formattedName];
  return IconComponent || null;
}

/* =============================================================================
   REUSABLE EYEBROW LABEL
   ============================================================================= */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-diamond-gold">
      {children}
    </span>
  );
}

/* =============================================================================
   SUB-COMPONENTS
   ============================================================================= */

/**
 * Service Page Hero Section
 */
function ServiceHero({
  title,
  subtitle,
  heroImage,
}: {
  title: string;
  subtitle: string;
  heroImage?: string;
}) {
  return (
    <section
      className="relative w-full py-20 md:py-24 lg:py-32 overflow-hidden"
      aria-labelledby="service-hero-heading"
    >
      {/* Background */}
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-br from-primary via-primary to-diamond-dark-blue"
        aria-hidden="true"
      >
        {/* Optional background image */}
        {heroImage && (
          <div
            className="absolute inset-0 opacity-20 bg-cover bg-center"
            style={{ backgroundImage: `url(${heroImage})` }}
          />
        )}

        {/* Grain texture overlay */}
        <svg
          className="absolute inset-0 h-full w-full opacity-[0.035]"
          aria-hidden="true"
        >
          <filter id="grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.65"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#grain)" />
        </svg>

        {/* Dot grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(circle_at_50%_50%,_white_1px,_transparent_1px)] bg-[length:24px_24px]"
        />

        {/* Gradient shine */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-diamond-light-blue/15 to-transparent" />
      </div>

      <Container>
        <motion.div
          className="flex flex-col items-center text-center max-w-4xl mx-auto"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {/* Eyebrow */}
          <motion.div variants={fadeInUp} className="mb-5">
            <Eyebrow>Expert HVAC Services</Eyebrow>
          </motion.div>

          {/* Title */}
          <motion.div variants={fadeInUp}>
            <h1
              id="service-hero-heading"
              className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-white mb-4 md:mb-6"
            >
              {title}
            </h1>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            variants={fadeInUp}
            className="font-body text-lg md:text-xl lg:text-2xl text-white/80 leading-relaxed mb-8 md:mb-10 max-w-2xl"
          >
            {subtitle}
          </motion.p>

          {/* Inline Trust Indicators */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 mb-10"
          >
            <span className="text-white/60 text-sm font-body">5-Star Rated</span>
            <span className="text-diamond-gold text-[8px]" aria-hidden="true">&#9679;</span>
            <span className="text-white/60 text-sm font-body">30+ Years Experience</span>
            <span className="text-diamond-gold text-[8px]" aria-hidden="true">&#9679;</span>
            <span className="text-white/60 text-sm font-body">Licensed &amp; Insured</span>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row gap-4 sm:gap-6 w-full sm:w-auto"
          >
            <CTAButton
              variant="primary"
              size="lg"
              href="/contact"
              showArrow
              className="w-full sm:w-auto shadow-[0_4px_24px_rgba(255,215,0,0.25)] hover:shadow-[0_4px_32px_rgba(255,215,0,0.35)]"
            >
              Get Free Estimate
            </CTAButton>
            <CTAButton
              variant="outlineLight"
              size="lg"
              phoneNumber={CONTACT_INFO.phone}
              showPhone
              className="w-full sm:w-auto"
            >
              Call {CONTACT_INFO.phone}
            </CTAButton>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}

/**
 * Services Sidebar Navigation
 */
function ServiceSidebar({
  services,
  currentServiceSlug,
}: {
  services: ServiceItem[];
  currentServiceSlug: string;
}) {
  return (
    <aside className="w-full lg:w-80 lg:flex-shrink-0">
      <div className="sticky top-24 space-y-6">
        {/* Services Navigation */}
        <div className="rounded-2xl border border-gray-100 bg-white overflow-hidden">
          <div className="px-6 py-5">
            <Eyebrow>Our Services</Eyebrow>
            <h3 className="font-heading font-bold text-lg text-foreground mt-2">
              Browse Services
            </h3>
          </div>
          <nav className="px-3 pb-3">
            <ul className="space-y-1">
              {services.map((service) => {
                const isActive = service.slug === currentServiceSlug;
                const IconComponent = getIconByName(service.icon);

                return (
                  <li key={service.slug}>
                    <Link
                      href={`/${service.slug}`}
                      className={cn(
                        "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                        isActive
                          ? "bg-primary/5 text-primary font-semibold border-l-2 border-diamond-gold"
                          : "text-muted-foreground hover:bg-gray-50 hover:text-foreground"
                      )}
                    >
                      {IconComponent && (
                        <IconComponent
                          className={cn(
                            "h-5 w-5 flex-shrink-0 transition-colors",
                            isActive
                              ? "text-diamond-gold"
                              : "text-muted-foreground group-hover:text-primary"
                          )}
                        />
                      )}
                      <span className="font-body text-sm">{service.name}</span>
                      <ChevronRight
                        className={cn(
                          "ml-auto h-4 w-4 opacity-0 transition-all duration-200",
                          isActive
                            ? "opacity-100 text-diamond-gold"
                            : "group-hover:opacity-100"
                        )}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        {/* Financing CTA Card — frosted glass on navy */}
        <div className="relative rounded-2xl overflow-hidden">
          <div className="absolute inset-0 bg-primary" aria-hidden="true" />
          <div className="relative backdrop-blur-sm bg-white/[0.06] border border-white/10 rounded-2xl p-6 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-diamond-gold/15">
              <CreditCard className="h-6 w-6 text-diamond-gold" />
            </div>
            <h4 className="font-heading font-bold text-white text-lg mb-2">
              Financing Available
            </h4>
            <p className="font-body text-sm text-white/70 leading-relaxed mb-5">
              0% interest financing options through Wells Fargo. Get approved in minutes!
            </p>
            <CTAButton
              variant="primary"
              size="sm"
              href="/financing"
              showArrow
              className="w-full"
            >
              Learn More
            </CTAButton>
          </div>
        </div>

        {/* Quick Contact — navy background */}
        <div className="rounded-2xl bg-primary p-6 text-center">
          <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-diamond-gold/15">
            <Phone className="h-5 w-5 text-diamond-gold" />
          </div>
          <p className="font-heading font-semibold text-white mb-1">
            Need Help Now?
          </p>
          <p className="font-body text-sm text-white/60 mb-4">
            24/7 Emergency Service Available
          </p>
          <CTAButton
            variant="primary"
            size="sm"
            phoneNumber={CONTACT_INFO.phone}
            showPhone
            className="w-full"
          >
            {CONTACT_INFO.phone}
          </CTAButton>
        </div>
      </div>
    </aside>
  );
}

/**
 * How It Works Section
 */
function HowItWorksSection({ steps }: { steps: Step[] }) {
  if (!steps || steps.length === 0) return null;

  return (
    <section className="bg-[#FAFAFA] py-20 md:py-24 lg:py-32">
      <Container>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Left-aligned editorial header */}
          <motion.div variants={fadeInUp} className="mb-14 max-w-2xl">
            <Eyebrow>Our Process</Eyebrow>
            <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-[2.75rem] text-foreground mt-3 mb-4 leading-tight">
              How It Works
            </h2>
            <p className="font-body text-lg text-muted-foreground leading-relaxed">
              Our simple process ensures you get the service you need, fast.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {steps.map((step) => {
              const IconComponent = getIconByName(step.icon);

              return (
                <motion.div
                  key={step.number}
                  variants={staggerItem}
                  className="group"
                >
                  <div className="bg-white rounded-2xl border border-gray-100 p-6 h-full transition-shadow duration-300 hover:shadow-lg hover:shadow-black/[0.04]">
                    {/* Numbered step label */}
                    <div className="flex items-center gap-3 mb-4">
                      <span className="font-heading font-bold text-2xl text-diamond-gold/40">
                        {String(step.number).padStart(2, "0")}
                      </span>
                      {IconComponent && (
                        <IconComponent className="h-5 w-5 text-primary/60" />
                      )}
                    </div>

                    {/* Content */}
                    <h4 className="font-heading font-semibold text-lg text-foreground mb-2">
                      {step.title}
                    </h4>
                    <p className="font-body text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

/**
 * Benefits Grid Section
 */
function BenefitsSection({ benefits }: { benefits: Benefit[] }) {
  if (!benefits || benefits.length === 0) return null;

  return (
    <section className="bg-white py-20 md:py-24 lg:py-32">
      <Container>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Left-aligned editorial header */}
          <motion.div variants={fadeInUp} className="mb-14 max-w-2xl">
            <Eyebrow>Why Choose Us</Eyebrow>
            <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-[2.75rem] text-foreground mt-3 mb-4 leading-tight">
              The Diamond Aire Difference
            </h2>
            <p className="font-body text-lg text-muted-foreground leading-relaxed">
              Experience the Diamond Aire difference with every service call.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => {
              const IconComponent = getIconByName(benefit.icon);

              return (
                <motion.div
                  key={index}
                  variants={staggerItem}
                  className="group"
                >
                  <div className="bg-[#FAFAFA] rounded-xl p-6 h-full border border-transparent transition-all duration-300 hover:bg-white hover:shadow-lg hover:shadow-black/[0.04] hover:border-primary/10">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center transition-colors duration-300 group-hover:bg-primary/10">
                        {IconComponent ? (
                          <IconComponent className="h-6 w-6 text-primary transition-colors duration-300" />
                        ) : (
                          <CheckCircle2 className="h-6 w-6 text-primary transition-colors duration-300" />
                        )}
                      </div>
                      <div>
                        <h4 className="font-heading font-semibold text-lg text-foreground mb-2">
                          {benefit.title}
                        </h4>
                        <p className="font-body text-muted-foreground leading-relaxed">
                          {benefit.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

/**
 * FAQ Accordion Section
 */
function FAQSection({ faqs }: { faqs: FAQ[] }) {
  if (!faqs || faqs.length === 0) return null;

  return (
    <section className="bg-[#F7F7F5] py-20 md:py-24 lg:py-32">
      <Container>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Left-aligned editorial header */}
          <motion.div variants={fadeInUp} className="mb-14 max-w-2xl">
            <Eyebrow>Common Questions</Eyebrow>
            <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-[2.75rem] text-foreground mt-3 mb-4 leading-tight">
              Frequently Asked Questions
            </h2>
            <p className="font-body text-lg text-muted-foreground leading-relaxed">
              Find answers to common questions about our services.
            </p>
          </motion.div>

          <motion.div variants={fadeInUp} className="max-w-3xl">
            <Accordion type="single" collapsible className="w-full space-y-3">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`faq-${index}`}
                  className="bg-white rounded-xl border border-gray-100 px-6 data-[state=open]:shadow-sm transition-shadow duration-200 overflow-hidden"
                >
                  <AccordionTrigger className="text-left font-heading font-semibold text-base hover:no-underline hover:text-primary py-5">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="font-body text-muted-foreground leading-relaxed pb-5">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}

/**
 * Bottom CTA Section
 */
function BottomCTASection() {
  return (
    <section className="relative bg-primary py-20 md:py-24 lg:py-32 overflow-hidden">
      {/* Dot grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(circle_at_50%_50%,_white_1px,_transparent_1px)] bg-[length:24px_24px]"
        aria-hidden="true"
      />
      {/* Grain texture overlay */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.03]"
        aria-hidden="true"
      >
        <filter id="cta-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.65"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#cta-grain)" />
      </svg>
      {/* Gradient glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-diamond-gold/5 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <Container>
        <motion.div
          className="relative text-center max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: refinedEase }}
        >
          {/* Eyebrow */}
          <Eyebrow>Ready to Get Started?</Eyebrow>

          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-[2.75rem] text-white mt-4 mb-5 leading-tight">
            Schedule Your Service Today
          </h2>
          <p className="font-body text-lg text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed">
            Contact us today for a free estimate. No pressure, no surprises — just honest service from a family-owned business.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <CTAButton
              variant="primary"
              size="lg"
              href="/contact"
              showArrow
              className="shadow-[0_4px_24px_rgba(255,215,0,0.25)] hover:shadow-[0_4px_32px_rgba(255,215,0,0.35)]"
            >
              Schedule Service
            </CTAButton>
            <CTAButton
              variant="outlineLight"
              size="lg"
              phoneNumber={CONTACT_INFO.phone}
              showPhone
            >
              Call {CONTACT_INFO.phone}
            </CTAButton>
          </div>

          {/* Trust indicators with gold checkmarks */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {[
              "Free Estimates",
              "Licensed & Insured",
              "30+ Years Experience",
              "Family Owned & Operated",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-diamond-gold flex-shrink-0" />
                <span className="font-body text-sm text-white/60">{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

/* =============================================================================
   MAIN COMPONENT
   ============================================================================= */

/**
 * ServicePageTemplate Component
 *
 * A reusable template for all service pages with consistent layout
 * and styling. Includes hero, sidebar navigation, content area,
 * how it works, benefits, FAQ, and CTA sections.
 *
 * @example
 * <ServicePageTemplate
 *   title="AC Repair Services"
 *   subtitle="Fast, reliable AC repair in Cypress, TX"
 *   metaTitle="AC Repair Cypress TX | Diamond Aire"
 *   metaDescription="Professional AC repair services..."
 *   services={SERVICES}
 *   currentServiceSlug="ac-repair"
 *   howItWorks={steps}
 *   benefits={benefits}
 *   faqs={faqs}
 * >
 *   <div>Service-specific content here</div>
 * </ServicePageTemplate>
 */
export function ServicePageTemplate({
  title,
  subtitle,
  heroImage,
  services,
  currentServiceSlug,
  howItWorks,
  benefits,
  faqs,
  children,
  className,
}: ServicePageTemplateProps) {
  return (
    <div className={cn("min-h-screen", className)}>
      {/* Hero Section */}
      <ServiceHero title={title} subtitle={subtitle} heroImage={heroImage} />

      {/* Main Content with Sidebar */}
      <section className="bg-white py-20 md:py-24 lg:py-32">
        <Container>
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
            {/* Sidebar (Left on Desktop) */}
            <ServiceSidebar
              services={services}
              currentServiceSlug={currentServiceSlug}
            />

            {/* Main Content Area */}
            <main className="flex-1 min-w-0">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: refinedEase, delay: 0.2 }}
              >
                {children}
              </motion.div>
            </main>
          </div>
        </Container>
      </section>

      {/* How It Works Section */}
      <HowItWorksSection steps={howItWorks} />

      {/* Benefits Grid */}
      <BenefitsSection benefits={benefits} />

      {/* FAQ Section */}
      <FAQSection faqs={faqs} />

      {/* Bottom CTA */}
      <BottomCTASection />
    </div>
  );
}

ServicePageTemplate.displayName = "ServicePageTemplate";

export default ServicePageTemplate;
