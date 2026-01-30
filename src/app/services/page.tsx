import type { Metadata } from "next";
import Link from "next/link";
import {
  Wrench,
  Snowflake,
  Settings,
  Wind,
  Flame,
  ArrowUpRight,
  Phone,
  CheckCircle2,
} from "lucide-react";
import { Container } from "@/components/Container";
import { CTAButton } from "@/components/CTAButton";
import { SERVICES, CONTACT_INFO } from "@/lib/constants";

/* =============================================================================
   SEO METADATA
   ============================================================================= */

export const metadata: Metadata = {
  title: "HVAC Services Cypress TX | Diamond Aire Mechanical",
  description:
    "Complete HVAC services in Cypress TX. AC repair, installation, tune-ups, mini splits, and heating. 30+ years experience, licensed technicians. Call (281) 255-4141.",
  keywords: [
    "HVAC services Cypress TX",
    "AC repair Cypress",
    "AC installation Houston",
    "HVAC contractor",
    "heating and cooling services",
    "mini split installation",
    "furnace repair",
    "Diamond Aire Mechanical",
  ],
  openGraph: {
    title: "HVAC Services Cypress TX | Diamond Aire Mechanical",
    description:
      "Complete HVAC services in Cypress TX. AC repair, installation, tune-ups, mini splits, and heating. 30+ years experience. Call (281) 255-4141.",
    type: "website",
  },
  alternates: {
    canonical: "/services",
  },
};

/* =============================================================================
   ICON MAPPING
   ============================================================================= */

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Wrench: Wrench,
  Snowflake: Snowflake,
  Settings: Settings,
  Wind: Wind,
  Flame: Flame,
};

/* =============================================================================
   SERVICE CARD COMPONENT
   ============================================================================= */

interface ServiceCardProps {
  name: string;
  slug: string;
  shortDescription: string;
  icon: string;
  features?: string[];
  index: number;
}

function ServiceCard({
  name,
  slug,
  shortDescription,
  icon,
  features,
  index,
}: ServiceCardProps) {
  const IconComponent = iconMap[icon] || Wrench;
  const number = String(index + 1).padStart(2, "0");

  return (
    <Link
      href={`/${slug}`}
      className="block h-full group focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-2xl"
    >
      <div className="
        relative h-full bg-white rounded-2xl
        border border-gray-100
        p-7 md:p-8
        transition-all duration-500 ease-out
        hover:shadow-xl hover:shadow-primary/[0.06]
        hover:-translate-y-1
        overflow-hidden
      ">
        {/* Number */}
        <span className="
          font-heading text-[11px] font-semibold
          text-muted-foreground/30
          tracking-wider
        ">
          {number}
        </span>

        {/* Icon */}
        <div className="
          w-12 h-12 rounded-xl mt-4 mb-5
          flex items-center justify-center
          bg-primary/5
          transition-all duration-400
          group-hover:bg-primary group-hover:text-white
        ">
          <IconComponent className="w-6 h-6 text-primary transition-colors duration-400 group-hover:text-white" />
        </div>

        {/* Title */}
        <h3 className="
          font-heading font-bold text-xl md:text-2xl
          text-foreground mb-3
          group-hover:text-primary transition-colors duration-300
        ">
          {name}
        </h3>

        {/* Description */}
        <p className="font-body text-sm text-muted-foreground leading-relaxed mb-5">
          {shortDescription}
        </p>

        {/* Features List */}
        {features && features.length > 0 && (
          <ul className="space-y-2 mb-6">
            {features.slice(0, 4).map((feature, i) => (
              <li
                key={i}
                className="flex items-center gap-2 font-body text-sm text-muted-foreground/80"
              >
                <span className="w-1 h-1 rounded-full bg-diamond-gold flex-shrink-0" />
                {feature}
              </li>
            ))}
          </ul>
        )}

        {/* Learn More */}
        <span className="
          inline-flex items-center gap-1.5
          font-heading font-semibold text-sm
          text-primary
          transition-all duration-300
          group-hover:text-diamond-gold
        ">
          Learn More
          <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>

        {/* Bottom accent line */}
        <div className="
          absolute bottom-0 left-0 right-0 h-0.5
          bg-diamond-gold
          transform origin-left scale-x-0
          transition-transform duration-500 ease-out
          group-hover:scale-x-100
        " />
      </div>
    </Link>
  );
}

/* =============================================================================
   SERVICES PAGE COMPONENT
   ============================================================================= */

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="relative w-full py-20 md:py-24 lg:py-32 overflow-hidden"
        aria-labelledby="services-hero-heading"
      >
        {/* Background */}
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-br from-primary via-primary to-diamond-dark-blue"
          aria-hidden="true"
        >
          {/* Grain texture */}
          <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
            <filter id="services-grain">
              <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch" />
            </filter>
            <rect width="100%" height="100%" filter="url(#services-grain)" />
          </svg>
        </div>

        <Container>
          <div className="max-w-3xl">
            {/* Eyebrow */}
            <span className="
              inline-block font-heading text-xs font-semibold
              uppercase tracking-[0.2em] text-diamond-gold
              mb-5
            ">
              What We Do
            </span>

            {/* Title */}
            <h1
              id="services-hero-heading"
              className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-white leading-[1.1] mb-6"
            >
              Our HVAC Services
            </h1>

            {/* Subtitle */}
            <p className="font-body text-lg md:text-xl text-white/70 leading-relaxed max-w-2xl mb-10">
              Complete heating and cooling solutions for homes and businesses in
              Cypress, TX and surrounding areas.
            </p>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-white/50">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-diamond-gold" />
                5-Star Rated
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-diamond-gold" />
                30+ Years Experience
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-diamond-gold" />
                Licensed &amp; Insured
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* Services Grid Section */}
      <section className="py-20 md:py-24 lg:py-32 bg-[#FAFAFA]">
        <Container>
          {/* Section Header — Split layout */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 md:mb-16">
            <div className="max-w-lg">
              <span className="
                inline-block font-heading text-xs font-semibold
                uppercase tracking-[0.2em] text-diamond-gold
                mb-4
              ">
                Expert Solutions
              </span>
              <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl leading-tight text-foreground">
                What We Offer
              </h2>
            </div>
            <p className="font-body text-base text-muted-foreground max-w-md leading-relaxed md:text-right">
              From emergency repairs to new installations, our licensed
              technicians deliver expert HVAC services you can trust.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {SERVICES.map((service, index) => (
              <ServiceCard
                key={service.slug}
                name={service.name}
                slug={service.slug}
                shortDescription={service.shortDescription}
                icon={service.icon}
                features={service.features}
                index={index}
              />
            ))}
          </div>
        </Container>
      </section>

      {/* Bottom CTA Section */}
      <section className="py-20 md:py-24 lg:py-32 bg-white">
        <Container>
          <div className="
            relative bg-primary rounded-2xl
            p-8 md:p-12 lg:p-16
            overflow-hidden
          ">
            {/* Dot grid pattern */}
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
                backgroundSize: "24px 24px",
              }}
              aria-hidden="true"
            />

            <div className="relative z-10 max-w-2xl mx-auto text-center">
              <span className="
                inline-block font-heading text-xs font-semibold
                uppercase tracking-[0.2em] text-diamond-gold
                mb-5
              ">
                Need Help?
              </span>

              <h2 className="font-heading font-bold text-3xl md:text-4xl text-white leading-tight mb-4">
                Not Sure What You Need?
              </h2>
              <p className="font-body text-base text-white/60 leading-relaxed mb-8">
                No problem! Contact us for expert advice. Our friendly team will
                help diagnose your HVAC issues and recommend the best solution
                for your home and budget.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <CTAButton
                  href="/contact"
                  className="
                    shadow-[0_4px_24px_rgba(255,215,0,0.25)]
                    hover:shadow-[0_8px_32px_rgba(255,215,0,0.35)]
                  "
                >
                  Get Free Estimate
                </CTAButton>
                <CTAButton
                  variant="outlineLight"
                  size="lg"
                  phoneNumber={CONTACT_INFO.phone}
                  showPhone
                >
                  Call {CONTACT_INFO.phone}
                </CTAButton>
              </div>

              {/* Trust indicator */}
              <div className="mt-8 flex items-center justify-center gap-2 text-white/40">
                <Phone className="w-3.5 h-3.5" />
                <span className="font-body text-xs">
                  Available 24/7 for emergency service
                </span>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
