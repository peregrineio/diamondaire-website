"use client";

import * as React from "react";
import { motion, type Variants } from "framer-motion";
import {
  HelpCircle,
  Wrench,
  DollarSign,
  MapPin,
  Users,
  Clock,
  Leaf,
  Phone,
  ChevronRight,
  MessageCircleQuestion,
  CheckCircle2,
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
   FAQ DATA
   ============================================================================= */

interface FAQ {
  question: string;
  answer: string;
}

interface FAQCategory {
  title: string;
  icon: React.ElementType;
  iconBg: string;
  iconColor: string;
  faqs: FAQ[];
}

const FAQ_CATEGORIES: FAQCategory[] = [
  {
    title: "General Questions",
    icon: HelpCircle,
    iconBg: "bg-primary/5",
    iconColor: "text-primary",
    faqs: [
      {
        question: "What HVAC services do you offer?",
        answer:
          "We offer comprehensive HVAC services including AC repair, AC installation and replacement, AC tune-ups and maintenance, heating repair and installation, mini split systems, and 24/7 emergency services. We service all major brands and provide solutions for both residential and light commercial properties.",
      },
      {
        question: "Are your technicians certified?",
        answer:
          "Yes, all our technicians are fully licensed, insured, and certified. They undergo regular training to stay current with the latest HVAC technologies and best practices. We're proud of our team's expertise and professionalism.",
      },
      {
        question: "What brands do you work with?",
        answer:
          "We work with all major HVAC brands including Ruud, Rheem, Goodman, Daikin, Carrier, American Standard, Amana, and more. Whether you need repairs on an existing system or want to install a new unit, we have the expertise to help.",
      },
      {
        question: "Do you offer warranties?",
        answer:
          "Yes, we stand behind our work. We offer warranties on all installations and repairs. New equipment comes with manufacturer warranties, and we provide additional labor warranties. Ask our team for specific warranty details on your service.",
      },
      {
        question: "How can I schedule a service visit?",
        answer:
          "Scheduling is easy! You can call us at (281) 255-4141, fill out our online contact form, or request service through our website. We offer flexible scheduling including same-day and next-day appointments when available.",
      },
    ],
  },
  {
    title: "Service Questions",
    icon: Wrench,
    iconBg: "bg-primary/5",
    iconColor: "text-primary",
    faqs: [
      {
        question: "How often should I get an AC tune-up?",
        answer:
          "We recommend getting your AC system tuned up at least once a year, ideally in the spring before the cooling season begins. For optimal performance, consider our VIP Membership which includes two seasonal tune-ups - one for cooling and one for heating. Regular maintenance helps prevent breakdowns, improves efficiency, and can reduce energy bills by 15-25%.",
      },
      {
        question: "What size AC unit do I need?",
        answer:
          "The right size AC unit depends on several factors including your home's square footage, ceiling height, insulation, window placement, and local climate. An undersized unit won't cool effectively, while an oversized unit will cycle too frequently. Our technicians perform a detailed load calculation to recommend the perfect size for your home.",
      },
      {
        question: "Should I repair or replace my AC?",
        answer:
          "This depends on several factors: the age of your system (typically 10-15 years is the lifespan), the cost of repairs vs. replacement, your system's efficiency rating, and how frequently it's breaking down. As a general rule, if your system is over 10 years old and repairs cost more than 50% of a new system, replacement is often the better investment. We'll give you honest advice based on your situation.",
      },
      {
        question: "What is a mini split system?",
        answer:
          "A mini split is a ductless heating and cooling system that provides targeted comfort to specific areas of your home. It consists of an outdoor compressor unit and one or more indoor air handlers. Mini splits are ideal for room additions, garages, home offices, or homes without existing ductwork. They're highly efficient and allow for zone-based temperature control.",
      },
    ],
  },
  {
    title: "Pricing Questions",
    icon: DollarSign,
    iconBg: "bg-primary/5",
    iconColor: "text-primary",
    faqs: [
      {
        question: "Do you offer free estimates?",
        answer:
          "Yes, we offer free estimates for AC installation and replacement projects. For repairs, we charge a diagnostic fee that is waived if you proceed with the repair. Our pricing is always transparent with no hidden fees or surprise charges - what we quote is what you pay.",
      },
      {
        question: "Are there financing options available?",
        answer:
          "Yes, we offer flexible financing options through Wells Fargo to help make your HVAC investment more affordable. We have plans to fit various budgets, including options with low monthly payments. Contact us to learn about current financing promotions and find a plan that works for you.",
      },
      {
        question: "What is included in your membership?",
        answer:
          "Our VIP Membership includes two comprehensive seasonal tune-ups per year (spring A/C and fall heating), priority scheduling for all service calls, 10% off all repairs, and no diagnostic charges. Members also enjoy priority response during peak season and peace of mind knowing their system is properly maintained year-round.",
      },
    ],
  },
];

/* =============================================================================
   WHY CHOOSE US DATA
   ============================================================================= */

interface WhyChooseUsItem {
  icon: React.ElementType;
  title: string;
  description: string;
}

const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    icon: MapPin,
    title: "Local Expertise",
    description:
      "Family-owned and serving Cypress since 1993. We understand Texas weather and local HVAC needs.",
  },
  {
    icon: Users,
    title: "Customer-Centric Approach",
    description:
      "No sales pressure, honest assessments, and solutions tailored to your needs and budget.",
  },
  {
    icon: Clock,
    title: "24/7 Emergency Availability",
    description:
      "When your AC fails in a Texas summer, we're here for you - day or night, weekends and holidays.",
  },
  {
    icon: Leaf,
    title: "Eco-Friendly Solutions",
    description:
      "We offer energy-efficient systems and practices that reduce your carbon footprint and utility bills.",
  },
];

/* =============================================================================
   COMPONENT PROPS
   ============================================================================= */

interface FAQsPageContentProps {
  contactInfo: {
    phone: string;
    phoneRaw: string;
  };
}

/* =============================================================================
   MAIN COMPONENT
   ============================================================================= */

export function FAQsPageContent({ contactInfo }: FAQsPageContentProps) {
  return (
    <main>
      {/* =====================================================================
          HERO SECTION
          ===================================================================== */}
      <section className="relative w-full py-20 md:py-24 lg:py-32 overflow-hidden">
        {/* Background gradient */}
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-br from-primary via-primary to-diamond-dark-blue"
          aria-hidden="true"
        />

        {/* SVG grain texture */}
        <svg className="absolute inset-0 h-full w-full opacity-[0.03]" aria-hidden="true">
          <filter id="faqs-grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#faqs-grain)" />
        </svg>

        <Container className="relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-3xl"
          >
            {/* Gold Eyebrow */}
            <motion.div variants={fadeInUp} className="mb-6">
              <Eyebrow>Common Questions</Eyebrow>
            </motion.div>

            {/* Title */}
            <motion.div variants={fadeInUp}>
              <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-white leading-[1.1] mb-6">
                Frequently Asked Questions
              </h1>
            </motion.div>

            {/* Subtitle */}
            <motion.div variants={fadeInUp}>
              <p className="font-body text-lg md:text-xl text-white/70 leading-relaxed max-w-2xl mb-10">
                Find answers to the most common questions about our HVAC services,
                pricing, and maintenance. Can&apos;t find what you&apos;re looking for?
                Give us a call &mdash; we&apos;re always happy to help.
              </p>
            </motion.div>

            {/* CTA Button with gold glow */}
            <motion.div variants={fadeInUp}>
              <CTAButton
                variant="primary"
                size="lg"
                phoneNumber={contactInfo.phoneRaw}
                showPhone
                className="shadow-[0_4px_24px_rgba(255,215,0,0.25)]"
              >
                Call Us: {contactInfo.phone}
              </CTAButton>
            </motion.div>
          </motion.div>
        </Container>
      </section>

      {/* =====================================================================
          FAQ ACCORDION SECTIONS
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
              <Eyebrow>Get Answers</Eyebrow>
              <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mt-4 mb-4">
                Your Questions, Answered
              </h2>
              <p className="font-body text-lg text-muted-foreground leading-relaxed max-w-2xl">
                Browse our frequently asked questions organized by category to find
                the information you need quickly.
              </p>
            </motion.div>

            {/* FAQ Categories */}
            <div className="space-y-12">
              {FAQ_CATEGORIES.map((category, categoryIndex) => (
                <motion.div
                  key={category.title}
                  variants={fadeInUp}
                  className="scroll-mt-24"
                  id={category.title.toLowerCase().replace(/\s+/g, "-")}
                >
                  {/* Category Header */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center">
                      <category.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-heading font-semibold text-xl lg:text-2xl text-foreground">
                      {category.title}
                    </h3>
                  </div>

                  {/* FAQ Accordion */}
                  <Accordion type="single" collapsible className="space-y-3">
                    {category.faqs.map((faq, faqIndex) => (
                      <AccordionItem
                        key={faqIndex}
                        value={`${categoryIndex}-${faqIndex}`}
                        className="bg-[#FAFAFA] rounded-xl border border-gray-100 px-6 data-[state=open]:bg-white data-[state=open]:shadow-sm transition-all"
                      >
                        <AccordionTrigger className="text-left font-heading font-semibold text-base hover:no-underline hover:text-primary py-5">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="font-body text-muted-foreground leading-relaxed pb-5">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </Container>
      </section>

      {/* =====================================================================
          WHY CHOOSE US SECTION
          ===================================================================== */}
      <section className="bg-[#FAFAFA] py-20 md:py-24 lg:py-32">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            {/* Section Header - Left aligned */}
            <motion.div variants={fadeInUp} className="mb-12">
              <Eyebrow>The Diamond Aire Difference</Eyebrow>
              <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mt-4 mb-4">
                Why Choose Us?
              </h2>
              <p className="font-body text-lg text-muted-foreground leading-relaxed max-w-2xl">
                For over 30 years, we&apos;ve been the trusted HVAC experts for families
                across Cypress and the surrounding areas.
              </p>
            </motion.div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {WHY_CHOOSE_US.map((item) => (
                <motion.div
                  key={item.title}
                  variants={fadeInUp}
                  className="group bg-white rounded-2xl border border-gray-100 p-6 md:p-8 h-full hover:shadow-lg hover:shadow-black/[0.04] transition-all duration-300"
                >
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-xl bg-primary/5 flex items-center justify-center mb-4 group-hover:bg-diamond-gold/10 transition-colors duration-300">
                    <item.icon className="w-7 h-7 text-primary group-hover:text-diamond-gold transition-colors duration-300" />
                  </div>

                  {/* Content - text left */}
                  <h4 className="font-heading font-semibold text-lg text-foreground mb-2">
                    {item.title}
                  </h4>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </Container>
      </section>

      {/* =====================================================================
          CONTACT CTA SECTION
          ===================================================================== */}
      <section className="relative bg-primary py-20 md:py-24 lg:py-32 overflow-hidden">
        {/* Dot grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "24px 24px",
          }}
          aria-hidden="true"
        />

        <Container className="relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center"
          >
            {/* Gold Eyebrow */}
            <motion.div variants={fadeInUp} className="mb-6">
              <Eyebrow>Still Have Questions?</Eyebrow>
            </motion.div>

            {/* Headline */}
            <motion.div variants={fadeInUp}>
              <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-white mb-4">
                Have More Questions?
              </h2>
            </motion.div>

            {/* Description */}
            <motion.div variants={fadeInUp}>
              <p className="font-body text-lg text-white/70 leading-relaxed mb-8 max-w-2xl mx-auto">
                Can&apos;t find the answer you&apos;re looking for? Our friendly team
                is ready to help. Give us a call or send us a message, and we&apos;ll
                get back to you right away.
              </p>
            </motion.div>

            {/* CTAs */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <CTAButton
                variant="primary"
                size="lg"
                phoneNumber={contactInfo.phoneRaw}
                showPhone
                className="shadow-[0_4px_24px_rgba(255,215,0,0.25)]"
              >
                Call: {contactInfo.phone}
              </CTAButton>
              <CTAButton
                variant="outlineLight"
                size="lg"
                href="/contact"
                showArrow
              >
                Contact Us Online
              </CTAButton>
            </motion.div>

            {/* Quick Links with gold dot separators */}
            <motion.div
              variants={fadeInUp}
              className="mt-10 flex flex-wrap items-center justify-center gap-4"
            >
              <a
                href="/services"
                className="flex items-center gap-1 text-sm text-white/50 hover:text-diamond-gold transition-colors"
              >
                <span>View Our Services</span>
                <ChevronRight className="w-4 h-4" />
              </a>
              <span className="hidden sm:block w-1 h-1 rounded-full bg-diamond-gold/40" aria-hidden="true" />
              <a
                href="/membership"
                className="flex items-center gap-1 text-sm text-white/50 hover:text-diamond-gold transition-colors"
              >
                <span>Learn About Membership</span>
                <ChevronRight className="w-4 h-4" />
              </a>
              <span className="hidden sm:block w-1 h-1 rounded-full bg-diamond-gold/40" aria-hidden="true" />
              <a
                href="/financing"
                className="flex items-center gap-1 text-sm text-white/50 hover:text-diamond-gold transition-colors"
              >
                <span>Financing Options</span>
                <ChevronRight className="w-4 h-4" />
              </a>
            </motion.div>
          </motion.div>
        </Container>
      </section>
    </main>
  );
}
