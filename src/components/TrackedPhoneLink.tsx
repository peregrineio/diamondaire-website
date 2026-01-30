"use client";

import * as React from "react";
import { trackPhoneClick } from "@/lib/analytics";
import { CONTACT_INFO } from "@/lib/constants/site";

/* =============================================================================
   TRACKED PHONE LINK COMPONENT

   A phone link component that tracks clicks in analytics.
   Uses tel: protocol and fires analytics events on click.
   ============================================================================= */

export interface TrackedPhoneLinkProps {
  /** Phone number to display (defaults to CONTACT_INFO.phone) */
  phoneNumber?: string;
  /** Raw phone number for tel: link (defaults to CONTACT_INFO.phoneRaw) */
  phoneRaw?: string;
  /** Location identifier for analytics (e.g., "header", "footer", "hero") */
  location: string;
  /** Custom className for styling */
  className?: string;
  /** Children to render (if not provided, displays phoneNumber) */
  children?: React.ReactNode;
  /** Accessible label for screen readers */
  ariaLabel?: string;
}

/**
 * TrackedPhoneLink Component
 *
 * A phone link that tracks clicks in both Google Analytics and Meta Pixel.
 * Automatically uses the tel: protocol for mobile compatibility.
 *
 * @example
 * // Basic usage with default phone number
 * <TrackedPhoneLink location="header" className="text-primary" />
 *
 * @example
 * // With custom children (icon + text)
 * <TrackedPhoneLink location="hero">
 *   <Phone className="w-4 h-4" />
 *   <span>Call Now</span>
 * </TrackedPhoneLink>
 */
export function TrackedPhoneLink({
  phoneNumber = CONTACT_INFO.phone,
  phoneRaw = CONTACT_INFO.phoneRaw,
  location,
  className,
  children,
  ariaLabel = `Call ${CONTACT_INFO.phone}`,
}: TrackedPhoneLinkProps) {
  const handleClick = () => {
    // Track phone click in analytics
    trackPhoneClick(phoneNumber, location);
  };

  return (
    <a
      href={`tel:${phoneRaw}`}
      onClick={handleClick}
      className={className}
      aria-label={ariaLabel}
    >
      {children || phoneNumber}
    </a>
  );
}

TrackedPhoneLink.displayName = "TrackedPhoneLink";

export default TrackedPhoneLink;
