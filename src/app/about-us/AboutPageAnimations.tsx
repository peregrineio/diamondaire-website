"use client";

import { motion } from "framer-motion";
import {
  MapPin,
  Heart,
  Clock,
  Leaf,
  Phone,
  ClipboardList,
  Search,
  Lightbulb,
  Wrench,
  CheckCircle2,
} from "lucide-react";
import { Container } from "@/components/Container";
import { CTAButton } from "@/components/CTAButton";

/* =============================================================================
   TYPES
   ============================================================================= */

interface SiteConfig {
  name: string;
  description: string;
  url: string;
  ogImage: string;
  tagline: string;
  founded: number;
  yearsExperience: string;
  googleRating: number;
  googleReviewCount: number;
  links: {
    facebook: string;
    google: string;
  };
}

interface ContactInfo {
  phone: string;
  phoneRaw: string;
  email: string;
  address: {
    street: string;
    city: string;
    state: string;
    zip: string;
    full: string;
  };
  hours: {
    display: string;
    weekdays: string;
    saturday: string;
    sunday: string;
    emergency: string;
    structured: string;
  };
  financing: string;
}

interface BrandPartner {
  name: string;
  logo: string;
}

interface AboutPageAnimationsProps {
  siteConfig: SiteConfig;
  contactInfo: ContactInfo;
  brandPartners: BrandPartner[];
}

/* =============================================================================
   WHY CHOOSE US DATA
   ============================================================================= */

const WHY_CHOOSE_US = [
  {
    icon: MapPin,
    title: "Local Expertise",
    description:
      "Born and raised in Cypress, TX. We understand the unique HVAC challenges of Houston's climate and what it takes to keep your home comfortable year-round.",
  },
  {
    icon: Heart,
    title: "Customer-Centric Approach",
    description:
      "No high-pressure sales tactics. We diagnose honestly, explain clearly, and let you make informed decisions about your HVAC needs.",
  },
  {
    icon: Clock,
    title: "24/7 Emergency Availability",
    description:
      "HVAC emergencies don't wait for business hours. Our team is available around the clock to restore your comfort when you need it most.",
  },
  {
    icon: Leaf,
    title: "Eco-Friendly Solutions",
    description:
      "We offer energy-efficient systems and sustainable practices that reduce your carbon footprint while lowering your utility bills.",
  },
] as const;

/* =============================================================================
   OUR PROCESS DATA
   ============================================================================= */

const OUR_PROCESS = [
  {
    step: 1,
    icon: ClipboardList,
    title: "Consultation",
    description:
      "We listen to your concerns and understand your comfort goals before recommending any solutions.",
  },
  {
    step: 2,
    icon: Search,
    title: "Inspection & Assessment",
    description:
      "Our certified technicians perform a thorough evaluation of your existing system to identify issues and opportunities.",
  },
  {
    step: 3,
    icon: Lightbulb,
    title: "Custom Solution Design",
    description:
      "We create a tailored plan that fits your needs, preferences, and budget - no cookie-cutter solutions.",
  },
  {
    step: 4,
    icon: Wrench,
    title: "Installation/Repair",
    description:
      "Our skilled technicians execute the work with precision, keeping your home clean and minimizing disruption.",
  },
  {
    step: 5,
    icon: CheckCircle2,
    title: "Quality Check & Follow-Up",
    description:
      "We verify everything works perfectly and follow up to ensure your complete satisfaction.",
  },
] as const;

/* =============================================================================
   ANIMATION VARIANTS
   ============================================================================= */

const refinedEase = [0.22, 1, 0.36, 1] as const;

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: refinedEase },
  },
} as const;

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
} as const;

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: refinedEase },
  },
} as const;

/* =============================================================================
   UTILITY COMPONENTS
   ============================================================================= */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block font-heading text-xs font-semibold uppercase tracking-[0.2em] text-diamond-gold">
      {children}
    </span>
  );
}

/* =============================================================================
   ABOUT PAGE ANIMATIONS COMPONENT
   ============================================================================= */

export function AboutPageAnimations({
  siteConfig,
  contactInfo,
  brandPartners,
}: AboutPageAnimationsProps) {
  return (
    <div className="min-h-screen">
      {/* =================================================================
          SECTION 1: HERO
          ================================================================= */}
      <section
        className="relative w-full py-20 md:py-24 lg:py-32 overflow-hidden"
        aria-labelledby="about-hero-heading"
      >
        {/* Background */}
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-br from-primary via-primary to-diamond-dark-blue"
          aria-hidden="true"
        >
          {/* Gradient shine */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-diamond-light-blue/20 to-transparent" />
        </div>

        {/* SVG grain texture overlay */}
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.03]"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <filter id="about-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.8"
              numOctaves="4"
              stitchTiles="stitch"
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#about-grain)" />
        </svg>

        <Container>
          <motion.div
            className="flex flex-col items-start max-w-3xl"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            {/* Eyebrow */}
            <motion.div variants={fadeInUp} className="mb-4">
              <Eyebrow>About Us</Eyebrow>
            </motion.div>

            {/* Title */}
            <motion.div variants={fadeInUp}>
              <h1
                id="about-hero-heading"
                className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-white leading-[1.1] mb-6"
              >
                Your Local Cypress HVAC Experts
              </h1>
            </motion.div>

            {/* Subtitle */}
            <motion.div variants={fadeInUp}>
              <p className="font-body text-lg md:text-xl text-white/70 leading-relaxed max-w-2xl mb-10">
                Family-owned, community-focused since {siteConfig.founded}
              </p>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div variants={fadeInUp}>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-white/50">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-diamond-gold" />
                  {siteConfig.googleRating}-Star Rated
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-diamond-gold" />
                  {siteConfig.yearsExperience} Years Experience
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-diamond-gold" />
                  Licensed &amp; Insured
                </span>
              </div>
            </motion.div>
          </motion.div>
        </Container>
      </section>

      {/* =================================================================
          SECTION 2: OUR STORY
          ================================================================= */}
      <section className="bg-white py-20 md:py-24 lg:py-32">
        <Container>
          <motion.div
            className="max-w-4xl mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            {/* Section Header - Left-aligned editorial */}
            <motion.div variants={fadeInUp} className="mb-10">
              <Eyebrow>Our Heritage</Eyebrow>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground leading-tight mt-3">
                Our Story
              </h2>
            </motion.div>

            {/* Story Content */}
            <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
              {/* Story Image Placeholder */}
              <motion.div
                variants={scaleIn}
                className="relative rounded-2xl overflow-hidden aspect-square md:aspect-[4/5] bg-[#FAFAFA] border border-gray-100 flex items-center justify-center"
              >
                <div className="text-center p-8">
                  <div className="w-24 h-24 rounded-full bg-primary/10 mx-auto mb-4 flex items-center justify-center">
                    <Heart className="w-12 h-12 text-primary" />
                  </div>
                  <p className="font-body text-sm text-muted-foreground">
                    Family Photo Coming Soon
                  </p>
                </div>
              </motion.div>

              {/* Story Text */}
              <motion.div variants={fadeInUp} className="space-y-6">
                <p className="font-body text-lg text-foreground leading-relaxed">
                  <span className="font-semibold text-primary">
                    Established in {siteConfig.founded}
                  </span>{" "}
                  in the heart of Cypress, Texas, Diamond Aire Mechanical has
                  been a trusted name in HVAC services for over three decades.
                </p>

                <p className="font-body text-base text-muted-foreground leading-relaxed">
                  For {siteConfig.yearsExperience} years, we&apos;ve served the
                  greater Houston area with dedication and expertise. What
                  started as a small family operation has grown into a respected
                  HVAC company, but our values remain the same.
                </p>

                <p className="font-body text-base text-muted-foreground leading-relaxed">
                  Under new ownership, we&apos;re committed to continuing the
                  same great service our community has come to expect - honest
                  assessments, fair pricing, and quality workmanship you can
                  trust.
                </p>

                {/* Mission Statement */}
                <div className="bg-[#FAFAFA] rounded-xl p-6 border-l-4 border-diamond-gold">
                  <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                    Our Mission
                  </h3>
                  <p className="font-body text-base text-muted-foreground leading-relaxed italic">
                    &quot;Comfort without the pressure - delivering reliable
                    HVAC solutions with honesty, integrity, and a genuine care
                    for our neighbors.&quot;
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* =================================================================
          SECTION 3: WHY CHOOSE US
          ================================================================= */}
      <section className="bg-[#FAFAFA] py-20 md:py-24 lg:py-32">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            {/* Section Header - Left-aligned editorial */}
            <motion.div variants={fadeInUp} className="mb-12">
              <Eyebrow>Why Choose Us</Eyebrow>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground leading-tight mt-3 mb-4">
                Why Choose Us
              </h2>
              <p className="font-body text-lg text-muted-foreground leading-relaxed max-w-2xl">
                What sets Diamond Aire Mechanical apart from other HVAC companies
                in the Houston area.
              </p>
            </motion.div>

            {/* Cards Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {WHY_CHOOSE_US.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <motion.div key={index} variants={fadeInUp} className="group">
                    <div className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8 h-full transition-all duration-300 hover:shadow-lg hover:shadow-black/[0.04]">
                      {/* Icon */}
                      <div className="w-14 h-14 rounded-xl bg-primary/5 mb-5 flex items-center justify-center transition-colors duration-300 group-hover:bg-primary">
                        <IconComponent className="w-7 h-7 text-primary transition-colors duration-300 group-hover:text-white" />
                      </div>

                      {/* Title */}
                      <h3 className="font-heading font-semibold text-lg text-foreground mb-3">
                        {item.title}
                      </h3>

                      {/* Description */}
                      <p className="font-body text-sm text-muted-foreground leading-relaxed">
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

      {/* =================================================================
          SECTION 4: OUR PROCESS (Timeline)
          ================================================================= */}
      <section className="bg-white py-20 md:py-24 lg:py-32">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            {/* Section Header - Left-aligned editorial */}
            <motion.div variants={fadeInUp} className="mb-12">
              <Eyebrow>Our Process</Eyebrow>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground leading-tight mt-3 mb-4">
                Our Process
              </h2>
              <p className="font-body text-lg text-muted-foreground leading-relaxed max-w-2xl">
                A simple, transparent approach to solving your HVAC needs.
              </p>
            </motion.div>

            {/* Timeline */}
            <div className="relative max-w-4xl mx-auto">
              {/* Vertical Line (Desktop) */}
              <div
                className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-diamond-gold/20 via-primary/20 to-diamond-gold/20 rounded-full"
                aria-hidden="true"
              />

              {/* Process Steps */}
              <div className="space-y-8 md:space-y-12">
                {OUR_PROCESS.map((step, index) => {
                  const IconComponent = step.icon;
                  const isEven = index % 2 === 0;
                  const stepNumber = String(step.step).padStart(2, "0");

                  return (
                    <motion.div
                      key={step.step}
                      variants={fadeInUp}
                      className={`relative flex flex-col md:flex-row items-center md:py-4 ${
                        isEven ? "md:flex-row" : "md:flex-row-reverse"
                      }`}
                    >
                      {/* Content Card */}
                      <div
                        className={`w-full md:w-5/12 ${
                          isEven ? "md:pr-8 md:text-right" : "md:pl-8 md:text-left"
                        }`}
                      >
                        <div className="bg-[#FAFAFA] rounded-2xl border border-gray-100 p-6 transition-all duration-300 hover:shadow-lg hover:shadow-black/[0.04]">
                          <div
                            className={`flex items-center gap-3 mb-3 ${
                              isEven ? "md:justify-end" : "md:justify-start"
                            }`}
                          >
                            <span className="font-heading font-bold text-xl text-diamond-gold/40">
                              {stepNumber}
                            </span>
                          </div>
                          <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                            {step.title}
                          </h3>
                          <p className="font-body text-sm text-muted-foreground leading-relaxed">
                            {step.description}
                          </p>
                        </div>
                      </div>

                      {/* Center Icon (Desktop) */}
                      <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-14 h-14 rounded-full bg-white border-2 border-diamond-gold items-center justify-center z-10 shadow-lg">
                        <IconComponent className="w-6 h-6 text-primary" />
                      </div>

                      {/* Mobile Icon */}
                      <div className="md:hidden w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                        <IconComponent className="w-6 h-6 text-primary" />
                      </div>

                      {/* Spacer for opposite side */}
                      <div className="hidden md:block w-5/12" />
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* =================================================================
          SECTION 5: BRANDS WE TRUST
          ================================================================= */}
      <section className="bg-[#F7F7F5] py-20 md:py-24 lg:py-32">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            {/* Section Header - Left-aligned editorial */}
            <motion.div variants={fadeInUp} className="mb-12">
              <Eyebrow>Our Partners</Eyebrow>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground leading-tight mt-3 mb-4">
                Brands We Trust
              </h2>
              <p className="font-body text-lg text-muted-foreground leading-relaxed max-w-2xl">
                We partner with industry-leading manufacturers to deliver
                reliable, efficient HVAC solutions.
              </p>
            </motion.div>

            {/* Brand Logo Grid */}
            <motion.div
              variants={fadeInUp}
              className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4 md:gap-6"
            >
              {brandPartners.map((brand, index) => (
                <div
                  key={index}
                  className="flex items-center justify-center p-4 md:p-6 bg-white rounded-xl border border-gray-100 hover:border-primary/20 hover:shadow-md transition-all duration-300 min-h-[80px]"
                >
                  {/* Text placeholder for brand logos */}
                  <span className="font-heading font-semibold text-xs sm:text-sm text-center text-muted-foreground">
                    {brand.name}
                  </span>
                </div>
              ))}
            </motion.div>

            {/* Additional Note */}
            <motion.div variants={fadeInUp} className="mt-8">
              <p className="font-body text-sm text-muted-foreground">
                Authorized dealer and service provider for all major HVAC brands
              </p>
            </motion.div>
          </motion.div>
        </Container>
      </section>

      {/* =================================================================
          SECTION 6: CTA SECTION
          ================================================================= */}
      <section className="py-20 md:py-24 lg:py-32 bg-white">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={scaleIn}
          >
            <div className="bg-primary rounded-2xl p-8 md:p-12 lg:p-16 text-center relative overflow-hidden">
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

              {/* CTA Content */}
              <div className="relative z-10 max-w-2xl mx-auto">
                {/* Eyebrow */}
                <Eyebrow>Ready to Get Started?</Eyebrow>

                <h2 className="font-heading font-bold text-3xl md:text-4xl text-white leading-tight mb-4 mt-3">
                  Ready for Comfort?
                </h2>
                <p className="font-body text-lg text-white/70 leading-relaxed mb-4">
                  Contact Us Today
                </p>
                <p className="font-body text-base text-white/60 leading-relaxed mb-8">
                  Whether you need a repair, installation, or just have
                  questions about your HVAC system, our friendly team is here
                  to help. No pressure, just honest advice.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <CTAButton
                    variant="primary"
                    size="lg"
                    href="/contact"
                    showArrow
                    className="shadow-[0_4px_24px_rgba(255,215,0,0.25)] hover:shadow-[0_6px_32px_rgba(255,215,0,0.35)]"
                  >
                    Get Free Estimate
                  </CTAButton>
                  <CTAButton
                    variant="outlineLight"
                    size="lg"
                    phoneNumber={contactInfo.phone}
                    showPhone
                  >
                    Call {contactInfo.phone}
                  </CTAButton>
                </div>

                {/* Trust Indicator */}
                <div className="mt-8 flex items-center justify-center gap-2 text-white/40">
                  <Phone className="w-4 h-4" />
                  <span className="font-body text-sm">
                    Available 24/7 for emergency service
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </Container>
      </section>
    </div>
  );
}
