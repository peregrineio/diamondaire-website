"use client";

import * as React from "react";
import { motion, type Variants } from "framer-motion";
import {
  Crown,
  Clock,
  Percent,
  Stethoscope,
  CalendarCheck,
  Check,
  ShieldCheck,
  Zap,
  Thermometer,
  Flame,
  AlertTriangle,
  BadgeCheck,
} from "lucide-react";
import { Container } from "@/components/Container";
import { CTAButton } from "@/components/CTAButton";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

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

interface MembershipBenefit {
  icon: React.ElementType;
  title: string;
  description: string;
}

const MEMBERSHIP_BENEFITS: MembershipBenefit[] = [
  {
    icon: Clock,
    title: "Priority Service",
    description:
      "Skip the line and get priority scheduling. When your HVAC needs attention, you're first in line - even during peak season.",
  },
  {
    icon: Percent,
    title: "10% Off All Repairs",
    description:
      "Save on every repair call. Members receive an automatic 10% discount on all parts and labor for any repair service.",
  },
  {
    icon: Stethoscope,
    title: "No Diagnostic Charges",
    description:
      "Free diagnostic service calls. When something goes wrong, we'll diagnose the problem at no extra cost to you.",
  },
  {
    icon: CalendarCheck,
    title: "Seasonal System Check-Ups",
    description:
      "Two comprehensive tune-ups per year - one for cooling season and one for heating - to keep your system running efficiently.",
  },
];

interface ChecklistItem {
  text: string;
}

interface SeasonalCheckup {
  title: string;
  season: string;
  icon: React.ElementType;
  iconBg: string;
  iconColor: string;
  items: ChecklistItem[];
}

const SEASONAL_CHECKUPS: SeasonalCheckup[] = [
  {
    title: "Spring A/C Tune-Up",
    season: "Spring",
    icon: Thermometer,
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    items: [
      { text: "Air leak check and seal inspection" },
      { text: "Compressor and condenser fan inspection" },
      { text: "Line voltage and electrical testing" },
      { text: "Condenser coil cleaning and wash" },
      { text: "Condensate drain line check and clearing" },
      { text: "Refrigerant level verification" },
      { text: "Thermostat calibration" },
      { text: "Filter inspection and replacement" },
    ],
  },
  {
    title: "Fall Heat Safety Check",
    season: "Fall",
    icon: Flame,
    iconBg: "bg-orange-100",
    iconColor: "text-orange-600",
    items: [
      { text: "Heat exchanger inspection for cracks" },
      { text: "Blower motor and wheel inspection" },
      { text: "Ventilation system evaluation" },
      { text: "Safety switch and control testing" },
      { text: "Amp draw and electrical testing" },
      { text: "Gas connection and valve inspection" },
      { text: "Carbon monoxide safety check" },
      { text: "Pilot light and ignition system test" },
    ],
  },
];

interface FAQ {
  question: string;
  answer: string;
}

const MEMBERSHIP_FAQS: FAQ[] = [
  {
    question: "How do I sign up for the VIP Membership?",
    answer:
      "Signing up is easy! Simply call us at (281) 255-4141 or fill out the contact form on our website. One of our friendly team members will walk you through the membership options and get you set up right away. You can also ask any of our technicians during a service visit to enroll you on the spot.",
  },
  {
    question: "Can I cancel my membership at any time?",
    answer:
      "Yes, you can cancel your membership at any time with no cancellation fees or penalties. We believe in earning your business every day, which is why we don't lock you into long-term contracts. Simply call us to cancel, and we'll process your request immediately.",
  },
  {
    question: "What's covered under the membership?",
    answer:
      "Your membership includes two comprehensive seasonal tune-ups (spring A/C and fall heating), priority scheduling for all service calls, 10% off all repairs, and no diagnostic charges. The tune-ups include thorough inspections, cleaning, safety checks, and minor adjustments. Major repairs and parts replacement are covered at a 10% member discount.",
  },
  {
    question: "How soon can I use my membership benefits?",
    answer:
      "Your membership benefits are active immediately upon enrollment! You can schedule your first tune-up right away and start enjoying priority service and discounts from day one.",
  },
  {
    question: "Can I add multiple systems to my membership?",
    answer:
      "Absolutely! If you have multiple HVAC systems in your home or property, we can add them to your membership plan. Contact us for multi-system pricing - we offer discounts for additional units to help you protect all your equipment.",
  },
  {
    question: "What if I need service between my scheduled tune-ups?",
    answer:
      "As a VIP member, you receive priority scheduling for any service calls throughout the year. Plus, diagnostic charges are waived, and you'll receive your 10% member discount on any repairs needed. We're here for you year-round!",
  },
];

const COMPARISON_ITEMS = [
  { feature: "Annual tune-ups", member: "Included", nonMember: "$150+ each" },
  { feature: "Priority scheduling", member: "Always first", nonMember: "Standard wait" },
  { feature: "Diagnostic charges", member: "Free", nonMember: "$89+" },
  { feature: "Repair discounts", member: "10% off", nonMember: "Full price" },
  { feature: "Emergency service", member: "Priority response", nonMember: "As available" },
  { feature: "Peace of mind", member: "Year-round", nonMember: "None" },
];

/* =============================================================================
   COMPONENT PROPS
   ============================================================================= */

interface MembershipPageContentProps {
  contactInfo: {
    phone: string;
    phoneRaw: string;
  };
}

/* =============================================================================
   MAIN COMPONENT
   ============================================================================= */

export function MembershipPageContent({ contactInfo }: MembershipPageContentProps) {
  return (
    <main>
      {/* =====================================================================
          HERO SECTION
          ===================================================================== */}
      <section className="relative w-full py-20 md:py-24 lg:py-32 overflow-hidden bg-gradient-to-br from-primary via-primary to-diamond-dark-blue">
        {/* SVG Grain Texture */}
        <div className="absolute inset-0 opacity-[0.03]">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <filter id="membership-grain">
              <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch" />
            </filter>
            <rect width="100%" height="100%" filter="url(#membership-grain)" />
          </svg>
        </div>

        <Container className="relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-3xl"
          >
            {/* Eyebrow */}
            <motion.div variants={fadeInUp} className="mb-6">
              <Eyebrow>VIP Membership</Eyebrow>
            </motion.div>

            {/* VIP Badge */}
            <motion.div variants={fadeInUp} className="mb-8">
              <span className="inline-flex items-center gap-2.5 px-5 py-2.5 bg-white/10 backdrop-blur-sm border border-white/15 rounded-full">
                <Crown className="w-5 h-5 text-diamond-gold" />
                <span className="font-heading font-semibold text-white text-sm">
                  Exclusive Member Benefits
                </span>
              </span>
            </motion.div>

            {/* Title */}
            <motion.div variants={fadeInUp}>
              <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-white leading-[1.1] mb-6">
                Diamond Aire VIP Membership
              </h1>
            </motion.div>

            {/* Subtitle */}
            <motion.div variants={fadeInUp}>
              <p className="font-body text-lg md:text-xl text-white/70 leading-relaxed max-w-2xl mb-10">
                Protect your HVAC investment and enjoy worry-free comfort all year long.
                Our VIP membership gives you exclusive benefits that save you money and
                keep your system running at peak performance.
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
                phoneNumber={contactInfo.phoneRaw}
                showPhone
                className="shadow-[0_0_24px_rgba(201,172,109,0.3)]"
              >
                Join Today: {contactInfo.phone}
              </CTAButton>
              <CTAButton
                variant="outlineLight"
                size="lg"
                href="#benefits"
                showArrow
              >
                View Benefits
              </CTAButton>
            </motion.div>
          </motion.div>
        </Container>
      </section>

      {/* =====================================================================
          MEMBERSHIP BENEFITS SECTION
          ===================================================================== */}
      <section id="benefits" className="bg-white py-20 md:py-24 lg:py-32">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            {/* Section Header */}
            <motion.div variants={fadeInUp} className="mb-12 max-w-2xl">
              <Eyebrow>Member Exclusive</Eyebrow>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground leading-tight mt-4 mb-4">
                VIP Membership Benefits
              </h2>
              <p className="font-body text-lg text-muted-foreground leading-relaxed">
                Every Diamond Aire VIP member enjoys these valuable benefits that keep
                your home comfortable and your wallet happy.
              </p>
            </motion.div>

            {/* Benefits Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {MEMBERSHIP_BENEFITS.map((benefit) => (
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
                  <p className="font-body text-muted-foreground leading-relaxed">
                    {benefit.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </Container>
      </section>

      {/* =====================================================================
          WHAT'S INCLUDED - SEASONAL CHECKUPS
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
            <motion.div variants={fadeInUp} className="mb-12 max-w-2xl">
              <Eyebrow>Comprehensive Coverage</Eyebrow>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground leading-tight mt-4 mb-4">
                What&apos;s Included in Your Tune-Ups
              </h2>
              <p className="font-body text-lg text-muted-foreground leading-relaxed">
                Your membership includes two thorough seasonal tune-ups that cover
                every critical component of your HVAC system.
              </p>
            </motion.div>

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {SEASONAL_CHECKUPS.map((checkup) => (
                <motion.div
                  key={checkup.title}
                  variants={fadeInUp}
                  className="bg-white rounded-2xl border border-gray-100 p-6 lg:p-8"
                >
                  {/* Header */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 rounded-xl bg-primary/5 flex items-center justify-center">
                      <checkup.icon className="w-7 h-7 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-xl lg:text-2xl text-foreground">
                        {checkup.title}
                      </h3>
                      <p className="font-body text-sm text-muted-foreground">
                        Scheduled {checkup.season}
                      </p>
                    </div>
                  </div>

                  {/* Checklist */}
                  <ul className="space-y-3">
                    {checkup.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start gap-3">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-diamond-gold/10 flex items-center justify-center mt-0.5">
                          <Check className="w-3.5 h-3.5 text-diamond-gold" />
                        </span>
                        <p className="font-body text-sm text-muted-foreground">{item.text}</p>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </Container>
      </section>

      {/* =====================================================================
          VALUE COMPARISON SECTION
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
            <motion.div variants={fadeInUp} className="mb-12 max-w-2xl">
              <Eyebrow>See The Difference</Eyebrow>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground leading-tight mt-4 mb-4">
                Members vs. Non-Members
              </h2>
              <p className="font-body text-lg text-muted-foreground leading-relaxed">
                See how much you can save and the exclusive perks you get as a
                Diamond Aire VIP member.
              </p>
            </motion.div>

            {/* Comparison Table */}
            <motion.div
              variants={fadeInUp}
              className="max-w-3xl rounded-2xl border border-gray-100 overflow-hidden shadow-sm"
            >
              {/* Table Header */}
              <div className="grid grid-cols-3 bg-primary text-white">
                <div className="p-4 lg:p-5 font-heading font-semibold">Feature</div>
                <div className="p-4 lg:p-5 font-heading font-semibold text-center bg-diamond-gold text-diamond-dark-blue">
                  <div className="flex items-center justify-center gap-2">
                    <Crown className="w-4 h-4" />
                    VIP Member
                  </div>
                </div>
                <div className="p-4 lg:p-5 font-heading font-semibold text-center">
                  Non-Member
                </div>
              </div>

              {/* Table Body */}
              {COMPARISON_ITEMS.map((item, index) => (
                <div
                  key={item.feature}
                  className={`grid grid-cols-3 ${
                    index % 2 === 0 ? "bg-white" : "bg-[#FAFAFA]"
                  } ${index !== COMPARISON_ITEMS.length - 1 ? "border-b border-gray-100" : ""}`}
                >
                  <div className="p-4 lg:p-5 font-body font-medium text-foreground">{item.feature}</div>
                  <div className="p-4 lg:p-5 text-center bg-diamond-gold/5 font-body font-semibold text-primary">
                    <div className="flex items-center justify-center gap-2">
                      <Check className="w-4 h-4 text-diamond-gold" />
                      {item.member}
                    </div>
                  </div>
                  <div className="p-4 lg:p-5 text-center font-body text-muted-foreground">
                    {item.nonMember}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </Container>
      </section>

      {/* =====================================================================
          PRICING / SIGN UP CTA SECTION
          ===================================================================== */}
      <section className="relative bg-primary py-20 md:py-24 lg:py-32 overflow-hidden">
        {/* Dot Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.04]">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="membership-dots" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1" fill="white" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#membership-dots)" />
          </svg>
        </div>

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
              <Eyebrow>Start Saving Today</Eyebrow>
            </motion.div>

            {/* Headline */}
            <motion.div variants={fadeInUp}>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-white leading-tight mb-4">
                Ready to Join?
              </h2>
            </motion.div>

            {/* Description */}
            <motion.div variants={fadeInUp}>
              <p className="font-body text-lg text-white/70 leading-relaxed mb-8 max-w-2xl mx-auto">
                Contact us today to learn about our membership pricing options. We offer
                flexible plans to fit your needs and budget. Your first tune-up is
                included immediately upon enrollment!
              </p>
            </motion.div>

            {/* Glassmorphic Pricing Card */}
            <motion.div
              variants={fadeInUp}
              className="bg-white/[0.06] backdrop-blur-sm border border-white/10 rounded-2xl p-6 lg:p-8 max-w-xl mx-auto mb-8"
            >
              <h3 className="font-heading font-bold text-xl md:text-2xl text-white mb-3">
                Contact Us for Membership Pricing
              </h3>
              <p className="font-body text-white/70 leading-relaxed">
                Our team will help you choose the right plan for your home and budget.
                Ask about multi-system discounts!
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <CTAButton
                variant="primary"
                size="lg"
                phoneNumber={contactInfo.phoneRaw}
                showPhone
                className="shadow-[0_0_24px_rgba(201,172,109,0.3)]"
              >
                Call: {contactInfo.phone}
              </CTAButton>
              <CTAButton
                variant="outlineLight"
                size="lg"
                href="/contact"
                showArrow
              >
                Request Information
              </CTAButton>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              variants={fadeInUp}
              className="mt-10 flex flex-wrap items-center justify-center gap-6"
            >
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-diamond-gold" />
                <span className="font-body text-sm text-white/60">No Contracts</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-diamond-gold" />
                <span className="font-body text-sm text-white/60">Cancel Anytime</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-diamond-gold" />
                <span className="font-body text-sm text-white/60">Instant Benefits</span>
              </div>
            </motion.div>
          </motion.div>
        </Container>
      </section>

      {/* =====================================================================
          WHY MAINTENANCE MATTERS SECTION
          ===================================================================== */}
      <section className="bg-[#FAFAFA] py-20 md:py-24 lg:py-32">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <motion.div variants={fadeInUp}>
                <Eyebrow>Protect Your Investment</Eyebrow>
                <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground leading-tight mt-4 mb-6">
                  Why Regular Maintenance Matters
                </h2>
                <p className="font-body text-lg text-muted-foreground leading-relaxed mb-6">
                  Your HVAC system is one of the largest investments in your home.
                  Regular maintenance isn&apos;t just about comfort - it&apos;s about
                  protecting that investment and avoiding costly emergencies.
                </p>

                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center flex-shrink-0">
                      <AlertTriangle className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-heading font-semibold text-foreground mb-1">
                        95% of breakdowns are preventable
                      </p>
                      <p className="font-body text-sm text-muted-foreground">
                        Most emergency repairs could have been avoided with regular
                        maintenance and early detection.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center flex-shrink-0">
                      <Zap className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-heading font-semibold text-foreground mb-1">
                        15-25% energy savings
                      </p>
                      <p className="font-body text-sm text-muted-foreground">
                        A well-maintained system operates more efficiently, reducing
                        your monthly energy bills significantly.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center flex-shrink-0">
                      <Clock className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-heading font-semibold text-foreground mb-1">
                        5-7 years added lifespan
                      </p>
                      <p className="font-body text-sm text-muted-foreground">
                        Proper maintenance can extend your system&apos;s life from
                        10-12 years to 15-20 years.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Right - Stats Card */}
              <motion.div variants={fadeInUp}>
                <div className="bg-primary rounded-2xl p-8 lg:p-10 text-white">
                  <h3 className="font-heading font-bold text-2xl text-white mb-8 text-center">
                    The Numbers Don&apos;t Lie
                  </h3>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="text-center p-4 bg-white/[0.06] rounded-xl">
                      <p className="font-heading text-4xl lg:text-5xl font-bold text-diamond-gold mb-2">
                        $500+
                      </p>
                      <p className="font-body text-sm text-white/80">
                        Average emergency repair cost
                      </p>
                    </div>

                    <div className="text-center p-4 bg-white/[0.06] rounded-xl">
                      <p className="font-heading text-4xl lg:text-5xl font-bold text-diamond-gold mb-2">
                        48hrs
                      </p>
                      <p className="font-body text-sm text-white/80">
                        Average wait during peak season
                      </p>
                    </div>

                    <div className="text-center p-4 bg-white/[0.06] rounded-xl">
                      <p className="font-heading text-4xl lg:text-5xl font-bold text-diamond-gold mb-2">
                        $8K+
                      </p>
                      <p className="font-body text-sm text-white/80">
                        Average system replacement cost
                      </p>
                    </div>

                    <div className="text-center p-4 bg-white/[0.06] rounded-xl">
                      <p className="font-heading text-4xl lg:text-5xl font-bold text-diamond-gold mb-2">
                        30%
                      </p>
                      <p className="font-body text-sm text-white/80">
                        Energy waste from neglected systems
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 text-center">
                    <p className="font-body text-sm text-white/70">
                      Membership pays for itself in prevented repairs and energy savings
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* =====================================================================
          FAQ SECTION
          ===================================================================== */}
      <section className="bg-[#F7F7F5] py-20 md:py-24 lg:py-32">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            {/* Section Header */}
            <motion.div variants={fadeInUp} className="mb-12 max-w-2xl">
              <Eyebrow>Questions Answered</Eyebrow>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground leading-tight mt-4 mb-4">
                Membership FAQs
              </h2>
              <p className="font-body text-lg text-muted-foreground leading-relaxed">
                Everything you need to know about our VIP Membership program.
              </p>
            </motion.div>

            {/* FAQ Accordion */}
            <motion.div variants={fadeInUp} className="max-w-3xl">
              <Accordion type="single" collapsible className="space-y-3">
                {MEMBERSHIP_FAQS.map((faq, index) => (
                  <AccordionItem
                    key={index}
                    value={`faq-${index}`}
                    className="bg-white rounded-xl border border-gray-100 px-6 data-[state=open]:shadow-sm transition-shadow"
                  >
                    <AccordionTrigger className="text-left font-heading font-semibold text-base lg:text-lg hover:no-underline hover:text-primary py-5">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="font-body text-muted-foreground pb-5">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </motion.div>

            {/* More Questions CTA */}
            <motion.div variants={fadeInUp} className="mt-10">
              <p className="font-body text-muted-foreground mb-4">
                Still have questions? We&apos;re here to help!
              </p>
              <CTAButton
                variant="secondary"
                size="default"
                phoneNumber={contactInfo.phoneRaw}
                showPhone
              >
                Call Us: {contactInfo.phone}
              </CTAButton>
            </motion.div>
          </motion.div>
        </Container>
      </section>

      {/* =====================================================================
          FINAL CTA SECTION
          ===================================================================== */}
      <section className="py-20 md:py-24 lg:py-32 bg-white">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="relative bg-primary rounded-2xl p-8 md:p-12 lg:p-16 overflow-hidden"
          >
            {/* Dot Grid Pattern Overlay */}
            <div className="absolute inset-0 opacity-[0.04]">
              <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="membership-final-dots" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="1" fill="white" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#membership-final-dots)" />
              </svg>
            </div>

            <div className="relative z-10 max-w-2xl mx-auto text-center">
              {/* Crown Icon */}
              <div className="w-16 h-16 rounded-full bg-diamond-gold/15 flex items-center justify-center mx-auto mb-6">
                <Crown className="w-8 h-8 text-diamond-gold" />
              </div>

              {/* Eyebrow */}
              <Eyebrow>Join Today</Eyebrow>

              {/* Content */}
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-white leading-tight mt-4 mb-4">
                Join the Diamond Aire VIP Family
              </h2>
              <p className="font-body text-lg text-white/70 leading-relaxed mb-8">
                Experience the peace of mind that comes with priority service,
                guaranteed maintenance, and exclusive savings. Your comfort is our
                priority - become a VIP member today.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <CTAButton
                  variant="primary"
                  size="lg"
                  phoneNumber={contactInfo.phoneRaw}
                  showPhone
                  className="shadow-[0_0_24px_rgba(201,172,109,0.3)]"
                >
                  Join Today: {contactInfo.phone}
                </CTAButton>
                <CTAButton variant="outlineLight" size="lg" href="/contact" showArrow>
                  Contact Us Online
                </CTAButton>
              </div>
            </div>
          </motion.div>
        </Container>
      </section>
    </main>
  );
}
