import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Container, type ContainerProps } from "./Container";

const sectionVariants = cva("w-full", {
  variants: {
    background: {
      white: "bg-white",
      muted: "bg-muted",
      primary: "bg-primary text-primary-foreground",
      secondary: "bg-secondary text-secondary-foreground",
      gradient: "bg-gradient-to-br from-primary to-diamond-dark-blue text-white",
      transparent: "bg-transparent",
    },
    padding: {
      none: "py-0",
      sm: "py-8 md:py-12",
      default: "py-12 md:py-16 lg:py-24",
      lg: "py-16 md:py-24 lg:py-32",
      xl: "py-24 md:py-32 lg:py-48",
    },
  },
  defaultVariants: {
    background: "white",
    padding: "default",
  },
});

export interface SectionProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof sectionVariants> {
  /** Whether to include a Container wrapper */
  container?: boolean;
  /** Props to pass to the Container if container is true */
  containerProps?: Omit<ContainerProps, "children">;
}

/**
 * Section Component
 *
 * A reusable section wrapper with background color variants
 * and consistent vertical padding.
 *
 * @example
 * // Basic section with container
 * <Section container>
 *   <H2>Section Title</H2>
 *   <Paragraph>Section content</Paragraph>
 * </Section>
 *
 * @example
 * // Muted background section
 * <Section background="muted" container>
 *   <H2>Features</H2>
 * </Section>
 *
 * @example
 * // Primary background with large padding
 * <Section background="primary" padding="lg" container>
 *   <H2 color="white">Call to Action</H2>
 * </Section>
 *
 * @example
 * // Section without container (full width content)
 * <Section background="gradient">
 *   <div className="custom-layout">...</div>
 * </Section>
 */
const Section = React.forwardRef<HTMLElement, SectionProps>(
  (
    {
      className,
      background,
      padding,
      container = false,
      containerProps,
      children,
      ...props
    },
    ref
  ) => {
    const content = container ? (
      <Container {...containerProps}>{children}</Container>
    ) : (
      children
    );

    return (
      <section
        ref={ref}
        className={cn(sectionVariants({ background, padding }), className)}
        {...props}
      >
        {content}
      </section>
    );
  }
);
Section.displayName = "Section";

export { Section, sectionVariants };
