"use client";

import * as React from "react";
import { motion, type Variants } from "framer-motion";
import { Zap, DollarSign, ShieldCheck, type LucideIcon } from "lucide-react";
import { Container } from "@/components/Container";
import { cn } from "@/lib/utils";

/* =============================================================================
   VALUE PROPOSITIONS DATA
   ============================================================================= */

interface ValueProp {
  icon: LucideIcon;
  title: string;
  description: string;
  featured?: boolean;
}

const VALUE_PROPS: ValueProp[] = [
  {
    icon: Zap,
    title: "Fast & Friendly",
    description:
      "Same-day and next-day service, because your comfort can't wait. We show up on time and treat your home like our own.",
  },
  {
    icon: DollarSign,
    title: "Fair, Honest Pricing",
    description:
      "No surprise charges. No hidden fees. We quote upfront and do what's right — not what's most expensive.",
  },
  {
    icon: ShieldCheck,
    title: "Zero Pressure. Ever.",
    description:
      "Tired of fear-based upsells and scare tactics? We diagnose honestly, recommend only what you need, and let you decide on your terms.",
    featured: true,
  },
];

/* =============================================================================
   ANIMATION VARIANTS
   ============================================================================= */

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const headerVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

/* =============================================================================
   VALUE PROP CARD COMPONENT
   ============================================================================= */

interface ValuePropCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  featured?: boolean;
  className?: string;
}

function ValuePropCard({
  icon: Icon,
  title,
  description,
  featured = false,
  className,
}: ValuePropCardProps) {
  return (
    <div
      className={cn(
        "group relative flex flex-col h-full rounded-2xl p-8 md:p-10",
        "transition-all duration-500 ease-out",
        featured
          ? "bg-primary text-white shadow-xl shadow-primary/15"
          : "bg-white border border-gray-100 hover:border-gray-200 hover:shadow-lg",
        "hover:-translate-y-1",
        className
      )}
    >
      {/* Icon */}
      <div
        className={cn(
          "mb-6 flex h-14 w-14 items-center justify-center rounded-xl",
          "transition-transform duration-300 group-hover:scale-105",
          featured
            ? "bg-white/15 backdrop-blur-sm"
            : "bg-diamond-gold/10"
        )}
        aria-hidden="true"
      >
        <Icon
          className={cn(
            "h-7 w-7",
            featured ? "text-diamond-gold" : "text-diamond-gold"
          )}
          strokeWidth={1.8}
        />
      </div>

      {/* Title */}
      <h3
        className={cn(
          "font-heading font-bold text-xl md:text-2xl mb-3",
          featured ? "text-white" : "text-foreground"
        )}
      >
        {title}
      </h3>

      {/* Description */}
      <p
        className={cn(
          "font-body text-base leading-relaxed",
          featured ? "text-white/80" : "text-muted-foreground"
        )}
      >
        {description}
      </p>

      {/* Featured badge */}
      {featured && (
        <div className="
          mt-6 pt-6 border-t border-white/15
          flex items-center gap-2
        ">
          <span className="w-2 h-2 rounded-full bg-diamond-gold" aria-hidden="true" />
          <span className="font-heading text-xs font-semibold uppercase tracking-[0.15em] text-diamond-gold">
            Our Promise to You
          </span>
        </div>
      )}

      {/* Subtle corner accent for non-featured */}
      {!featured && (
        <div
          className="
            absolute top-0 right-0 w-20 h-20
            bg-gradient-to-bl from-diamond-gold/5 to-transparent
            rounded-tr-2xl pointer-events-none
            transition-opacity duration-300
            opacity-0 group-hover:opacity-100
          "
          aria-hidden="true"
        />
      )}
    </div>
  );
}

/* =============================================================================
   VALUE PROPS SECTION COMPONENT
   ============================================================================= */

export interface ValuePropsSectionProps {
  title?: string;
  subtitle?: string;
  className?: string;
}

export function ValuePropsSection({
  title = "Why Cypress Homeowners Trust Us",
  subtitle = "Three decades of putting our customers first — not our bottom line.",
  className,
}: ValuePropsSectionProps) {
  return (
    <section
      className={cn(
        "relative py-20 md:py-24 lg:py-32 bg-[#FAFAFA]",
        className
      )}
      aria-labelledby="value-props-heading"
    >
      <Container>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={containerVariants}
        >
          {/* Section Header */}
          <motion.div
            className="mb-14 md:mb-16 max-w-2xl"
            variants={headerVariants}
          >
            <span className="
              inline-block font-heading text-xs font-semibold
              uppercase tracking-[0.2em] text-diamond-gold
              mb-4
            ">
              Why Choose Us
            </span>
            <h2
              id="value-props-heading"
              className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl leading-tight text-foreground mb-4"
            >
              {title}
            </h2>
            <p className="font-body text-lg text-muted-foreground leading-relaxed">
              {subtitle}
            </p>
          </motion.div>

          {/* Value Props Grid — Featured card is larger */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {VALUE_PROPS.map((prop) => (
              <motion.div
                key={prop.title}
                variants={cardVariants}
                className={cn(
                  prop.featured && "md:col-span-2 lg:col-span-1"
                )}
              >
                <ValuePropCard
                  icon={prop.icon}
                  title={prop.title}
                  description={prop.description}
                  featured={prop.featured}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

ValuePropsSection.displayName = "ValuePropsSection";

export default ValuePropsSection;
