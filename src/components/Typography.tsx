import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/* =============================================================================
   HEADING COMPONENTS
   Using Poppins font for all headings
   ============================================================================= */

const headingVariants = cva("font-heading font-bold tracking-tight text-foreground", {
  variants: {
    textColor: {
      default: "text-foreground",
      primary: "text-primary",
      muted: "text-muted-foreground",
      white: "text-white",
    },
  },
  defaultVariants: {
    textColor: "default",
  },
});

export interface HeadingProps
  extends React.HTMLAttributes<HTMLHeadingElement>,
    VariantProps<typeof headingVariants> {
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
}

/**
 * H1 Component
 * Primary page headings - 48px/56px line height
 */
const H1 = React.forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ className, textColor, children, ...props }, ref) => {
    return (
      <h1
        ref={ref}
        className={cn(
          headingVariants({ textColor }),
          "text-4xl md:text-5xl lg:text-6xl leading-tight",
          className
        )}
        {...props}
      >
        {children}
      </h1>
    );
  }
);
H1.displayName = "H1";

/**
 * H2 Component
 * Section headings - 36px/44px line height
 */
const H2 = React.forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ className, textColor, children, ...props }, ref) => {
    return (
      <h2
        ref={ref}
        className={cn(
          headingVariants({ textColor }),
          "text-3xl md:text-4xl lg:text-5xl leading-tight",
          className
        )}
        {...props}
      >
        {children}
      </h2>
    );
  }
);
H2.displayName = "H2";

/**
 * H3 Component
 * Subsection headings - 30px/38px line height
 */
const H3 = React.forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ className, textColor, children, ...props }, ref) => {
    return (
      <h3
        ref={ref}
        className={cn(
          headingVariants({ textColor }),
          "text-2xl md:text-3xl leading-snug",
          className
        )}
        {...props}
      >
        {children}
      </h3>
    );
  }
);
H3.displayName = "H3";

/**
 * H4 Component
 * Card/Component headings - 24px/32px line height
 */
const H4 = React.forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ className, textColor, children, ...props }, ref) => {
    return (
      <h4
        ref={ref}
        className={cn(
          headingVariants({ textColor }),
          "text-xl md:text-2xl leading-snug font-semibold",
          className
        )}
        {...props}
      >
        {children}
      </h4>
    );
  }
);
H4.displayName = "H4";

/* =============================================================================
   PARAGRAPH COMPONENT
   Using Inter font for body text
   ============================================================================= */

const paragraphVariants = cva("font-body", {
  variants: {
    size: {
      sm: "text-sm leading-relaxed",
      default: "text-base leading-relaxed",
      lg: "text-lg leading-relaxed",
      xl: "text-xl leading-relaxed",
    },
    textColor: {
      default: "text-foreground",
      muted: "text-muted-foreground",
      primary: "text-primary",
      white: "text-white",
    },
    weight: {
      normal: "font-normal",
      medium: "font-medium",
      semibold: "font-semibold",
    },
  },
  defaultVariants: {
    size: "default",
    textColor: "default",
    weight: "normal",
  },
});

export interface ParagraphProps
  extends React.HTMLAttributes<HTMLParagraphElement>,
    VariantProps<typeof paragraphVariants> {}

/**
 * Paragraph Component
 * Body text with configurable size, color, and weight
 */
const Paragraph = React.forwardRef<HTMLParagraphElement, ParagraphProps>(
  ({ className, size, textColor, weight, children, ...props }, ref) => {
    return (
      <p
        ref={ref}
        className={cn(paragraphVariants({ size, textColor, weight }), className)}
        {...props}
      >
        {children}
      </p>
    );
  }
);
Paragraph.displayName = "Paragraph";

/* =============================================================================
   ADDITIONAL TEXT COMPONENTS
   ============================================================================= */

/**
 * Lead Component
 * For introductory text that should stand out
 */
const Lead = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, children, ...props }, ref) => {
  return (
    <p
      ref={ref}
      className={cn(
        "font-body text-xl md:text-2xl text-muted-foreground leading-relaxed",
        className
      )}
      {...props}
    >
      {children}
    </p>
  );
});
Lead.displayName = "Lead";

/**
 * Small Component
 * For fine print and secondary information
 */
const Small = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(({ className, children, ...props }, ref) => {
  return (
    <span
      ref={ref}
      className={cn("font-body text-sm text-muted-foreground", className)}
      {...props}
    >
      {children}
    </span>
  );
});
Small.displayName = "Small";

/**
 * Label Component
 * For form labels and small headings
 */
const Label = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(({ className, children, ...props }, ref) => {
  return (
    <span
      ref={ref}
      className={cn(
        "font-heading text-sm font-semibold uppercase tracking-wider text-muted-foreground",
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
});
Label.displayName = "Label";

export { H1, H2, H3, H4, Paragraph, Lead, Small, Label, headingVariants, paragraphVariants };
