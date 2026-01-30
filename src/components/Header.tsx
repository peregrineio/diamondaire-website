"use client";

import * as React from "react";
import Link from "next/link";
import { Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { CTAButton } from "@/components/CTAButton";
import { MobileMenu } from "@/components/MobileMenu";
import { TrackedPhoneLink } from "@/components/TrackedPhoneLink";
import { SITE_CONFIG, CONTACT_INFO } from "@/lib/constants/site";
import { SERVICES_DROPDOWN, SERVICE_AREAS_DROPDOWN } from "@/lib/constants/navigation";

/* =============================================================================
   DIAMOND LOGO
   ============================================================================= */

export function DiamondLogo({ className }: { className?: string }) {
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
        className="text-primary"
      />
      <path
        d="M20 8L32 20L20 32L8 20L20 8Z"
        fill="currentColor"
        className="text-secondary"
      />
      <path
        d="M20 14L26 20L20 26L14 20L20 14Z"
        fill="currentColor"
        className="text-primary"
      />
    </svg>
  );
}

/* =============================================================================
   DROPDOWN LINK COMPONENT
   ============================================================================= */

function DropdownLink({ href, label }: { href: string; label: string }) {
  return (
    <li>
      <NavigationMenuLink asChild>
        <Link
          href={href}
          className="
            block select-none rounded-lg px-4 py-2.5
            text-sm font-medium text-foreground/80
            no-underline outline-none
            transition-all duration-200
            hover:bg-primary/5 hover:text-primary
            focus:bg-primary/5 focus:text-primary
          "
        >
          {label}
        </Link>
      </NavigationMenuLink>
    </li>
  );
}

/* =============================================================================
   HEADER COMPONENT
   ============================================================================= */

export function Header() {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full",
        "transition-all duration-500 ease-out",
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-[0_1px_0_rgba(0,0,0,0.06)] border-b border-gray-100/80"
          : "bg-white"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:h-[72px] lg:px-6">
        {/* Logo */}
        <Link
          href="/"
          className="
            flex items-center gap-2.5 group
            focus:outline-none focus-visible:ring-2
            focus-visible:ring-ring focus-visible:ring-offset-2
            rounded-lg
          "
        >
          <DiamondLogo
            className="
              h-8 w-8 lg:h-9 lg:w-9
              transition-transform duration-300
              group-hover:scale-105
            "
          />
          <div className="flex flex-col">
            <span className="font-heading text-base font-bold text-primary leading-tight tracking-tight lg:text-lg">
              <span className="hidden sm:inline">{SITE_CONFIG.name}</span>
              <span className="sm:hidden">Diamond Aire</span>
            </span>
            <span className="hidden lg:block font-heading text-[10px] font-semibold uppercase tracking-[0.15em] text-muted-foreground/60">
              HVAC Experts
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex lg:items-center lg:gap-0.5">
          <NavigationMenu>
            <NavigationMenuList className="gap-0">
              {/* Home */}
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link
                    href="/"
                    className={cn(
                      navigationMenuTriggerStyle(),
                      "font-heading text-[13px] font-medium text-foreground/70 hover:text-foreground"
                    )}
                  >
                    Home
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>

              {/* About Us */}
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link
                    href="/about-us"
                    className={cn(
                      navigationMenuTriggerStyle(),
                      "font-heading text-[13px] font-medium text-foreground/70 hover:text-foreground"
                    )}
                  >
                    About
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>

              {/* Services Dropdown */}
              <NavigationMenuItem>
                <NavigationMenuTrigger
                  className="font-heading text-[13px] font-medium text-foreground/70 hover:text-foreground"
                >
                  Services
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="p-2">
                    <div className="px-4 py-2.5 mb-1">
                      <span className="font-heading text-[10px] font-semibold uppercase tracking-[0.15em] text-muted-foreground/50">
                        Our Services
                      </span>
                    </div>
                    <ul className="grid w-[240px] gap-0.5">
                      {SERVICES_DROPDOWN.map((service) => (
                        <DropdownLink
                          key={service.href}
                          href={service.href}
                          label={service.label}
                        />
                      ))}
                    </ul>
                    <div className="mt-2 pt-2 px-4 border-t border-gray-100">
                      <Link
                        href="/services"
                        className="
                          inline-flex items-center gap-1
                          font-heading text-xs font-semibold
                          text-diamond-gold hover:text-diamond-gold/80
                          transition-colors duration-200
                          py-2
                        "
                      >
                        View All Services
                      </Link>
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* Membership */}
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link
                    href="/membership"
                    className={cn(
                      navigationMenuTriggerStyle(),
                      "font-heading text-[13px] font-medium text-foreground/70 hover:text-foreground"
                    )}
                  >
                    Membership
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>

              {/* Financing */}
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link
                    href="/financing"
                    className={cn(
                      navigationMenuTriggerStyle(),
                      "font-heading text-[13px] font-medium text-foreground/70 hover:text-foreground"
                    )}
                  >
                    Financing
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>

              {/* Service Areas Dropdown */}
              <NavigationMenuItem>
                <NavigationMenuTrigger
                  className="font-heading text-[13px] font-medium text-foreground/70 hover:text-foreground"
                >
                  Areas
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="p-2">
                    <div className="px-4 py-2.5 mb-1">
                      <span className="font-heading text-[10px] font-semibold uppercase tracking-[0.15em] text-muted-foreground/50">
                        Service Areas
                      </span>
                    </div>
                    <ul className="grid w-[220px] grid-cols-2 gap-0.5">
                      {SERVICE_AREAS_DROPDOWN.map((area) => (
                        <DropdownLink
                          key={area.href}
                          href={area.href}
                          label={area.label}
                        />
                      ))}
                    </ul>
                    <div className="mt-2 pt-2 px-4 border-t border-gray-100">
                      <Link
                        href="/service-areas"
                        className="
                          inline-flex items-center gap-1
                          font-heading text-xs font-semibold
                          text-diamond-gold hover:text-diamond-gold/80
                          transition-colors duration-200
                          py-2
                        "
                      >
                        View All Areas
                      </Link>
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* Contact */}
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link
                    href="/contact"
                    className={cn(
                      navigationMenuTriggerStyle(),
                      "font-heading text-[13px] font-medium text-foreground/70 hover:text-foreground"
                    )}
                  >
                    Contact
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </nav>

        {/* Desktop CTA Area */}
        <div className="hidden items-center gap-4 lg:flex">
          {/* Divider */}
          <div className="h-8 w-px bg-gray-200" aria-hidden="true" />

          {/* Phone */}
          <TrackedPhoneLink
            location="header-desktop"
            className="
              flex items-center gap-2
              font-heading text-sm font-semibold text-foreground/70
              transition-colors duration-200
              hover:text-primary
            "
          >
            <div className="
              flex h-8 w-8 items-center justify-center
              rounded-lg bg-primary/5
              transition-colors duration-200
              group-hover:bg-primary/10
            ">
              <Phone className="h-3.5 w-3.5 text-primary" />
            </div>
            <span>{CONTACT_INFO.phone}</span>
          </TrackedPhoneLink>

          {/* Schedule CTA */}
          <CTAButton
            href="/contact"
            size="sm"
            className="
              shadow-none
              hover:shadow-[0_2px_12px_rgba(255,215,0,0.2)]
              transition-all duration-300
            "
          >
            Schedule Service
          </CTAButton>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-1.5 lg:hidden">
          {/* Phone */}
          <TrackedPhoneLink
            location="header-mobile"
            className="
              flex h-11 w-11 min-h-[44px] min-w-[44px]
              items-center justify-center rounded-xl
              text-primary
              transition-colors duration-200
              hover:bg-primary/5 active:bg-primary/10
            "
            ariaLabel="Call us"
          >
            <Phone className="h-5 w-5" />
          </TrackedPhoneLink>

          {/* Mobile Menu */}
          <MobileMenu
            isOpen={isMobileMenuOpen}
            onOpenChange={setIsMobileMenuOpen}
          />
        </div>
      </div>
    </header>
  );
}

export default Header;
