"use client";

import * as React from "react";
import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { Phone, ArrowRight, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { trackPhoneClick, trackScheduleClick } from "@/lib/analytics";

const ctaButtonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-heading font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        /** Gold background - primary call to action */
        primary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/90 hover:shadow-lg active:scale-[0.98] active:bg-secondary/80",
        /** Blue background - secondary call to action */
        secondary:
          "bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-lg active:scale-[0.98] active:bg-primary/80",
        /** Outlined button */
        outline:
          "border-2 border-primary text-primary bg-transparent hover:bg-primary hover:text-primary-foreground active:scale-[0.98]",
        /** Outlined on dark backgrounds */
        outlineLight:
          "border-2 border-white text-white bg-transparent hover:bg-white hover:text-primary active:scale-[0.98]",
        /** Ghost button - subtle hover effect */
        ghost:
          "text-primary hover:bg-primary/10 active:scale-[0.98]",
        /** Link style button */
        link:
          "text-primary underline-offset-4 hover:underline p-0 h-auto min-h-0",
        /** Phone CTA with icon */
        phone:
          "bg-secondary text-secondary-foreground hover:bg-secondary/90 hover:shadow-lg active:scale-[0.98] active:bg-secondary/80",
      },
      size: {
        // Mobile-optimized: all sizes meet 44px minimum touch target
        sm: "min-h-[44px] h-11 px-4 text-sm",
        default: "min-h-[44px] h-12 px-6 text-base",
        lg: "min-h-[48px] h-14 px-8 text-lg",
        xl: "min-h-[52px] h-16 px-10 text-xl",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface CTAButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof ctaButtonVariants> {
  /** URL for link buttons - converts button to Next.js Link */
  href?: string;
  /** Phone number - creates tel: link (works with any variant) */
  phoneNumber?: string;
  /** Show phone icon (auto-enabled for phone variant) */
  showPhone?: boolean;
  /** Show arrow icon */
  showArrow?: boolean;
  /** Arrow style */
  arrowStyle?: "arrow" | "chevron";
  /** Open link in new tab */
  external?: boolean;
  /** Location on page for analytics tracking */
  trackingLocation?: string;
}

/**
 * CTAButton Component
 *
 * A versatile call-to-action button with multiple variants.
 * Extends the base ShadCN Button with Diamond Aire branding.
 *
 * @example
 * // Primary gold CTA button
 * <CTAButton>Get Free Quote</CTAButton>
 *
 * @example
 * // Phone button with number
 * <CTAButton variant="phone" phoneNumber="832-613-6616">
 *   Call Now
 * </CTAButton>
 *
 * @example
 * // Link button with arrow
 * <CTAButton href="/services" showArrow>
 *   Our Services
 * </CTAButton>
 *
 * @example
 * // Secondary button (blue)
 * <CTAButton variant="secondary" size="lg">
 *   Schedule Service
 * </CTAButton>
 *
 * @example
 * // Outlined button
 * <CTAButton variant="outline">
 *   Learn More
 * </CTAButton>
 */
const CTAButton = React.forwardRef<HTMLButtonElement, CTAButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "default",
      href,
      phoneNumber,
      showPhone,
      showArrow = false,
      arrowStyle = "arrow",
      external = false,
      trackingLocation,
      children,
      ...props
    },
    ref
  ) => {
    // Arrow icon based on style preference
    const ArrowIcon = arrowStyle === "chevron" ? ChevronRight : ArrowRight;

    // Show phone icon if explicitly enabled or if using phone variant
    const displayPhoneIcon = showPhone || variant === "phone";

    // Content with optional icons
    const buttonContent = (
      <>
        {displayPhoneIcon && <Phone className="h-5 w-5" />}
        {children}
        {showArrow && (
          <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        )}
      </>
    );

    // Phone number provided - render as tel: link (works with any variant)
    if (phoneNumber) {
      const handlePhoneClick = () => {
        trackPhoneClick(phoneNumber, trackingLocation);
      };

      return (
        <a
          href={`tel:${phoneNumber.replace(/[^0-9]/g, "")}`}
          className={cn(
            ctaButtonVariants({ variant, size }),
            "group",
            className
          )}
          onClick={handlePhoneClick}
        >
          {buttonContent}
        </a>
      );
    }

    // Link variant - render as Next.js Link
    if (href) {
      const linkProps = external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {};

      // Track schedule/CTA clicks for important pages
      const handleLinkClick = () => {
        const buttonText = typeof children === "string" ? children : "CTA Button";
        // Track clicks to contact page or scheduling-related links
        if (
          href === "/contact" ||
          href.includes("schedule") ||
          buttonText.toLowerCase().includes("schedule") ||
          buttonText.toLowerCase().includes("quote")
        ) {
          trackScheduleClick(buttonText, href, trackingLocation);
        }
      };

      return (
        <Link
          href={href}
          className={cn(
            ctaButtonVariants({ variant, size }),
            "group",
            className
          )}
          onClick={handleLinkClick}
          {...linkProps}
        >
          {buttonContent}
        </Link>
      );
    }

    // Default - render as button
    return (
      <button
        ref={ref}
        className={cn(
          ctaButtonVariants({ variant, size }),
          "group",
          className
        )}
        {...props}
      >
        {buttonContent}
      </button>
    );
  }
);
CTAButton.displayName = "CTAButton";

export { CTAButton, ctaButtonVariants };
