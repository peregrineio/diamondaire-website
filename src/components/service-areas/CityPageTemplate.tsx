"use client";

import * as React from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import {
  MapPin,
  Clock,
  DollarSign,
  Shield,
  ThumbsUp,
  Wrench,
  Snowflake,
  Settings,
  Wind,
  Flame,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { CTAButton } from "@/components/CTAButton";
import { Container } from "@/components/Container";
import { CONTACT_INFO, SITE_CONFIG } from "@/lib/constants/site";

/* =============================================================================
   TYPE DEFINITIONS
   ============================================================================= */

export interface CityPageTemplateProps {
  /** City name (e.g., "Cypress", "Katy") */
  cityName: string;
  /** List of neighborhoods in the city */
  neighborhoods: string[];
  /** List of zip codes served in the city */
  zipCodes: string[];
  /** SEO meta title */
  metaTitle: string;
  /** SEO meta description */
  metaDescription: string;
  /** Optional hero background image URL */
  heroImage?: string;
  /** Optional localized intro paragraph */
  introParagraph?: string;
  /** Optional additional className */
  className?: string;
}

export interface ServiceCard {
  name: string;
  slug: string;
  description: string;
  icon: React.ElementType;
}

/* =============================================================================
   CONSTANTS
   ============================================================================= */

const AVAILABLE_SERVICES: ServiceCard[] = [
  {
    name: "AC Repair",
    slug: "ac-repair",
    description: "Fast, reliable AC repair to restore your comfort quickly.",
    icon: Wrench,
  },
  {
    name: "AC Installation",
    slug: "ac-installation",
    description: "Professional installation of energy-efficient AC systems.",
    icon: Snowflake,
  },
  {
    name: "AC Tune-Up",
    slug: "ac-tune-up",
    description: "Preventive maintenance to keep your system running smoothly.",
    icon: Settings,
  },
  {
    name: "Mini Split Systems",
    slug: "mini-split",
    description: "Ductless solutions for targeted heating and cooling.",
    icon: Wind,
  },
  {
    name: "Heating Services",
    slug: "heating",
    description: "Complete heating repair, installation, and maintenance.",
    icon: Flame,
  },
];

const WHY_CHOOSE_US = [
  {
    title: "Same-Day Service Available",
    description:
      "When your AC breaks down, we respond fast. Most calls answered within 2 hours.",
    icon: Clock,
  },
  {
    title: "Fair, Upfront Pricing",
    description:
      "No surprise charges or hidden fees. You'll know the cost before we start work.",
    icon: DollarSign,
  },
  {
    title: "No Pressure Sales",
    description:
      "We fix what's broken and recommend only what you need. No upselling, ever.",
    icon: ThumbsUp,
  },
  {
    title: "Licensed & Insured",
    description:
      "Fully licensed, bonded, and insured for your peace of mind.",
    icon: Shield,
  },
];

/* =============================================================================
   ANIMATION VARIANTS  --  "Refined Warmth" cubic-bezier easing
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
      delayChildren: 0.1,
      ease: refinedEase,
    },
  },
};

const staggerItem: Variants = {
  hidden: { opacity: 0, y: 18 },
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
   REUSABLE ATOMS
   ============================================================================= */

/** Gold eyebrow label used across every section */
function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-diamond-gold">
      {children}
    </span>
  );
}

/** Inline trust indicators separated by gold dots */
function TrustIndicators({
  items,
  className,
}: {
  items: string[];
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-center gap-x-3 gap-y-2",
        className
      )}
    >
      {items.map((item, i) => (
        <React.Fragment key={item}>
          {i > 0 && (
            <span
              className="hidden sm:inline-block h-1 w-1 rounded-full bg-diamond-gold"
              aria-hidden="true"
            />
          )}
          <span className="text-sm font-medium text-white/90">{item}</span>
        </React.Fragment>
      ))}
    </div>
  );
}

/* =============================================================================
   SUB-COMPONENTS
   ============================================================================= */

/**
 * City Page Hero Section
 * -- gradient bg, grain texture overlay, glassmorphic location badge,
 *    inline trust indicators, gold primary CTA with glow shadow
 */
function CityHero({
  cityName,
  heroImage,
}: {
  cityName: string;
  heroImage?: string;
}) {
  return (
    <section
      className="relative w-full py-20 md:py-24 lg:py-32 overflow-hidden"
      aria-labelledby="city-hero-heading"
    >
      {/* Background gradient */}
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-br from-primary via-primary to-diamond-dark-blue"
        aria-hidden="true"
      >
        {/* Optional hero image */}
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
          </filter>
          <rect width="100%" height="100%" filter="url(#grain)" />
        </svg>

        {/* Gradient shine */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-diamond-light-blue/20 to-transparent" />
      </div>

      <Container>
        <motion.div
          className="flex flex-col items-center text-center max-w-4xl mx-auto"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {/* Glassmorphic location badge */}
          <motion.div variants={fadeInUp} className="mb-6">
            <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 backdrop-blur-sm border border-white/15 rounded-full text-white text-sm font-medium">
              <MapPin className="h-4 w-4 text-diamond-gold" />
              Serving {cityName}, TX
            </span>
          </motion.div>

          {/* h1 */}
          <motion.h1
            id="city-hero-heading"
            variants={fadeInUp}
            className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-white mb-4 md:mb-6"
          >
            HVAC Services in {cityName}, TX
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={fadeInUp}
            className="font-body text-lg md:text-xl lg:text-2xl text-white/90 leading-relaxed mb-8 md:mb-10 max-w-2xl"
          >
            Your Local Heating & Cooling Experts
          </motion.p>

          {/* Inline trust indicators */}
          <motion.div variants={fadeInUp} className="mb-10">
            <TrustIndicators
              items={[
                "5-Star Rating",
                `${SITE_CONFIG.yearsExperience} Years Experience`,
                "Licensed & Insured",
              ]}
            />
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
              className="w-full sm:w-auto shadow-[0_4px_24px_rgba(255,215,0,0.35)] hover:shadow-[0_6px_32px_rgba(255,215,0,0.45)]"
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
 * About Service in City Section
 * -- white bg, gold eyebrow, left-aligned header, refined cards for
 *    neighborhoods & zip codes, fast response box with gold clock
 */
function AboutCitySection({
  cityName,
  neighborhoods,
  zipCodes,
  introParagraph,
}: {
  cityName: string;
  neighborhoods: string[];
  zipCodes: string[];
  introParagraph?: string;
}) {
  const defaultIntro = `Diamond Aire Mechanical is proud to serve ${cityName}, TX and the surrounding communities. As a family-owned HVAC company with over ${SITE_CONFIG.yearsExperience} years of experience, we understand the unique climate challenges that ${cityName} residents face. From scorching summer heat to occasional winter cold snaps, our team is ready to keep your home comfortable year-round.`;

  return (
    <section className="bg-white py-20 md:py-24 lg:py-32">
      <Container>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-5xl"
        >
          {/* Eyebrow + header (left-aligned, editorial) */}
          <motion.div variants={fadeInUp} className="mb-10">
            <Eyebrow>About Our Services</Eyebrow>
            <h2 className="mt-3 font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-gray-900">
              About Our {cityName} HVAC Services
            </h2>
          </motion.div>

          {/* Intro paragraph */}
          <motion.p
            variants={fadeInUp}
            className="font-body text-lg leading-relaxed text-gray-600 max-w-3xl mb-14"
          >
            {introParagraph || defaultIntro}
          </motion.p>

          {/* Neighborhoods + Zip Codes */}
          <motion.div
            variants={fadeInUp}
            className="grid md:grid-cols-2 gap-8"
          >
            {/* Neighborhoods card */}
            <div className="bg-[#FAFAFA] rounded-2xl border border-gray-100 p-6 md:p-8">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-lg bg-primary/5 flex items-center justify-center">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-lg text-gray-900">
                  Neighborhoods We Serve
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {neighborhoods.map((neighborhood) => (
                  <span
                    key={neighborhood}
                    className="inline-flex items-center px-3 py-1.5 bg-white rounded-lg border border-gray-100 text-sm font-medium text-gray-700"
                  >
                    {neighborhood}
                  </span>
                ))}
              </div>
            </div>

            {/* Zip Codes card */}
            <div className="bg-[#FAFAFA] rounded-2xl border border-gray-100 p-6 md:p-8">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-lg bg-primary/5 flex items-center justify-center">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-lg text-gray-900">
                  Zip Codes Served
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {zipCodes.map((zip) => (
                  <span
                    key={zip}
                    className="inline-flex items-center px-3 py-1.5 bg-white rounded-lg border border-gray-100 text-sm font-medium text-gray-700"
                  >
                    {zip}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Fast Response box */}
          <motion.div
            variants={fadeInUp}
            className="mt-8 bg-primary rounded-2xl p-6 md:p-8 flex items-center gap-5"
          >
            <div className="w-12 h-12 rounded-xl bg-diamond-gold/20 flex items-center justify-center flex-shrink-0">
              <Clock className="h-6 w-6 text-diamond-gold" />
            </div>
            <div>
              <h3 className="font-heading font-semibold text-lg text-white mb-1">
                Fast Response Times to {cityName} Residents
              </h3>
              <p className="font-body text-white/80 leading-relaxed">
                We&apos;re local, so we can get to you quickly. Most service
                calls are answered within 2 hours.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}

/**
 * Services Available Section
 * -- #FAFAFA bg, gold eyebrow, split header (title left / subtitle right),
 *    numbered service cards with ArrowUpRight and gold hover accent line
 */
function ServicesSection({ cityName }: { cityName: string }) {
  return (
    <section className="bg-[#FAFAFA] py-20 md:py-24 lg:py-32">
      <Container>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Split header: title left, subtitle right (editorial style) */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-14"
          >
            <div>
              <Eyebrow>Services Available</Eyebrow>
              <h2 className="mt-3 font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-gray-900">
                Services in {cityName}
              </h2>
            </div>
            <p className="font-body text-gray-500 md:max-w-sm md:text-right leading-relaxed">
              Complete HVAC solutions for your home or business. From emergency
              repairs to new installations.
            </p>
          </motion.div>

          {/* Service cards grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {AVAILABLE_SERVICES.map((service, index) => {
              const IconComponent = service.icon;
              const number = String(index + 1).padStart(2, "0");

              return (
                <motion.div key={service.slug} variants={staggerItem}>
                  <Link
                    href={`/${service.slug}`}
                    className="group relative block h-full"
                  >
                    <div className="relative bg-white rounded-2xl border border-gray-100 p-6 h-full overflow-hidden transition-shadow duration-300 hover:shadow-lg">
                      {/* Top row: number + arrow */}
                      <div className="flex items-center justify-between mb-5">
                        <span className="font-heading text-xs font-semibold tracking-widest text-gray-300">
                          {number}
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-gray-300 transition-all duration-300 group-hover:text-diamond-gold group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </div>

                      {/* Icon */}
                      <div className="w-11 h-11 rounded-xl bg-primary/5 flex items-center justify-center mb-5 transition-colors duration-300 group-hover:bg-diamond-gold/10">
                        <IconComponent className="h-5 w-5 text-primary transition-colors duration-300 group-hover:text-diamond-gold" />
                      </div>

                      {/* Content */}
                      <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2 transition-colors duration-300 group-hover:text-primary">
                        {service.name}
                      </h3>
                      <p className="font-body text-sm text-gray-500 leading-relaxed">
                        {service.description}
                      </p>

                      {/* Bottom accent line on hover */}
                      <div
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-diamond-gold origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                        style={{
                          transitionTimingFunction:
                            "cubic-bezier(0.22, 1, 0.36, 1)",
                        }}
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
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
 * Why Choose Us Section
 * -- white bg, gold eyebrow, left-aligned header,
 *    2x2 grid cards with icon in bg-primary/5 rounded-lg, subtle hover
 */
function WhyChooseUsSection({ cityName }: { cityName: string }) {
  return (
    <section className="bg-white py-20 md:py-24 lg:py-32">
      <Container>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Left-aligned header */}
          <motion.div variants={fadeInUp} className="mb-14 max-w-2xl">
            <Eyebrow>The Diamond Aire Difference</Eyebrow>
            <h2 className="mt-3 font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-gray-900 mb-4">
              Why {cityName} Residents Choose Us
            </h2>
            <p className="font-body text-lg text-gray-500 leading-relaxed">
              Experience the Diamond Aire difference with every service call.
            </p>
          </motion.div>

          {/* 2x2 grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl">
            {WHY_CHOOSE_US.map((item, index) => {
              const IconComponent = item.icon;

              return (
                <motion.div
                  key={index}
                  variants={staggerItem}
                  className="group"
                >
                  <div className="rounded-2xl border border-gray-100 bg-white p-6 md:p-8 h-full transition-all duration-300 hover:shadow-md hover:border-gray-200">
                    {/* Icon */}
                    <div className="w-11 h-11 rounded-lg bg-primary/5 flex items-center justify-center mb-5 transition-colors duration-300 group-hover:bg-diamond-gold/10">
                      <IconComponent className="h-5 w-5 text-primary transition-colors duration-300 group-hover:text-diamond-gold" />
                    </div>

                    {/* Content */}
                    <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="font-body text-sm text-gray-500 leading-relaxed">
                      {item.description}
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
 * Contact CTA Section
 * -- navy bg with dot grid, gold eyebrow, glassmorphic location badge,
 *    gold + white outline CTAs, gold checkmark trust indicators at bottom
 */
function ContactCTASection({ cityName }: { cityName: string }) {
  return (
    <section className="relative bg-primary py-20 md:py-24 lg:py-32 overflow-hidden">
      {/* Dot grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
        aria-hidden="true"
      />

      <Container>
        <motion.div
          className="relative flex flex-col items-center text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: refinedEase }}
        >
          {/* Gold eyebrow */}
          <Eyebrow>Get In Touch</Eyebrow>

          {/* Glassmorphic location badge */}
          <div className="mt-5 mb-6">
            <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 backdrop-blur-sm border border-white/15 rounded-full text-white text-sm font-medium">
              <MapPin className="h-4 w-4 text-diamond-gold" />
              Serving {cityName} and Surrounding Areas
            </span>
          </div>

          {/* Heading */}
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-white mb-4">
            Ready to Get Started?
          </h2>

          {/* Body */}
          <p className="font-body text-lg text-white/80 max-w-2xl leading-relaxed mb-10">
            Contact us today for a free estimate. No pressure, no surprises
            &mdash; just honest service from a family-owned business.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <CTAButton
              variant="primary"
              size="lg"
              href="/contact"
              showArrow
              className="shadow-[0_4px_24px_rgba(255,215,0,0.35)] hover:shadow-[0_6px_32px_rgba(255,215,0,0.45)]"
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
          <div className="mt-12 pt-8 border-t border-white/10 w-full max-w-2xl">
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
              {["Free Estimates", "24/7 Emergency Service", "Financing Available"].map(
                (label) => (
                  <div
                    key={label}
                    className="flex items-center gap-2 text-white/80"
                  >
                    <CheckCircle2 className="h-4 w-4 text-diamond-gold flex-shrink-0" />
                    <span className="text-sm font-medium">{label}</span>
                  </div>
                )
              )}
            </div>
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
 * CityPageTemplate Component
 *
 * A reusable template for all city/service area pages with consistent layout
 * and styling following the "Refined Warmth" design language. Includes hero,
 * about section, services grid, why choose us, and contact CTA sections.
 *
 * @example
 * <CityPageTemplate
 *   cityName="Cypress"
 *   neighborhoods={["Bridgeland", "Towne Lake", "Fairfield"]}
 *   zipCodes={["77429", "77433"]}
 *   metaTitle="HVAC Services Cypress TX | Diamond Aire"
 *   metaDescription="Professional HVAC services in Cypress, TX..."
 * />
 */
export function CityPageTemplate({
  cityName,
  neighborhoods,
  zipCodes,
  heroImage,
  introParagraph,
  className,
}: CityPageTemplateProps) {
  return (
    <div className={cn("min-h-screen", className)}>
      {/* Hero Section */}
      <CityHero cityName={cityName} heroImage={heroImage} />

      {/* About Service in City Section  --  bg: white */}
      <AboutCitySection
        cityName={cityName}
        neighborhoods={neighborhoods}
        zipCodes={zipCodes}
        introParagraph={introParagraph}
      />

      {/* Services Available Section  --  bg: #FAFAFA */}
      <ServicesSection cityName={cityName} />

      {/* Why Choose Us Section  --  bg: white */}
      <WhyChooseUsSection cityName={cityName} />

      {/* Contact CTA Section  --  bg: navy / primary */}
      <ContactCTASection cityName={cityName} />
    </div>
  );
}

CityPageTemplate.displayName = "CityPageTemplate";

export default CityPageTemplate;
