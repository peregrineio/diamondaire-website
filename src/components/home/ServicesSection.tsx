"use client";

import * as React from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { Wrench, Snowflake, Settings, Wind, Flame, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/Container";
import { CTAButton } from "@/components/CTAButton";
import { SERVICES, type Service } from "@/lib/constants/services";
import { cn } from "@/lib/utils";

/* =============================================================================
   ICON MAPPING
   ============================================================================= */

const iconMap: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  Wrench,
  Snowflake,
  Settings,
  Wind,
  Flame,
};

/* =============================================================================
   ANIMATION VARIANTS
   ============================================================================= */

const sectionVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15,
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

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

/* =============================================================================
   SERVICE CARD COMPONENT
   ============================================================================= */

interface ServiceCardProps {
  service: Service;
  index: number;
}

function ServiceCard({ service, index }: ServiceCardProps) {
  const IconComponent = iconMap[service.icon] || Wrench;
  const cardNumber = String(index + 1).padStart(2, "0");

  return (
    <motion.div variants={cardVariants}>
      <Link
        href={`/${service.slug}`}
        className="
          block h-full group
          focus:outline-none focus-visible:ring-2
          focus-visible:ring-ring focus-visible:ring-offset-2
          rounded-2xl
        "
      >
        <div
          className="
            relative h-full rounded-2xl
            bg-white border border-gray-100
            p-8 md:p-9
            transition-all duration-500 ease-out
            hover:shadow-xl hover:shadow-primary/5
            hover:border-primary/10
            hover:-translate-y-1
            overflow-hidden
          "
        >
          {/* Top row: Number + Icon */}
          <div className="flex items-start justify-between mb-8">
            <span className="
              font-heading text-xs font-semibold
              text-muted-foreground/40
              tracking-wider
            ">
              {cardNumber}
            </span>
            <div
              className="
                flex h-12 w-12 items-center justify-center
                rounded-xl bg-primary/5
                transition-all duration-300
                group-hover:bg-primary group-hover:shadow-lg group-hover:shadow-primary/20
              "
              aria-hidden="true"
            >
              <IconComponent
                className="
                  h-6 w-6 text-primary
                  transition-colors duration-300
                  group-hover:text-white
                "
                strokeWidth={1.8}
              />
            </div>
          </div>

          {/* Title */}
          <h3 className="
            font-heading font-bold text-xl md:text-[1.35rem]
            text-foreground mb-3
            group-hover:text-primary
            transition-colors duration-300
          ">
            {service.name}
          </h3>

          {/* Description */}
          <p className="
            font-body text-sm text-muted-foreground
            leading-relaxed mb-6 line-clamp-3
          ">
            {service.shortDescription}
          </p>

          {/* Learn More with arrow */}
          <div className="
            flex items-center gap-1.5
            font-heading text-sm font-semibold
            text-primary/70
            group-hover:text-diamond-gold
            transition-all duration-300
          ">
            <span>Learn More</span>
            <ArrowUpRight
              className="
                w-4 h-4
                transition-transform duration-300
                group-hover:translate-x-0.5 group-hover:-translate-y-0.5
              "
              aria-hidden="true"
            />
          </div>

          {/* Bottom accent line */}
          <div
            className="
              absolute bottom-0 left-0 right-0 h-[2px]
              bg-gradient-to-r from-primary via-diamond-gold to-primary
              transform origin-left scale-x-0
              group-hover:scale-x-100
              transition-transform duration-500 ease-out
            "
            aria-hidden="true"
          />
        </div>
      </Link>
    </motion.div>
  );
}

/* =============================================================================
   SERVICES SECTION COMPONENT
   ============================================================================= */

export interface ServicesSectionProps {
  title?: string;
  subtitle?: string;
  serviceCount?: number;
  className?: string;
}

export function ServicesSection({
  title = "What We Do Best",
  subtitle = "Comprehensive heating and cooling solutions backed by 30+ years of hands-on expertise.",
  serviceCount = 4,
  className,
}: ServicesSectionProps) {
  const displayServices = SERVICES.slice(0, serviceCount);

  return (
    <section
      className={cn("py-20 md:py-24 lg:py-32 bg-white", className)}
      aria-labelledby="services-heading"
    >
      <Container>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={sectionVariants}
        >
          {/* Section Header — Left-aligned editorial style */}
          <motion.div
            variants={headerVariants}
            className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 md:mb-16"
          >
            <div className="max-w-xl">
              <span className="
                inline-block font-heading text-xs font-semibold
                uppercase tracking-[0.2em] text-diamond-gold
                mb-4
              ">
                Our Services
              </span>
              <h2
                id="services-heading"
                className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl leading-tight text-foreground"
              >
                {title}
              </h2>
            </div>
            <p className="font-body text-base text-muted-foreground leading-relaxed max-w-md md:text-right">
              {subtitle}
            </p>
          </motion.div>

          {/* Services Grid */}
          <motion.div
            variants={sectionVariants}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {displayServices.map((service, index) => (
              <ServiceCard key={service.slug} service={service} index={index} />
            ))}
          </motion.div>

          {/* View All CTA */}
          <motion.div
            variants={headerVariants}
            className="mt-12 md:mt-14 text-center"
          >
            <CTAButton
              href="/services"
              variant="outline"
              size="default"
              showArrow
            >
              View All Services
            </CTAButton>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}

ServicesSection.displayName = "ServicesSection";

export default ServicesSection;
