"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { Menu, Phone, X, ArrowUpRight } from "lucide-react";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CTAButton } from "@/components/CTAButton";
import { DiamondLogo } from "@/components/Header";
import { SITE_CONFIG, CONTACT_INFO } from "@/lib/constants/site";
import { SERVICES_DROPDOWN, SERVICE_AREAS_DROPDOWN } from "@/lib/constants/navigation";

/* =============================================================================
   ANIMATION VARIANTS
   ============================================================================= */

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.08,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      staggerChildren: 0.02,
      staggerDirection: -1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, x: 16 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.35,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: {
    opacity: 0,
    x: 16,
    transition: { duration: 0.15 },
  },
};

const ctaVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1],
      delay: 0.25,
    },
  },
};

/* =============================================================================
   NAV LINK COMPONENT
   ============================================================================= */

function NavLink({
  href,
  onClick,
  children,
  isSubItem = false,
}: {
  href: string;
  onClick: () => void;
  children: React.ReactNode;
  isSubItem?: boolean;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`
        group flex items-center justify-between
        min-h-[44px] py-3 rounded-lg
        transition-colors duration-200
        ${isSubItem
          ? "text-base text-foreground/60 hover:text-primary pl-1"
          : "font-heading text-[17px] font-medium text-foreground hover:text-primary"
        }
      `}
    >
      <span>{children}</span>
      {!isSubItem && (
        <ArrowUpRight
          className="
            w-4 h-4 text-muted-foreground/20
            transition-all duration-200
            group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5
          "
          aria-hidden="true"
        />
      )}
    </Link>
  );
}

/* =============================================================================
   MOBILE MENU COMPONENT
   ============================================================================= */

export interface MobileMenuProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export function MobileMenu({ isOpen, onOpenChange }: MobileMenuProps) {
  const handleNavigate = () => {
    onOpenChange(false);
  };

  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetTrigger asChild>
        <button
          className="
            flex h-11 w-11 min-h-[44px] min-w-[44px]
            items-center justify-center rounded-xl
            text-primary
            transition-colors duration-200
            hover:bg-primary/5 active:bg-primary/10
          "
          aria-label="Open navigation menu"
        >
          <Menu className="h-6 w-6" strokeWidth={1.8} />
        </button>
      </SheetTrigger>

      <SheetContent
        side="right"
        className="w-[320px] overflow-y-auto sm:w-[360px] border-l border-gray-100 p-0"
        showCloseButton={false}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <Link
            href="/"
            onClick={handleNavigate}
            className="flex items-center gap-2.5"
          >
            <DiamondLogo className="h-7 w-7" />
            <div className="flex flex-col">
              <span className="font-heading text-sm font-bold text-primary leading-tight">
                {SITE_CONFIG.name}
              </span>
              <span className="font-heading text-[9px] font-semibold uppercase tracking-[0.15em] text-muted-foreground/50">
                HVAC Experts
              </span>
            </div>
          </Link>
          <SheetClose asChild>
            <button
              className="
                flex h-10 w-10 min-h-[44px] min-w-[44px]
                items-center justify-center rounded-xl
                text-muted-foreground
                transition-colors duration-200
                hover:bg-gray-100 hover:text-foreground
              "
              aria-label="Close navigation menu"
            >
              <X className="h-5 w-5" strokeWidth={1.8} />
            </button>
          </SheetClose>
        </div>

        <SheetTitle className="sr-only">Navigation Menu</SheetTitle>

        {/* Navigation */}
        <AnimatePresence mode="wait">
          {isOpen && (
            <motion.nav
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="flex flex-col px-5 py-5"
            >
              {/* Home */}
              <motion.div variants={itemVariants}>
                <NavLink href="/" onClick={handleNavigate}>Home</NavLink>
              </motion.div>

              {/* About */}
              <motion.div variants={itemVariants}>
                <NavLink href="/about-us" onClick={handleNavigate}>About Us</NavLink>
              </motion.div>

              {/* Services Accordion */}
              <motion.div variants={itemVariants}>
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="services" className="border-b-0">
                    <AccordionTrigger className="
                      min-h-[44px] py-3
                      font-heading text-[17px] font-medium text-foreground
                      hover:no-underline hover:text-primary
                    ">
                      Services
                    </AccordionTrigger>
                    <AccordionContent>
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.2 }}
                        className="
                          ml-1 flex flex-col gap-0.5
                          border-l-2 border-diamond-gold/20 pl-4
                          pb-2
                        "
                      >
                        {SERVICES_DROPDOWN.map((service, index) => (
                          <motion.div
                            key={service.href}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.04 }}
                          >
                            <NavLink href={service.href} onClick={handleNavigate} isSubItem>
                              {service.label}
                            </NavLink>
                          </motion.div>
                        ))}
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.25 }}
                        >
                          <Link
                            href="/services"
                            onClick={handleNavigate}
                            className="
                              inline-flex items-center gap-1
                              mt-1 py-2
                              font-heading text-xs font-semibold
                              text-diamond-gold hover:text-diamond-gold/80
                              transition-colors duration-200
                            "
                          >
                            View All Services
                          </Link>
                        </motion.div>
                      </motion.div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </motion.div>

              {/* Membership */}
              <motion.div variants={itemVariants}>
                <NavLink href="/membership" onClick={handleNavigate}>Membership</NavLink>
              </motion.div>

              {/* Financing */}
              <motion.div variants={itemVariants}>
                <NavLink href="/financing" onClick={handleNavigate}>Financing</NavLink>
              </motion.div>

              {/* Service Areas Accordion */}
              <motion.div variants={itemVariants}>
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="service-areas" className="border-b-0">
                    <AccordionTrigger className="
                      min-h-[44px] py-3
                      font-heading text-[17px] font-medium text-foreground
                      hover:no-underline hover:text-primary
                    ">
                      Service Areas
                    </AccordionTrigger>
                    <AccordionContent>
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.2 }}
                        className="
                          ml-1 flex flex-col gap-0.5
                          border-l-2 border-diamond-gold/20 pl-4
                          pb-2
                        "
                      >
                        {SERVICE_AREAS_DROPDOWN.map((area, index) => (
                          <motion.div
                            key={area.href}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.04 }}
                          >
                            <NavLink href={area.href} onClick={handleNavigate} isSubItem>
                              {area.label}
                            </NavLink>
                          </motion.div>
                        ))}
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.35 }}
                        >
                          <Link
                            href="/service-areas"
                            onClick={handleNavigate}
                            className="
                              inline-flex items-center gap-1
                              mt-1 py-2
                              font-heading text-xs font-semibold
                              text-diamond-gold hover:text-diamond-gold/80
                              transition-colors duration-200
                            "
                          >
                            View All Areas
                          </Link>
                        </motion.div>
                      </motion.div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </motion.div>

              {/* Contact */}
              <motion.div variants={itemVariants}>
                <NavLink href="/contact" onClick={handleNavigate}>Contact Us</NavLink>
              </motion.div>

              {/* CTA Section */}
              <motion.div
                variants={ctaVariants}
                className="mt-6 flex flex-col gap-3 pt-6 border-t border-gray-100"
              >
                <CTAButton
                  variant="phone"
                  phoneNumber={CONTACT_INFO.phone}
                  className="w-full justify-center"
                >
                  <Phone className="mr-2 h-4 w-4" />
                  {CONTACT_INFO.phone}
                </CTAButton>
                <CTAButton
                  href="/contact"
                  onClick={handleNavigate}
                  className="
                    w-full justify-center
                    shadow-none
                    hover:shadow-[0_2px_12px_rgba(255,215,0,0.2)]
                  "
                >
                  Schedule Service
                </CTAButton>
              </motion.div>

              {/* Footer Info */}
              <motion.div
                variants={ctaVariants}
                className="mt-6 pt-5 border-t border-gray-100"
              >
                <p className="font-body text-xs text-muted-foreground/50 leading-relaxed">
                  Serving Cypress, TX and surrounding areas since 1993.
                  <br />
                  Licensed &amp; Insured.
                </p>
              </motion.div>
            </motion.nav>
          )}
        </AnimatePresence>
      </SheetContent>
    </Sheet>
  );
}

export function MobileMenuTrigger({
  onClick,
  className,
}: {
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`
        flex h-11 w-11 min-h-[44px] min-w-[44px]
        items-center justify-center rounded-xl
        text-primary
        transition-colors duration-200
        hover:bg-primary/5 active:bg-primary/10
        ${className || ""}
      `}
      aria-label="Open navigation menu"
    >
      <Menu className="h-6 w-6" strokeWidth={1.8} />
    </button>
  );
}

export default MobileMenu;
