"use client";

import * as React from "react";
import { motion, type Variants } from "framer-motion";
import { Phone, Mail, Clock, AlertCircle, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/Container";
import { ContactForm } from "@/components/forms/ContactForm";
import { TrackedPhoneLink } from "@/components/TrackedPhoneLink";
import { CONTACT_INFO } from "@/lib/constants";
import { cn } from "@/lib/utils";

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

/* =============================================================================
   CONTACT INFO ITEM COMPONENT
   ============================================================================= */

interface ContactInfoItemProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
  isEmergency?: boolean;
  trackingLocation?: string;
}

function ContactInfoItem({
  icon,
  label,
  value,
  href,
  isEmergency,
  trackingLocation,
}: ContactInfoItemProps) {
  const content = (
    <div
      className={cn(
        "flex items-center gap-4 p-4 rounded-xl",
        "transition-all duration-300",
        isEmergency
          ? "bg-diamond-gold/8 border border-diamond-gold/20"
          : "bg-white/60 border border-gray-100",
        href && "hover:bg-white hover:shadow-md hover:border-gray-200 cursor-pointer"
      )}
    >
      <div
        className={cn(
          "flex-shrink-0 w-10 h-10 rounded-lg",
          "flex items-center justify-center",
          isEmergency ? "bg-diamond-gold/15" : "bg-primary/5"
        )}
      >
        {icon}
      </div>
      <div>
        <p className="font-heading text-xs font-medium text-muted-foreground uppercase tracking-wider mb-0.5">
          {label}
        </p>
        <p
          className={cn(
            "font-heading text-sm font-semibold",
            isEmergency ? "text-diamond-gold" : "text-foreground"
          )}
        >
          {value}
        </p>
      </div>
    </div>
  );

  if (href) {
    if (href.startsWith("tel:") && trackingLocation) {
      return (
        <TrackedPhoneLink
          location={trackingLocation}
          className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-xl"
        >
          {content}
        </TrackedPhoneLink>
      );
    }
    return (
      <a
        href={href}
        className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-xl"
      >
        {content}
      </a>
    );
  }

  return content;
}

/* =============================================================================
   CONTACT FORM SECTION COMPONENT
   ============================================================================= */

export interface ContactFormSectionProps {
  title?: string;
  subtitle?: string;
  className?: string;
}

export function ContactFormSection({
  title = "Let\u2019s Talk Comfort",
  subtitle = "Request a free quote or ask us anything. No pressure, just answers.",
  className,
}: ContactFormSectionProps) {
  return (
    <section
      className={cn("py-20 md:py-24 lg:py-32 bg-[#F7F7F5]", className)}
      aria-labelledby="contact-heading"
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
              Get In Touch
            </span>
            <h2
              id="contact-heading"
              className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl leading-tight text-foreground mb-4"
            >
              {title}
            </h2>
            <p className="font-body text-lg text-muted-foreground leading-relaxed">
              {subtitle}
            </p>
          </motion.div>

          {/* Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Left Column - Form */}
            <motion.div className="lg:col-span-7" variants={fadeInLeft}>
              <div className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8 shadow-sm">
                <ContactForm
                  title="Request a Free Quote"
                  subtitle="Fill out the form and we'll get back to you within 24 hours."
                />
              </div>
            </motion.div>

            {/* Right Column - Contact Info */}
            <motion.div className="lg:col-span-5 flex flex-col gap-4" variants={fadeInRight}>
              {/* Contact Info Cards */}
              <ContactInfoItem
                icon={<Phone className="w-5 h-5 text-primary" />}
                label="Call Us"
                value={CONTACT_INFO.phone}
                href={`tel:${CONTACT_INFO.phoneRaw}`}
                trackingLocation="homepage-contact-section"
              />

              <ContactInfoItem
                icon={<Mail className="w-5 h-5 text-primary" />}
                label="Email Us"
                value={CONTACT_INFO.email}
                href={`mailto:${CONTACT_INFO.email}`}
              />

              <ContactInfoItem
                icon={<Clock className="w-5 h-5 text-primary" />}
                label="Business Hours"
                value={CONTACT_INFO.hours.display}
              />

              <ContactInfoItem
                icon={<AlertCircle className="w-5 h-5 text-diamond-gold" />}
                label="Emergency Service"
                value={CONTACT_INFO.hours.emergency}
                isEmergency
              />

              {/* Trust Box */}
              <motion.div
                variants={fadeInUp}
                className="
                  mt-2 p-6 md:p-7
                  bg-primary rounded-2xl
                "
              >
                <h4 className="font-heading text-base font-bold text-white mb-4">
                  The Diamond Aire Difference
                </h4>
                <ul className="font-body text-sm space-y-3">
                  {[
                    "30+ years of hands-on experience",
                    "Family-owned, community-rooted",
                    "No surprise charges — ever",
                    "Licensed, bonded, and insured",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-white/80">
                      <CheckCircle2 className="w-4 h-4 text-diamond-gold flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

ContactFormSection.displayName = "ContactFormSection";

export default ContactFormSection;
