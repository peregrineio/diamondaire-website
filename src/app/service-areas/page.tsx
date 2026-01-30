import type { Metadata } from "next";
import Link from "next/link";
import {
  MapPin,
  ArrowUpRight,
  Phone,
  Clock,
  CheckCircle2,
  Zap,
} from "lucide-react";
import { Container } from "@/components/Container";
import { CTAButton } from "@/components/CTAButton";
import {
  SERVICE_AREAS,
  CONTACT_INFO,
  type ServiceArea,
} from "@/lib/constants";

/* =============================================================================
   SEO METADATA
   ============================================================================= */

export const metadata: Metadata = {
  title: "HVAC Service Areas | Cypress, Katy, Tomball & More | Diamond Aire",
  description:
    "Diamond Aire Mechanical serves Cypress, Katy, Tomball, Spring, The Woodlands, Hockley, Magnolia & Waller. Same-day HVAC service. 24/7 emergency response. Call (281) 255-4141.",
  keywords: [
    "HVAC service areas Houston",
    "AC repair Cypress TX",
    "HVAC Katy TX",
    "air conditioning Tomball",
    "heating Spring TX",
    "HVAC The Woodlands",
    "AC service Magnolia TX",
    "Diamond Aire service areas",
  ],
  openGraph: {
    title: "HVAC Service Areas | Cypress, Katy, Tomball & More | Diamond Aire",
    description:
      "Diamond Aire Mechanical proudly serves Northwest Houston including Cypress, Katy, Tomball, Spring, The Woodlands, and more. Same-day service available.",
    type: "website",
  },
  alternates: {
    canonical: "/service-areas",
  },
};

/* =============================================================================
   COVERAGE FEATURES DATA
   ============================================================================= */

const COVERAGE_FEATURES = [
  {
    icon: Clock,
    title: "Same-Day Service",
    description: "Emergency repairs and urgent service requests handled the same day",
  },
  {
    icon: Zap,
    title: "24/7 Emergency Response",
    description: "Round-the-clock availability for HVAC emergencies",
  },
  {
    icon: CheckCircle2,
    title: "All Northwest Houston",
    description: "Complete coverage across 8+ cities and surrounding communities",
  },
];

/* =============================================================================
   CITY CARD COMPONENT
   ============================================================================= */

function CityCard({ area, isFeatured = false }: { area: ServiceArea; isFeatured?: boolean }) {
  return (
    <Link
      href={`/service-areas/${area.slug}`}
      className={`
        block h-full group focus:outline-none focus-visible:ring-2
        focus-visible:ring-ring focus-visible:ring-offset-2 rounded-2xl
        ${isFeatured ? "md:col-span-2 lg:col-span-2" : ""}
      `}
    >
      <div className={`
        relative h-full rounded-2xl overflow-hidden
        transition-all duration-500 ease-out
        hover:-translate-y-1
        ${isFeatured
          ? "bg-primary p-7 md:p-8 text-white hover:shadow-xl hover:shadow-primary/15"
          : "bg-white border border-gray-100 p-6 md:p-7 hover:shadow-lg hover:border-primary/10"
        }
      `}>
        {/* Featured Badge */}
        {isFeatured && (
          <span className="
            inline-flex items-center gap-1.5 px-3 py-1 mb-5
            bg-white/10 backdrop-blur-sm border border-white/15
            text-diamond-gold text-[10px] font-heading font-semibold
            rounded-full uppercase tracking-[0.15em]
          ">
            <MapPin className="w-3 h-3" aria-hidden="true" />
            Headquarters
          </span>
        )}

        {/* Header Row */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={`
              flex h-10 w-10 items-center justify-center rounded-lg
              transition-colors duration-300
              ${isFeatured
                ? "bg-white/15"
                : "bg-primary/5 group-hover:bg-primary/10"
              }
            `}>
              <MapPin
                className={`w-5 h-5 ${isFeatured ? "text-diamond-gold" : "text-primary"}`}
                strokeWidth={1.8}
              />
            </div>
            <div>
              <h3 className={`
                font-heading font-semibold
                ${isFeatured
                  ? "text-white text-xl md:text-2xl"
                  : "text-foreground text-lg group-hover:text-primary transition-colors duration-300"
                }
              `}>
                {area.name}
              </h3>
              {isFeatured && (
                <span className="font-body text-xs text-white/50">
                  Primary Service Area
                </span>
              )}
            </div>
          </div>

          <ArrowUpRight className={`
            w-4 h-4 flex-shrink-0 transition-all duration-300
            group-hover:translate-x-0.5 group-hover:-translate-y-0.5
            ${isFeatured
              ? "text-white/30 group-hover:text-white"
              : "text-muted-foreground/20 group-hover:text-primary"
            }
          `} />
        </div>

        {/* Neighborhoods */}
        <div className="mb-4">
          <div className="flex flex-wrap gap-1.5">
            {area.neighborhoods.slice(0, isFeatured ? 4 : 3).map((neighborhood) => (
              <span
                key={neighborhood}
                className={`
                  inline-block px-2.5 py-1 rounded-md text-xs
                  ${isFeatured
                    ? "bg-white/[0.08] text-white/60"
                    : "bg-gray-50 text-muted-foreground border border-gray-100"
                  }
                `}
              >
                {neighborhood}
              </span>
            ))}
            {area.neighborhoods.length > (isFeatured ? 4 : 3) && (
              <span className={`
                inline-block px-2.5 py-1 text-xs
                ${isFeatured ? "text-white/40" : "text-muted-foreground/50"}
              `}>
                +{area.neighborhoods.length - (isFeatured ? 4 : 3)} more
              </span>
            )}
          </div>
        </div>

        {/* Zip Codes for Featured */}
        {isFeatured && (
          <p className="font-body text-xs text-white/40 mb-4">
            Zip codes: {area.zipCodes.join(", ")}
          </p>
        )}

        {/* View Services Link */}
        <span className={`
          inline-flex items-center gap-1.5
          font-heading font-semibold text-sm
          transition-all duration-300
          ${isFeatured
            ? "text-diamond-gold/80 group-hover:text-diamond-gold"
            : "text-primary group-hover:text-diamond-gold"
          }
        `}>
          View Services
          <ArrowUpRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </Link>
  );
}

/* =============================================================================
   MAP SECTION COMPONENT
   ============================================================================= */

function MapSection() {
  const mapEmbedUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d221435.36578071687!2d-95.84!3d29.95!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8640d6e0f52a6a4f%3A0x5ef0b6d5e1fd1e9b!2sCypress%2C%20TX!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus`;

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
        title="Diamond Aire Mechanical Service Areas Map - Northwest Houston"
        className="absolute inset-0 w-full h-full"
      />

      {/* Bottom label */}
      <div className="
        absolute bottom-4 left-4 right-4
        bg-white/95 backdrop-blur-sm
        rounded-xl p-4 shadow-lg border border-gray-100
      ">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
            <MapPin className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="font-heading font-semibold text-sm text-foreground">
              Northwest Houston Coverage
            </p>
            <p className="font-body text-xs text-muted-foreground">
              Serving {SERVICE_AREAS.length} cities within a 30-mile radius
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =============================================================================
   SERVICE AREAS HUB PAGE
   ============================================================================= */

export default function ServiceAreasPage() {
  const primaryArea = SERVICE_AREAS.find((area) => area.isPrimary);
  const otherAreas = SERVICE_AREAS.filter((area) => !area.isPrimary);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="relative w-full py-20 md:py-24 lg:py-32 overflow-hidden"
        aria-labelledby="service-areas-hero-heading"
      >
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-br from-primary via-primary to-diamond-dark-blue"
          aria-hidden="true"
        >
          <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
            <filter id="areas-grain">
              <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch" />
            </filter>
            <rect width="100%" height="100%" filter="url(#areas-grain)" />
          </svg>
        </div>

        <Container>
          <div className="max-w-3xl">
            <span className="
              inline-block font-heading text-xs font-semibold
              uppercase tracking-[0.2em] text-diamond-gold
              mb-5
            ">
              Our Reach
            </span>
            <h1
              id="service-areas-hero-heading"
              className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-white leading-[1.1] mb-6"
            >
              Areas We Serve
            </h1>
            <p className="font-body text-lg md:text-xl text-white/70 leading-relaxed max-w-2xl mb-10">
              Proudly serving Northwest Houston and surrounding communities
              from our Cypress, TX headquarters.
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-white/50">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-diamond-gold" />
                8+ Cities Served
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-diamond-gold" />
                Same-Day Service
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-diamond-gold" />
                24/7 Emergency
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* Map + Coverage Section */}
      <section className="py-20 md:py-24 lg:py-32 bg-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            {/* Map */}
            <MapSection />

            {/* Coverage Details */}
            <div>
              <span className="
                inline-block font-heading text-xs font-semibold
                uppercase tracking-[0.2em] text-diamond-gold
                mb-4
              ">
                Coverage Area
              </span>
              <h2 className="font-heading font-bold text-3xl md:text-4xl leading-tight text-foreground mb-4">
                Our Coverage Area
              </h2>
              <p className="font-body text-base text-muted-foreground leading-relaxed mb-8">
                Diamond Aire Mechanical provides expert HVAC services throughout
                Northwest Houston. From Cypress to The Woodlands, Katy to Spring,
                we&apos;re your local heating and cooling experts.
              </p>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-3 mb-8">
                {[
                  { value: `${SERVICE_AREAS.length}+`, label: "Cities Served" },
                  { value: "30+", label: "Mile Radius" },
                  { value: "30+", label: "Years Experience" },
                  { value: "24/7", label: "Emergency Service" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-[#FAFAFA] rounded-xl p-4 border border-gray-100"
                  >
                    <p className="font-heading font-bold text-2xl text-primary">
                      {stat.value}
                    </p>
                    <p className="font-body text-xs text-muted-foreground mt-0.5">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <CTAButton href="/contact" showArrow>
                Request Service
              </CTAButton>
            </div>
          </div>
        </Container>
      </section>

      {/* City Grid Section */}
      <section className="py-20 md:py-24 lg:py-32 bg-[#FAFAFA]">
        <Container>
          {/* Section Header */}
          <div className="max-w-xl mb-14 md:mb-16">
            <span className="
              inline-block font-heading text-xs font-semibold
              uppercase tracking-[0.2em] text-diamond-gold
              mb-4
            ">
              Service Areas
            </span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl leading-tight text-foreground mb-4">
              Cities We Serve
            </h2>
            <p className="font-body text-base text-muted-foreground leading-relaxed">
              Click on any city below to learn more about our HVAC services
              in your area.
            </p>
          </div>

          {/* City Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {primaryArea && (
              <CityCard area={primaryArea} isFeatured />
            )}
            {otherAreas.map((area) => (
              <CityCard key={area.slug} area={area} />
            ))}
          </div>
        </Container>
      </section>

      {/* Coverage Features Section */}
      <section className="py-20 md:py-24 lg:py-32 bg-white">
        <Container>
          <div className="max-w-xl mb-14 md:mb-16">
            <span className="
              inline-block font-heading text-xs font-semibold
              uppercase tracking-[0.2em] text-diamond-gold
              mb-4
            ">
              The Diamond Aire Difference
            </span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl leading-tight text-foreground">
              Why Choose Diamond Aire?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COVERAGE_FEATURES.map((feature) => {
              const IconComponent = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="
                    bg-[#FAFAFA] rounded-2xl p-7
                    border border-gray-100
                    transition-all duration-300
                    hover:bg-white hover:shadow-lg hover:border-primary/10
                  "
                >
                  <div className="
                    w-12 h-12 mb-5 rounded-xl
                    bg-primary/5 flex items-center justify-center
                  ">
                    <IconComponent className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Contact CTA Section */}
      <section className="py-20 md:py-24 lg:py-32 bg-[#FAFAFA]">
        <Container>
          <div className="
            relative bg-primary rounded-2xl
            p-8 md:p-12 lg:p-16
            overflow-hidden
          ">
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
                Get In Touch
              </span>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-white leading-tight mb-4">
                Not Sure If We Serve Your Area?
              </h2>
              <p className="font-body text-base text-white/60 leading-relaxed mb-8">
                No problem! Give us a call and we&apos;ll let you know if we can help.
                We&apos;re always expanding our service area.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <CTAButton
                  phoneNumber={CONTACT_INFO.phone}
                  showPhone
                  className="
                    shadow-[0_4px_24px_rgba(255,215,0,0.25)]
                    hover:shadow-[0_8px_32px_rgba(255,215,0,0.35)]
                  "
                >
                  Call {CONTACT_INFO.phone}
                </CTAButton>
                <CTAButton
                  variant="outlineLight"
                  size="lg"
                  href="/contact"
                  showArrow
                >
                  Contact Us Online
                </CTAButton>
              </div>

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
