"use client";

import * as React from "react";
import { motion, type Variants } from "framer-motion";
import {
  DollarSign,
  CreditCard,
  Clock,
  CheckCircle2,
  Shield,
  Zap,
  ThermometerSun,
  Wrench,
  Wind,
  CalendarCheck,
  ExternalLink,
  Wallet,
  Check,
  HelpCircle,
} from "lucide-react";
import { Container } from "@/components/Container";
import { CTAButton } from "@/components/CTAButton";

/* =============================================================================
   CONSTANTS
   ============================================================================= */

const WELLS_FARGO_APPLY_URL =
  "https://retailservices.wellsfargo.com/ahapp/init-app?profileNum=2710&dealerId=717408572";

/* =============================================================================
   ANIMATION VARIANTS
   ============================================================================= */

const refinedEase = [0.22, 1, 0.36, 1] as const;

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: refinedEase },
  },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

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
   DATA
   ============================================================================= */

interface WhyFinanceBenefit {
  icon: React.ElementType;
  title: string;
  description: string;
}

const WHY_FINANCE_BENEFITS: WhyFinanceBenefit[] = [
  {
    icon: Wallet,
    title: "Affordable Monthly Payments",
    description:
      "Break up the cost of your HVAC investment into manageable monthly payments that fit your budget.",
  },
  {
    icon: Zap,
    title: "Fast & Easy Approval",
    description:
      "Quick online application with fast credit decisions. Get approved in minutes, not days.",
  },
  {
    icon: Shield,
    title: "No Hidden Fees",
    description:
      "Transparent financing with no surprises. What you see is what you pay - no hidden charges.",
  },
  {
    icon: Clock,
    title: "Get What You Need Now",
    description:
      "Don't wait for your HVAC to fail completely. Get the comfort you deserve today, pay over time.",
  },
];

interface WhatsCoveredItem {
  icon: React.ElementType;
  title: string;
  description: string;
}

const WHATS_COVERED: WhatsCoveredItem[] = [
  {
    icon: ThermometerSun,
    title: "New HVAC Installations",
    description: "Complete heating and cooling system installations",
  },
  {
    icon: Wrench,
    title: "System Replacements",
    description: "Upgrade your old, inefficient equipment",
  },
  {
    icon: CheckCircle2,
    title: "Major Repairs",
    description: "Significant repairs that require larger investments",
  },
  {
    icon: Wind,
    title: "Indoor Air Quality Solutions",
    description: "Air purifiers, humidifiers, and filtration systems",
  },
  {
    icon: CalendarCheck,
    title: "Maintenance Packages",
    description: "Prepaid maintenance plans for long-term savings",
  },
];

interface FinancingFeature {
  icon: React.ElementType;
  title: string;
  description: string;
  highlight: string;
}

const FINANCING_FEATURES: FinancingFeature[] = [
  {
    icon: CreditCard,
    title: "Quick Credit Approval",
    description:
      "Apply online in minutes with our secure Wells Fargo application. Get a decision fast so you can move forward with your project.",
    highlight: "Apply in Minutes",
  },
  {
    icon: DollarSign,
    title: "No Money Down",
    description:
      "Start your HVAC project without any upfront payment. Get the comfort you need now without draining your savings.",
    highlight: "$0 Down Payment",
  },
  {
    icon: Wallet,
    title: "Low Monthly Payments",
    description:
      "Flexible payment plans designed to fit your budget. Spread the cost over time with competitive rates.",
    highlight: "Budget-Friendly",
  },
];

/* =============================================================================
   COMPONENT PROPS
   ============================================================================= */

interface FinancingPageContentProps {
  contactInfo: {
    phone: string;
    phoneRaw: string;
  };
}

/* =============================================================================
   MAIN COMPONENT
   ============================================================================= */

export function FinancingPageContent({ contactInfo }: FinancingPageContentProps) {
  return (
    <main>
      {/* =====================================================================
          HERO SECTION
          ===================================================================== */}
      <section className="relative w-full py-20 md:py-24 lg:py-32 overflow-hidden bg-gradient-to-br from-primary via-primary to-diamond-dark-blue">
        {/* SVG Grain Texture */}
        <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.03]">
          <filter id="financing-grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#financing-grain)" />
        </svg>

        <Container className="relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-3xl"
          >
            {/* Eyebrow */}
            <motion.div variants={fadeInUp} className="mb-6">
              <Eyebrow>Financing Available</Eyebrow>
            </motion.div>

            {/* Badge */}
            <motion.div variants={fadeInUp} className="mb-8">
              <span className="inline-flex items-center gap-2.5 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/15 rounded-full">
                <DollarSign className="w-5 h-5 text-diamond-gold" />
                <span className="font-heading font-semibold text-white/90 text-sm">
                  Flexible Payment Options
                </span>
              </span>
            </motion.div>

            {/* Title */}
            <motion.div variants={fadeInUp}>
              <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-white leading-[1.1] mb-6">
                Upgrade Your Comfort Without Breaking the Bank
              </h1>
            </motion.div>

            {/* Subtitle */}
            <motion.div variants={fadeInUp}>
              <p className="text-lg md:text-xl text-white/70 mb-10 max-w-2xl">
                We understand that HVAC investments can be significant. That&apos;s why we&apos;ve
                partnered with Wells Fargo to offer flexible financing options that make it
                easy to get the comfort you deserve without straining your budget.
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4"
            >
              <CTAButton
                variant="primary"
                size="lg"
                href={WELLS_FARGO_APPLY_URL}
                external
                showArrow
                className="shadow-[0_0_24px_rgba(199,165,93,0.3)]"
              >
                Apply Online Now
              </CTAButton>
              <CTAButton
                variant="outlineLight"
                size="lg"
                phoneNumber={contactInfo.phoneRaw}
                showPhone
              >
                Call: {contactInfo.phone}
              </CTAButton>
            </motion.div>
          </motion.div>
        </Container>
      </section>

      {/* =====================================================================
          WHY FINANCE SECTION
          ===================================================================== */}
      <section id="why-finance" className="bg-white py-20 md:py-24 lg:py-32">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            {/* Section Header */}
            <motion.div variants={fadeInUp} className="mb-12">
              <Eyebrow>Smart Investment</Eyebrow>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-4 mb-4">
                Why Finance Your HVAC?
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl">
                Financing your HVAC system makes sense for your comfort and your wallet.
                Here&apos;s why thousands of homeowners choose to finance.
              </p>
            </motion.div>

            {/* Benefits Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {WHY_FINANCE_BENEFITS.map((benefit) => (
                <motion.div
                  key={benefit.title}
                  variants={fadeInUp}
                  className="group bg-[#FAFAFA] rounded-2xl border border-gray-100 p-6 lg:p-8 hover:bg-white hover:shadow-lg hover:shadow-black/[0.04] hover:border-primary/10 transition-all duration-300"
                >
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-xl bg-primary/5 flex items-center justify-center mb-5 group-hover:bg-diamond-gold/10 transition-colors">
                    <benefit.icon className="w-7 h-7 text-primary" />
                  </div>

                  {/* Content */}
                  <h4 className="font-heading font-semibold text-lg text-foreground mb-3">
                    {benefit.title}
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">
                    {benefit.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </Container>
      </section>

      {/* =====================================================================
          WHAT'S COVERED SECTION
          ===================================================================== */}
      <section className="bg-[#FAFAFA] py-20 md:py-24 lg:py-32">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            {/* Section Header */}
            <motion.div variants={fadeInUp} className="mb-12">
              <Eyebrow>Comprehensive Coverage</Eyebrow>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-4 mb-4">
                What Can Be Financed?
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl">
                Our financing covers a wide range of HVAC services and products to meet
                all your heating and cooling needs.
              </p>
            </motion.div>

            {/* Coverage Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {WHATS_COVERED.map((item) => (
                <motion.div
                  key={item.title}
                  variants={fadeInUp}
                  className="bg-white rounded-xl border border-gray-100 p-6 hover:shadow-md hover:border-primary/10 transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-heading font-semibold text-lg text-foreground mb-2">
                        {item.title}
                      </h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </Container>
      </section>

      {/* =====================================================================
          FINANCING FEATURES SECTION
          ===================================================================== */}
      <section className="bg-white py-20 md:py-24 lg:py-32">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            {/* Section Header */}
            <motion.div variants={fadeInUp} className="mb-12">
              <Eyebrow>Easy &amp; Flexible</Eyebrow>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-4 mb-4">
                Financing Features
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl">
                We&apos;ve made financing as simple and stress-free as possible with these
                convenient features.
              </p>
            </motion.div>

            {/* Features Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {FINANCING_FEATURES.map((feature) => (
                <motion.div
                  key={feature.title}
                  variants={fadeInUp}
                  className="group relative bg-[#FAFAFA] rounded-2xl border border-gray-100 p-8 hover:bg-white hover:shadow-lg hover:shadow-black/[0.04] transition-all duration-300 overflow-hidden"
                >
                  {/* Highlight Badge */}
                  <div className="absolute top-0 right-0 bg-diamond-gold text-diamond-dark-blue text-xs font-heading font-semibold px-4 py-1 rounded-bl-lg">
                    {feature.highlight}
                  </div>

                  {/* Icon */}
                  <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors">
                    <feature.icon className="w-8 h-8 text-primary" />
                  </div>

                  {/* Content */}
                  <h3 className="font-heading font-bold text-xl text-foreground mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </Container>
      </section>

      {/* =====================================================================
          APPLY NOW SECTION
          ===================================================================== */}
      <section className="relative bg-primary py-20 md:py-24 lg:py-32 overflow-hidden">
        {/* Dot Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        <Container className="relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center"
          >
            {/* Eyebrow */}
            <motion.div variants={fadeInUp} className="mb-6">
              <Eyebrow>Wells Fargo Financing</Eyebrow>
            </motion.div>

            {/* Headline */}
            <motion.div variants={fadeInUp}>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-white mb-4">
                Apply Now &mdash; It&apos;s Quick &amp; Easy
              </h2>
            </motion.div>

            {/* Description */}
            <motion.div variants={fadeInUp}>
              <p className="text-lg text-white/70 mb-10 max-w-2xl mx-auto">
                Our secure online application through Wells Fargo takes just minutes to
                complete. Get a fast credit decision and start your HVAC project right away.
              </p>
            </motion.div>

            {/* Application Card */}
            <motion.div
              variants={fadeInUp}
              className="bg-white/[0.06] backdrop-blur-sm border border-white/10 rounded-2xl p-8 lg:p-12 max-w-2xl mx-auto"
            >
              {/* Wells Fargo Branding */}
              <div className="mb-6">
                <p className="text-sm text-white/40 mb-1">Powered by</p>
                <span className="text-white font-heading font-bold text-xl">
                  Wells Fargo
                </span>
              </div>

              {/* Apply Button */}
              <CTAButton
                variant="primary"
                size="xl"
                href={WELLS_FARGO_APPLY_URL}
                external
                className="w-full sm:w-auto mb-6 shadow-[0_0_24px_rgba(199,165,93,0.3)]"
              >
                <span>Apply Online</span>
                <ExternalLink className="w-5 h-5 ml-2" />
              </CTAButton>

              {/* Divider */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex-1 h-px bg-white/10" />
                <span className="text-sm text-white/40">OR</span>
                <div className="flex-1 h-px bg-white/10" />
              </div>

              {/* Phone Option */}
              <p className="text-white/60 mb-4">
                Prefer to apply over the phone? Our team can help you through the process.
              </p>
              <CTAButton
                variant="outlineLight"
                size="lg"
                phoneNumber={contactInfo.phoneRaw}
                showPhone
              >
                Call: {contactInfo.phone}
              </CTAButton>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              variants={fadeInUp}
              className="mt-10 flex flex-wrap items-center justify-center gap-8"
            >
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-diamond-gold" />
                <span className="text-sm text-white/60">Secure Application</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-diamond-gold" />
                <span className="text-sm text-white/60">Fast Decision</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-diamond-gold" />
                <span className="text-sm text-white/60">No Obligation</span>
              </div>
            </motion.div>
          </motion.div>
        </Container>
      </section>

      {/* =====================================================================
          HOW IT WORKS SECTION
          ===================================================================== */}
      <section className="bg-[#FAFAFA] py-20 md:py-24 lg:py-32">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            {/* Section Header */}
            <motion.div variants={fadeInUp} className="mb-12">
              <Eyebrow>Simple Process</Eyebrow>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-4 mb-4">
                How Financing Works
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl">
                Getting started with financing is easy. Here&apos;s what to expect.
              </p>
            </motion.div>

            {/* Steps */}
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Step 1 */}
                <motion.div variants={fadeInUp} className="text-center">
                  <div className="mb-5">
                    <span className="text-diamond-gold/40 font-heading font-bold text-3xl">
                      01
                    </span>
                  </div>
                  <div className="bg-white rounded-2xl border border-gray-100 p-6">
                    <h4 className="font-heading font-semibold text-lg text-foreground mb-3">
                      Apply Online
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Complete the quick online application through Wells Fargo. It only takes
                      a few minutes.
                    </p>
                  </div>
                </motion.div>

                {/* Step 2 */}
                <motion.div variants={fadeInUp} className="text-center">
                  <div className="mb-5">
                    <span className="text-diamond-gold/40 font-heading font-bold text-3xl">
                      02
                    </span>
                  </div>
                  <div className="bg-white rounded-2xl border border-gray-100 p-6">
                    <h4 className="font-heading font-semibold text-lg text-foreground mb-3">
                      Get Approved
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Receive a fast credit decision. Once approved, you&apos;ll know your
                      credit limit and terms.
                    </p>
                  </div>
                </motion.div>

                {/* Step 3 */}
                <motion.div variants={fadeInUp} className="text-center">
                  <div className="mb-5">
                    <span className="text-diamond-gold font-heading font-bold text-3xl">
                      03
                    </span>
                  </div>
                  <div className="bg-white rounded-2xl border border-gray-100 p-6">
                    <h4 className="font-heading font-semibold text-lg text-foreground mb-3">
                      Get Comfortable
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Schedule your HVAC service and enjoy your new comfort with convenient
                      monthly payments.
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* =====================================================================
          CONTACT QUESTIONS SECTION
          ===================================================================== */}
      <section className="bg-white py-20 md:py-24 lg:py-32">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="bg-[#FAFAFA] rounded-2xl border border-gray-100 p-8 lg:p-12"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              {/* Left Content */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center">
                    <HelpCircle className="w-6 h-6 text-primary" />
                  </div>
                  <Eyebrow>Questions?</Eyebrow>
                </div>
                <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-4">
                  Questions About Financing?
                </h2>
                <p className="text-lg text-muted-foreground mb-6">
                  We&apos;re here to help! Our friendly team can answer all your questions
                  about financing options, help you understand terms, or walk you through
                  the application process.
                </p>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-diamond-gold flex-shrink-0" />
                    <span className="text-sm text-foreground">No pressure, just helpful information</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-diamond-gold flex-shrink-0" />
                    <span className="text-sm text-foreground">Get personalized payment estimates</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-diamond-gold flex-shrink-0" />
                    <span className="text-sm text-foreground">Learn about special promotions</span>
                  </li>
                </ul>
              </div>

              {/* Right - CTA Card */}
              <div className="bg-primary rounded-xl p-6 lg:p-8 text-center">
                <h3 className="font-heading font-bold text-xl text-white mb-4">
                  Ready to Get Started?
                </h3>
                <p className="text-white/70 mb-6">
                  Call us today or apply online. We&apos;re here to help you find the
                  perfect financing solution.
                </p>
                <div className="space-y-4">
                  <CTAButton
                    variant="primary"
                    size="lg"
                    phoneNumber={contactInfo.phoneRaw}
                    showPhone
                    className="w-full"
                  >
                    {contactInfo.phone}
                  </CTAButton>
                  <CTAButton
                    variant="outlineLight"
                    size="lg"
                    href={WELLS_FARGO_APPLY_URL}
                    external
                    className="w-full"
                  >
                    Apply Online
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </CTAButton>
                </div>
              </div>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* =====================================================================
          FINAL CTA SECTION
          ===================================================================== */}
      <section className="py-20 md:py-24 lg:py-32 bg-[#F7F7F5]">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="relative bg-primary rounded-2xl p-8 md:p-12 lg:p-16 text-center overflow-hidden"
          >
            {/* Dot Grid Pattern */}
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />

            <div className="relative z-10 max-w-2xl mx-auto">
              {/* Icon */}
              <div className="w-16 h-16 rounded-full bg-diamond-gold/15 flex items-center justify-center mx-auto mb-6">
                <DollarSign className="w-8 h-8 text-diamond-gold" />
              </div>

              {/* Eyebrow */}
              <Eyebrow>Don&apos;t Wait</Eyebrow>

              {/* Content */}
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-white mt-4 mb-4">
                Don&apos;t Let Budget Hold You Back
              </h2>
              <p className="text-lg text-white/70 mb-8">
                Your comfort shouldn&apos;t have to wait. With flexible financing options,
                you can get the HVAC system you need today and pay over time. Apply now
                and start enjoying better comfort in your home.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <CTAButton
                  variant="primary"
                  size="lg"
                  href={WELLS_FARGO_APPLY_URL}
                  external
                  showArrow
                  className="shadow-[0_0_24px_rgba(199,165,93,0.3)]"
                >
                  Apply for Financing
                </CTAButton>
                <CTAButton
                  variant="outlineLight"
                  size="lg"
                  phoneNumber={contactInfo.phoneRaw}
                  showPhone
                >
                  Call: {contactInfo.phone}
                </CTAButton>
              </div>
            </div>
          </motion.div>
        </Container>
      </section>
    </main>
  );
}
