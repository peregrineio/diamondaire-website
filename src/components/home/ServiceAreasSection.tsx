"use client";

import * as React from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { MapPin, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/Container";
import { CTAButton } from "@/components/CTAButton";
import { SERVICE_AREAS, type ServiceArea } from "@/lib/constants/serviceAreas";
import { cn } from "@/lib/utils";

/* =============================================================================
   ANIMATION VARIANTS
   ============================================================================= */

const sectionVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.15,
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

const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const cityVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

/* =============================================================================
   CITY CARD COMPONENT
   ============================================================================= */

function CityCard({ area, isFeatured = false }: { area: ServiceArea; isFeatured?: boolean }) {
  return (
    <motion.div variants={cityVariants}>
      <Link
        href={`/service-areas/${area.slug}`}
        className="
          block group
          focus:outline-none focus-visible:ring-2
          focus-visible:ring-ring focus-visible:ring-offset-2
          rounded-xl
        "
      >
        <div
          className={cn(
            "relative overflow-hidden rounded-xl",
            "transition-all duration-400 ease-out",
            isFeatured
              ? "bg-primary p-7 md:p-8 text-white hover:shadow-xl hover:shadow-primary/15"
              : "bg-white border border-gray-100 p-5 md:p-6 hover:shadow-lg hover:border-primary/10",
            "hover:-translate-y-0.5"
          )}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-lg",
                  "transition-colors duration-300",
                  isFeatured
                    ? "bg-white/15"
                    : "bg-primary/5 group-hover:bg-primary/10"
                )}
                aria-hidden="true"
              >
                <MapPin
                  className={cn(
                    "w-4.5 h-4.5",
                    isFeatured ? "text-diamond-gold" : "text-primary"
                  )}
                  strokeWidth={1.8}
                />
              </div>
              <div>
                <h3
                  className={cn(
                    "font-heading font-semibold",
                    isFeatured
                      ? "text-white text-lg"
                      : "text-foreground text-base group-hover:text-primary transition-colors duration-300"
                  )}
                >
                  {area.name}
                </h3>
                {isFeatured && (
                  <span className="
                    font-heading text-[10px] font-semibold
                    uppercase tracking-[0.15em]
                    text-diamond-gold/80
                  ">
                    Headquarters
                  </span>
                )}
              </div>
            </div>

            <ArrowUpRight
              className={cn(
                "w-4 h-4 flex-shrink-0",
                "transition-all duration-300",
                "group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
                isFeatured ? "text-white/50 group-hover:text-white" : "text-muted-foreground/30 group-hover:text-primary"
              )}
              aria-hidden="true"
            />
          </div>

          {/* Zip codes for featured */}
          {isFeatured && (
            <p className="mt-3 font-body text-xs text-white/50">
              Zip codes: {area.zipCodes.join(", ")}
            </p>
          )}
        </div>
      </Link>
    </motion.div>
  );
}

/* =============================================================================
   MAP COMPONENT
   ============================================================================= */

function MapEmbed() {
  const mapEmbedUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d110717.68289035845!2d-95.7477!3d29.9691!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8640d6e0f52a6a4f%3A0x5ef0b6d5e1fd1e9b!2sCypress%2C%20TX!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus`;

  return (
    <div className="relative w-full h-full min-h-[420px] rounded-2xl overflow-hidden bg-muted shadow-lg">
      <iframe
        src={mapEmbedUrl}
        width="100%"
        height="100%"
        style={{ border: 0, minHeight: "420px" }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Diamond Aire Mechanical Service Areas Map"
        className="absolute inset-0 w-full h-full"
      />

      {/* Bottom label */}
      <div className="
        absolute bottom-4 left-4 right-4
        bg-white/95 backdrop-blur-sm
        rounded-xl p-4 shadow-lg border border-gray-100
      ">
        <div className="flex items-center gap-3">
          <div className="
            w-10 h-10 rounded-lg bg-primary
            flex items-center justify-center flex-shrink-0
          ">
            <MapPin className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="font-heading font-semibold text-sm text-foreground">
              Northwest Houston Area
            </p>
            <p className="font-body text-xs text-muted-foreground">
              8+ cities within a 30-mile radius
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =============================================================================
   SERVICE AREAS SECTION COMPONENT
   ============================================================================= */

export interface ServiceAreasSectionProps {
  title?: string;
  subtitle?: string;
  className?: string;
}

export function ServiceAreasSection({
  title = "Proudly Local",
  subtitle = "Serving Northwest Houston and surrounding communities from our Cypress, TX headquarters.",
  className,
}: ServiceAreasSectionProps) {
  const primaryArea = SERVICE_AREAS.find((area) => area.isPrimary);
  const otherAreas = SERVICE_AREAS.filter((area) => !area.isPrimary);

  return (
    <section
      className={cn("py-20 md:py-24 lg:py-32 bg-white", className)}
      aria-labelledby="service-areas-heading"
    >
      <Container>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={sectionVariants}
        >
          {/* Section Header */}
          <motion.div variants={fadeInUp} className="max-w-xl mb-14 md:mb-16">
            <span className="
              inline-block font-heading text-xs font-semibold
              uppercase tracking-[0.2em] text-diamond-gold
              mb-4
            ">
              Service Areas
            </span>
            <h2
              id="service-areas-heading"
              className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl leading-tight text-foreground mb-4"
            >
              {title}
            </h2>
            <p className="font-body text-lg text-muted-foreground leading-relaxed">
              {subtitle}
            </p>
          </motion.div>

          {/* Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Left: Map */}
            <motion.div variants={fadeInLeft}>
              <MapEmbed />
            </motion.div>

            {/* Right: City Grid */}
            <motion.div variants={fadeInRight}>
              <motion.div
                variants={sectionVariants}
                className="flex flex-col gap-3"
              >
                {/* Featured City */}
                {primaryArea && (
                  <CityCard area={primaryArea} isFeatured />
                )}

                {/* Other Cities — 2-column grid */}
                <div className="grid grid-cols-2 gap-3 mt-1">
                  {otherAreas.map((area) => (
                    <CityCard key={area.slug} area={area} />
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Bottom CTA */}
          <motion.div variants={fadeInUp} className="text-center mt-12 md:mt-14">
            <CTAButton
              href="/service-areas"
              variant="outline"
              size="default"
              showArrow
            >
              View All Service Areas
            </CTAButton>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}

ServiceAreasSection.displayName = "ServiceAreasSection";

export default ServiceAreasSection;
