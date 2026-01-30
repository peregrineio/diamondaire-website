import * as React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, Clock, ArrowUpRight } from "lucide-react";
import { Container } from "./Container";
import { TrackedPhoneLink } from "./TrackedPhoneLink";
import { SITE_CONFIG, CONTACT_INFO } from "@/lib/constants/site";
import { FOOTER_QUICK_LINKS, FOOTER_SERVICES } from "@/lib/constants/navigation";

/* =============================================================================
   DIAMOND LOGO (FOOTER)
   ============================================================================= */

function DiamondLogoFooter({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M20 2L38 20L20 38L2 20L20 2Z"
        fill="currentColor"
        className="text-white"
      />
      <path
        d="M20 8L32 20L20 32L8 20L20 8Z"
        fill="currentColor"
        className="text-diamond-gold"
      />
      <path
        d="M20 14L26 20L20 26L14 20L20 14Z"
        fill="currentColor"
        className="text-white"
      />
    </svg>
  );
}

/* =============================================================================
   SOCIAL ICONS
   ============================================================================= */

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}

/* =============================================================================
   FOOTER LINK COMPONENT
   ============================================================================= */

function FooterLink({
  href,
  children,
  external,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  const linkClasses =
    "group flex items-center gap-1.5 py-1.5 font-body text-sm text-white/60 transition-colors duration-200 hover:text-diamond-gold";

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClasses}
      >
        <span>{children}</span>
        <ArrowUpRight
          className="w-3 h-3 opacity-0 -translate-y-0.5 transition-all duration-200 group-hover:opacity-100"
          aria-hidden="true"
        />
      </a>
    );
  }

  return (
    <Link href={href} className={linkClasses}>
      <span>{children}</span>
    </Link>
  );
}

/* =============================================================================
   FOOTER COMPONENT
   ============================================================================= */

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white">
      {/* Gold accent line at top */}
      <div className="h-px bg-gradient-to-r from-transparent via-diamond-gold/40 to-transparent" aria-hidden="true" />

      {/* Main Footer Content */}
      <div className="py-16 lg:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            {/* Column 1: Brand — wider */}
            <div className="lg:col-span-4">
              <Link
                href="/"
                className="mb-5 inline-flex items-center gap-2.5 group"
              >
                <DiamondLogoFooter className="h-9 w-9 transition-transform duration-300 group-hover:scale-105" />
                <div className="flex flex-col">
                  <span className="font-heading text-lg font-bold leading-tight">
                    {SITE_CONFIG.name}
                  </span>
                  <span className="font-heading text-[9px] font-semibold uppercase tracking-[0.15em] text-diamond-gold/70">
                    HVAC Experts
                  </span>
                </div>
              </Link>
              <p className="mb-6 max-w-xs font-body text-sm leading-relaxed text-white/50">
                {SITE_CONFIG.tagline}
              </p>

              {/* Social Links */}
              <div className="flex items-center gap-3">
                <a
                  href={SITE_CONFIG.links.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit our Facebook page"
                  className="
                    flex h-10 w-10 items-center justify-center
                    rounded-lg bg-white/[0.06] border border-white/[0.08]
                    transition-all duration-300
                    hover:bg-diamond-gold/20 hover:border-diamond-gold/30 hover:text-diamond-gold
                  "
                >
                  <FacebookIcon className="h-4 w-4" />
                </a>
                <a
                  href={SITE_CONFIG.links.google}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit our Google Business page"
                  className="
                    flex h-10 w-10 items-center justify-center
                    rounded-lg bg-white/[0.06] border border-white/[0.08]
                    transition-all duration-300
                    hover:bg-diamond-gold/20 hover:border-diamond-gold/30 hover:text-diamond-gold
                  "
                >
                  <GoogleIcon className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="lg:col-span-2">
              <span className="
                inline-block font-heading text-[10px] font-semibold
                uppercase tracking-[0.2em] text-diamond-gold/70
                mb-5
              ">
                Quick Links
              </span>
              <ul className="space-y-0.5">
                {FOOTER_QUICK_LINKS.map((link) => (
                  <li key={link.href}>
                    <FooterLink href={link.href}>{link.label}</FooterLink>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Services */}
            <div className="lg:col-span-2">
              <span className="
                inline-block font-heading text-[10px] font-semibold
                uppercase tracking-[0.2em] text-diamond-gold/70
                mb-5
              ">
                Services
              </span>
              <ul className="space-y-0.5">
                {FOOTER_SERVICES.map((service) => (
                  <li key={service.href}>
                    <FooterLink href={service.href}>{service.label}</FooterLink>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Contact Info */}
            <div className="lg:col-span-4">
              <span className="
                inline-block font-heading text-[10px] font-semibold
                uppercase tracking-[0.2em] text-diamond-gold/70
                mb-5
              ">
                Get In Touch
              </span>
              <ul className="space-y-4">
                {/* Phone */}
                <li>
                  <TrackedPhoneLink
                    location="footer"
                    className="
                      flex items-center gap-3
                      font-body text-sm text-white/60
                      transition-colors duration-200
                      hover:text-diamond-gold
                    "
                  >
                    <div className="
                      flex h-9 w-9 items-center justify-center
                      rounded-lg bg-white/[0.06] flex-shrink-0
                    ">
                      <Phone className="h-4 w-4 text-diamond-gold/70" />
                    </div>
                    <span className="font-semibold text-white/80">{CONTACT_INFO.phone}</span>
                  </TrackedPhoneLink>
                </li>

                {/* Email */}
                <li>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="
                      flex items-center gap-3
                      font-body text-sm text-white/60
                      transition-colors duration-200
                      hover:text-diamond-gold
                    "
                  >
                    <div className="
                      flex h-9 w-9 items-center justify-center
                      rounded-lg bg-white/[0.06] flex-shrink-0
                    ">
                      <Mail className="h-4 w-4 text-diamond-gold/70" />
                    </div>
                    <span>{CONTACT_INFO.email}</span>
                  </a>
                </li>

                {/* Address */}
                <li>
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(CONTACT_INFO.address.full)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      flex items-start gap-3
                      font-body text-sm text-white/60
                      transition-colors duration-200
                      hover:text-diamond-gold
                    "
                  >
                    <div className="
                      flex h-9 w-9 items-center justify-center
                      rounded-lg bg-white/[0.06] flex-shrink-0 mt-0.5
                    ">
                      <MapPin className="h-4 w-4 text-diamond-gold/70" />
                    </div>
                    <span>{CONTACT_INFO.address.full}</span>
                  </a>
                </li>

                {/* Hours */}
                <li className="flex items-start gap-3">
                  <div className="
                    flex h-9 w-9 items-center justify-center
                    rounded-lg bg-white/[0.06] flex-shrink-0 mt-0.5
                  ">
                    <Clock className="h-4 w-4 text-diamond-gold/70" />
                  </div>
                  <div className="font-body text-sm text-white/60">
                    <p>{CONTACT_INFO.hours.display}</p>
                    <p className="mt-1 font-heading font-semibold text-diamond-gold text-xs">
                      {CONTACT_INFO.hours.emergency}
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/[0.06]">
        <Container>
          <div className="flex flex-col items-center justify-between gap-4 py-6 text-center sm:flex-row sm:text-left">
            <p className="font-body text-xs text-white/30">
              &copy; {currentYear} {SITE_CONFIG.name}. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="/privacy-policy"
                className="font-body text-xs text-white/30 transition-colors duration-200 hover:text-white/60"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms-and-conditions"
                className="font-body text-xs text-white/30 transition-colors duration-200 hover:text-white/60"
              >
                Terms &amp; Conditions
              </Link>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}

export default Footer;
