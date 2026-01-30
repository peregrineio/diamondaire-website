"use client";

import * as React from "react";
import { motion, type Variants } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { Container } from "@/components/Container";
import { ContactForm } from "@/components/forms/ContactForm";
import { TrackedPhoneLink } from "@/components/TrackedPhoneLink";

/* =============================================================================
   ANIMATION VARIANTS — Refined Warmth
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
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

/* =============================================================================
   UTILITY — Eyebrow
   ============================================================================= */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block font-heading text-xs font-semibold uppercase tracking-[0.2em] text-diamond-gold">
      {children}
    </span>
  );
}

/* =============================================================================
   CONTACT INFO ITEM COMPONENT — Refined Warmth
   ============================================================================= */

interface ContactInfoItemProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
  isEmergency?: boolean;
  /** For phone links, specify location for analytics tracking */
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
      className={`
        flex items-start gap-4 p-4 rounded-lg
        ${isEmergency ? "bg-diamond-gold/10 border border-diamond-gold/20" : "bg-white/80"}
        transition-all duration-300
        ${href ? "hover:bg-[#FAFAFA] cursor-pointer" : ""}
      `}
    >
      <div
        className={`
          flex-shrink-0 w-12 h-12 rounded-xl
          flex items-center justify-center
          ${isEmergency ? "bg-diamond-gold/15 text-diamond-gold" : "bg-primary/5 text-primary"}
        `}
      >
        {icon}
      </div>
      <div>
        <p className="font-heading text-xs font-medium text-muted-foreground/70 mb-1">
          {label}
        </p>
        <p
          className={`
            font-body text-base font-semibold
            ${isEmergency ? "text-diamond-gold" : "text-foreground"}
          `}
        >
          {value}
        </p>
      </div>
    </div>
  );

  if (href) {
    // Use TrackedPhoneLink for tel: links
    if (href.startsWith("tel:") && trackingLocation) {
      return (
        <TrackedPhoneLink
          location={trackingLocation}
          className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-lg"
        >
          {content}
        </TrackedPhoneLink>
      );
    }

    return (
      <a
        href={href}
        className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-lg"
      >
        {content}
      </a>
    );
  }

  return content;
}

/* =============================================================================
   CONTACT INFO TYPE
   ============================================================================= */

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
    emergency: string;
  };
}

/* =============================================================================
   CONTACT PAGE CONTENT COMPONENT — Refined Warmth
   ============================================================================= */

interface ContactPageContentProps {
  contactInfo: ContactInfo;
}

export function ContactPageContent({ contactInfo }: ContactPageContentProps) {
  // Generate Google Maps embed URL
  const mapQuery = encodeURIComponent(contactInfo.address.full);
  const googleMapsEmbedUrl = `https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${mapQuery}&zoom=15`;
  const googleMapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;

  return (
    <main>
      {/* =========================================================================
          HERO SECTION — Refined Warmth
          ========================================================================= */}
      <section className="relative w-full py-20 md:py-24 lg:py-32 overflow-hidden bg-gradient-to-br from-primary via-primary to-diamond-dark-blue">
        {/* SVG Grain Texture */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.03] pointer-events-none">
          <filter id="contact-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.65"
              numOctaves="3"
              stitchTiles="stitch"
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#contact-grain)" />
        </svg>

        <Container className="relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-3xl"
          >
            <motion.div variants={fadeInUp} className="mb-4">
              <Eyebrow>Get In Touch</Eyebrow>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6">
                Contact Us
              </h1>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <p className="font-body text-lg md:text-xl text-white/70 max-w-2xl mb-10">
                Ready to improve your home&apos;s comfort? Get in touch with our
                team for fast, reliable HVAC service.
              </p>
            </motion.div>

            <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-6">
              {["Free Estimates", "24/7 Emergency", "Licensed & Insured"].map(
                (item) => (
                  <span
                    key={item}
                    className="flex items-center gap-2 font-body text-sm text-white/80"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-diamond-gold" />
                    {item}
                  </span>
                )
              )}
            </motion.div>
          </motion.div>
        </Container>
      </section>

      {/* =========================================================================
          CONTACT FORM & INFO SECTION — Refined Warmth
          ========================================================================= */}
      <section className="bg-[#FAFAFA] py-20 md:py-24 lg:py-32">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              {/* Left Column - Contact Form */}
              <motion.div variants={fadeInUp} className="lg:col-span-7">
                <div className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8 shadow-sm">
                  <ContactForm
                    showPreferredDate
                    title="Send Us a Message"
                    subtitle="Fill out the form below and we'll get back to you within 24 hours."
                  />
                </div>
              </motion.div>

              {/* Right Column - Contact Information */}
              <motion.div variants={fadeInUp} className="lg:col-span-5 flex flex-col">
                {/* Section Header */}
                <div className="mb-8">
                  <Eyebrow>Contact Information</Eyebrow>
                  <h2 className="font-heading text-2xl md:text-3xl font-bold tracking-tight text-foreground mt-3 mb-4">
                    Get in Touch
                  </h2>
                  <p className="font-body text-base text-muted-foreground">
                    We&apos;re here to help with all your HVAC needs. Reach out
                    to us through any of the methods below.
                  </p>
                </div>

                {/* Contact Info Cards */}
                <div className="space-y-4">
                  <ContactInfoItem
                    icon={<Phone className="w-5 h-5" />}
                    label="Call Us"
                    value={contactInfo.phone}
                    href={`tel:${contactInfo.phoneRaw}`}
                    trackingLocation="contact-page"
                  />

                  <ContactInfoItem
                    icon={<Mail className="w-5 h-5" />}
                    label="Email Us"
                    value={contactInfo.email}
                    href={`mailto:${contactInfo.email}`}
                  />

                  <ContactInfoItem
                    icon={<MapPin className="w-5 h-5" />}
                    label="Visit Us"
                    value={contactInfo.address.full}
                    href={googleMapsDirectionsUrl}
                  />

                  <ContactInfoItem
                    icon={<Clock className="w-5 h-5" />}
                    label="Business Hours"
                    value={contactInfo.hours.display}
                  />

                  <ContactInfoItem
                    icon={<AlertCircle className="w-5 h-5" />}
                    label="Emergency Service"
                    value={contactInfo.hours.emergency}
                    isEmergency
                  />
                </div>

                {/* Why Choose Us Box */}
                <motion.div
                  variants={fadeInUp}
                  className="mt-8 p-6 bg-primary rounded-2xl text-white"
                >
                  <h4 className="font-heading text-lg font-bold mb-3">
                    Why Choose Diamond Aire?
                  </h4>
                  <ul className="font-body text-sm space-y-2">
                    <li className="flex items-center gap-2 text-white/80">
                      <CheckCircle2 className="w-4 h-4 text-diamond-gold flex-shrink-0" />
                      30+ years of experience
                    </li>
                    <li className="flex items-center gap-2 text-white/80">
                      <CheckCircle2 className="w-4 h-4 text-diamond-gold flex-shrink-0" />
                      Family-owned and operated
                    </li>
                    <li className="flex items-center gap-2 text-white/80">
                      <CheckCircle2 className="w-4 h-4 text-diamond-gold flex-shrink-0" />
                      No surprise charges - ever
                    </li>
                    <li className="flex items-center gap-2 text-white/80">
                      <CheckCircle2 className="w-4 h-4 text-diamond-gold flex-shrink-0" />
                      Licensed and insured
                    </li>
                    <li className="flex items-center gap-2 text-white/80">
                      <CheckCircle2 className="w-4 h-4 text-diamond-gold flex-shrink-0" />
                      24/7 emergency service
                    </li>
                  </ul>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* =========================================================================
          GOOGLE MAP SECTION — Refined Warmth
          ========================================================================= */}
      <section className="bg-white py-16 md:py-20">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center mb-10"
          >
            <motion.div variants={fadeInUp} className="mb-3">
              <Eyebrow>Our Location</Eyebrow>
            </motion.div>
            <motion.div variants={fadeInUp}>
              <h2 className="font-heading text-2xl md:text-3xl font-bold tracking-tight text-foreground mb-4">
                Find Us
              </h2>
            </motion.div>
            <motion.div variants={fadeInUp}>
              <p className="font-body text-base text-muted-foreground max-w-2xl mx-auto">
                Visit our office in Cypress, TX or let us come to you for service
                anywhere in the greater Houston area.
              </p>
            </motion.div>
          </motion.div>

          {/* Map Container */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: refinedEase }}
            className="rounded-2xl overflow-hidden border border-gray-100 shadow-sm"
          >
            <div className="w-full h-[400px] md:h-[500px] relative">
              <iframe
                src={googleMapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Diamond Aire Mechanical Location"
                className="absolute inset-0 w-full h-full"
              />
              {/* Map Overlay with Address Card */}
              <div className="absolute bottom-4 left-4 md:bottom-8 md:left-8 z-10">
                <a
                  href={googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-white rounded-xl shadow-lg border border-gray-100 p-4 hover:shadow-xl transition-shadow"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-heading font-bold text-foreground text-sm md:text-base">
                        Diamond Aire Mechanical
                      </p>
                      <p className="font-body text-muted-foreground text-xs md:text-sm">
                        {contactInfo.address.full}
                      </p>
                      <p className="text-diamond-gold font-heading font-semibold text-xs mt-1">
                        Get Directions
                      </p>
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </motion.div>
        </Container>
      </section>
    </main>
  );
}

ContactPageContent.displayName = "ContactPageContent";

export default ContactPageContent;
