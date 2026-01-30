"use client";

import * as React from "react";
import { motion, type Variants } from "framer-motion";
import { CTAButton } from "@/components/CTAButton";
import { Container } from "@/components/Container";

/* =============================================================================
   ANIMATION VARIANTS
   ============================================================================= */

const textReveal: Variants = {
  hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.3,
    },
  },
};

const badgeSlideIn: Variants = {
  hidden: { opacity: 0, x: -12 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const lineExpand: Variants = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
      delay: 0.6,
    },
  },
};

/* =============================================================================
   HERO SECTION COMPONENT
   ============================================================================= */

export interface HeroSectionProps {
  headline?: string;
  subheadline?: string;
  primaryCtaText?: string;
  primaryCtaHref?: string;
  phoneNumber?: string;
  className?: string;
}

export function HeroSection({
  headline = "Your Comfort Is Our Craft",
  subheadline = "Family-owned HVAC experts in Cypress, TX. Fast service, fair prices, and absolutely no pressure sales — just honest solutions for your home.",
  primaryCtaText = "Schedule Service",
  primaryCtaHref = "/contact",
  phoneNumber = "(281) 255-4141",
  className,
}: HeroSectionProps) {
  return (
    <section
      className={`
        relative min-h-screen w-full
        flex items-center justify-center
        overflow-hidden bg-primary
        ${className || ""}
      `}
      aria-labelledby="hero-heading"
    >
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        poster="/images/hero-fallback.jpg"
        className="absolute inset-0 z-0 h-full w-full object-cover"
        aria-hidden="true"
      >
        <source src="/videos/hero-bg.mp4" type="video/mp4" />
      </video>

      {/* Layered overlay for depth */}
      <div
        className="absolute inset-0 z-[1] bg-gradient-to-b from-[rgba(15,30,50,0.65)] via-[rgba(30,58,95,0.72)] to-[rgba(15,30,50,0.88)]"
        aria-hidden="true"
      />

      {/* Subtle grain texture overlay */}
      <div
        className="absolute inset-0 z-[1] opacity-[0.04] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
        aria-hidden="true"
      />

      {/* Content Container */}
      <Container className="relative z-[2] py-20 md:py-24 lg:py-32">
        <motion.div
          className="flex flex-col items-center text-center max-w-4xl mx-auto"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {/* Eyebrow Badge */}
          <motion.div
            variants={fadeIn}
            className="mb-6 md:mb-8"
          >
            <span className="
              inline-flex items-center gap-2.5
              px-5 py-2 rounded-full
              bg-white/10 backdrop-blur-sm
              border border-white/15
              font-heading text-xs font-semibold
              uppercase tracking-[0.2em] text-white/80
            ">
              <span className="w-1.5 h-1.5 rounded-full bg-diamond-gold animate-pulse" />
              Serving Cypress, TX Since 1993
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            id="hero-heading"
            variants={textReveal}
            className="
              font-heading font-bold tracking-tight text-white
              text-[2.5rem] leading-[1.1] md:text-6xl lg:text-7xl
              mb-5 md:mb-6
            "
          >
            Your Comfort
            <br />
            <span className="relative inline-block">
              Is Our
              <span className="text-diamond-gold"> Craft</span>
              {/* Decorative underline */}
              <motion.span
                variants={lineExpand}
                className="
                  absolute -bottom-1 left-0 right-0 h-[3px]
                  bg-gradient-to-r from-diamond-gold/0 via-diamond-gold to-diamond-gold/0
                  origin-left
                "
                aria-hidden="true"
              />
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={textReveal}
            className="
              font-body text-base md:text-lg lg:text-xl
              text-white/75 leading-relaxed
              mb-8 md:mb-10 max-w-xl
            "
          >
            {subheadline}
          </motion.p>

          {/* Trust Indicators — Editorial Style */}
          <motion.div
            variants={fadeIn}
            className="
              flex flex-wrap items-center justify-center
              gap-x-6 gap-y-3 mb-10 md:mb-12
            "
          >
            {[
              { label: "5.0 Google Rating", accent: true },
              { label: "30+ Years Experience", accent: false },
              { label: "Licensed & Insured", accent: false },
            ].map((badge, i) => (
              <motion.div
                key={badge.label}
                variants={badgeSlideIn}
                custom={i}
                className="flex items-center gap-2"
              >
                {i > 0 && (
                  <span className="hidden sm:block w-px h-4 bg-white/20 mr-1" aria-hidden="true" />
                )}
                <span
                  className={`
                    w-2 h-2 rounded-full flex-shrink-0
                    ${badge.accent ? "bg-diamond-gold" : "bg-white/40"}
                  `}
                  aria-hidden="true"
                />
                <span className="font-heading text-sm font-medium text-white/80 tracking-wide">
                  {badge.label}
                </span>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={textReveal}
            className="
              flex flex-col sm:flex-row
              gap-4 sm:gap-5
              w-full sm:w-auto
            "
          >
            {/* Primary CTA */}
            <CTAButton
              variant="primary"
              size="lg"
              href={primaryCtaHref}
              showArrow
              className="
                w-full sm:w-auto
                shadow-[0_4px_24px_rgba(255,215,0,0.25)]
                hover:shadow-[0_8px_32px_rgba(255,215,0,0.35)]
                transition-all duration-300
              "
            >
              {primaryCtaText}
            </CTAButton>

            {/* Secondary CTA */}
            <CTAButton
              variant="outlineLight"
              size="lg"
              phoneNumber={phoneNumber}
              showPhone
              className="
                w-full sm:w-auto
                transition-all duration-300
                backdrop-blur-sm
              "
            >
              {phoneNumber}
            </CTAButton>
          </motion.div>
        </motion.div>
      </Container>

      {/* Bottom gradient for section transition */}
      <div
        className="
          absolute bottom-0 left-0 right-0 h-40 z-[2]
          bg-gradient-to-t from-background via-background/50 to-transparent
          pointer-events-none
        "
        aria-hidden="true"
      />
    </section>
  );
}

HeroSection.displayName = "HeroSection";

export default HeroSection;
