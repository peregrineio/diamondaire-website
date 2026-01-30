"use client";

import * as React from "react";
import { motion, type Variants } from "framer-motion";
import { Check, Crown } from "lucide-react";
import { Container } from "@/components/Container";
import { CTAButton } from "@/components/CTAButton";
import { cn } from "@/lib/utils";

/* =============================================================================
   ANIMATION VARIANTS
   ============================================================================= */

const sectionVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const benefitVariants: Variants = {
  hidden: { opacity: 0, x: -16 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

/* =============================================================================
   MEMBERSHIP BENEFITS DATA
   ============================================================================= */

const MEMBERSHIP_BENEFITS = [
  { text: "Priority Scheduling", detail: "Jump to the front of the line" },
  { text: "10% Off All Repairs", detail: "Savings on every service call" },
  { text: "No Diagnostic Fees", detail: "$89 value waived for members" },
  { text: "Seasonal Tune-Ups", detail: "Spring & fall check-ups included" },
] as const;

/* =============================================================================
   MEMBERSHIP CTA SECTION COMPONENT
   ============================================================================= */

export interface MembershipCTASectionProps {
  eyebrow?: string;
  headline?: string;
  subheadline?: string;
  ctaText?: string;
  ctaHref?: string;
  className?: string;
}

export function MembershipCTASection({
  eyebrow = "VIP Membership",
  headline = "Peace of Mind, All Year Round",
  subheadline = "Join our VIP program and never worry about unexpected HVAC costs again. Priority service, exclusive savings, and proactive care for your home comfort system.",
  ctaText = "Learn About Membership",
  ctaHref = "/membership",
  className,
}: MembershipCTASectionProps) {
  return (
    <section
      className={cn(
        "relative py-20 md:py-24 lg:py-32 bg-primary overflow-hidden",
        className
      )}
      aria-labelledby="membership-cta-heading"
    >
      {/* Subtle background pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: "32px 32px",
        }}
        aria-hidden="true"
      />

      {/* Decorative gradient orb */}
      <div
        className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-diamond-gold/8 blur-3xl"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={sectionVariants}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
        >
          {/* Left Column - Content (wider) */}
          <motion.div className="lg:col-span-7" variants={sectionVariants}>
            {/* Eyebrow with icon */}
            <motion.div
              variants={fadeInUp}
              className="flex items-center gap-2.5 mb-6"
            >
              <div className="
                flex h-8 w-8 items-center justify-center
                rounded-lg bg-diamond-gold/20
              ">
                <Crown className="h-4 w-4 text-diamond-gold" />
              </div>
              <span className="
                font-heading text-xs font-semibold
                uppercase tracking-[0.2em] text-diamond-gold
              ">
                {eyebrow}
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h2
              variants={fadeInUp}
              id="membership-cta-heading"
              className="
                font-heading font-bold
                text-3xl md:text-4xl lg:text-5xl
                leading-tight text-white mb-5
              "
            >
              {headline}
            </motion.h2>

            {/* Subheadline */}
            <motion.p
              variants={fadeInUp}
              className="
                font-body text-base md:text-lg
                text-white/70 leading-relaxed
                mb-8 max-w-xl
              "
            >
              {subheadline}
            </motion.p>

            {/* CTA */}
            <motion.div variants={fadeInUp}>
              <CTAButton
                href={ctaHref}
                variant="primary"
                size="lg"
                showArrow
                className="
                  shadow-[0_4px_24px_rgba(255,215,0,0.25)]
                  hover:shadow-[0_8px_32px_rgba(255,215,0,0.35)]
                "
              >
                {ctaText}
              </CTAButton>
            </motion.div>
          </motion.div>

          {/* Right Column - Benefits Card */}
          <motion.div className="lg:col-span-5" variants={fadeInUp}>
            <div className="
              relative rounded-2xl
              bg-white/[0.07] backdrop-blur-sm
              border border-white/10
              p-8 md:p-10
            ">
              <h3 className="
                font-heading font-bold text-lg text-white mb-8
              ">
                Member Benefits
              </h3>

              <motion.ul
                variants={sectionVariants}
                className="space-y-5"
                aria-label="Membership benefits"
              >
                {MEMBERSHIP_BENEFITS.map((benefit) => (
                  <motion.li
                    key={benefit.text}
                    variants={benefitVariants}
                    className="flex items-start gap-4"
                  >
                    <span className="
                      flex-shrink-0 mt-0.5
                      w-6 h-6 rounded-full
                      bg-diamond-gold/20
                      flex items-center justify-center
                    ">
                      <Check className="w-3.5 h-3.5 text-diamond-gold" strokeWidth={2.5} />
                    </span>
                    <div>
                      <span className="font-heading font-semibold text-white block">
                        {benefit.text}
                      </span>
                      <span className="font-body text-sm text-white/50">
                        {benefit.detail}
                      </span>
                    </div>
                  </motion.li>
                ))}
              </motion.ul>

              {/* Bottom accent */}
              <div className="mt-8 pt-6 border-t border-white/10">
                <p className="font-body text-sm text-white/40">
                  No contracts. Cancel anytime. Most members save $200+/year.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}

MembershipCTASection.displayName = "MembershipCTASection";

export default MembershipCTASection;
