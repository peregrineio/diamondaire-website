import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import {
  Star,
  Shield,
  Clock,
  Award,
  CheckCircle,
  ThumbsUp,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const trustBadgeVariants = cva(
  "inline-flex items-center gap-2 font-body",
  {
    variants: {
      variant: {
        /** Rating display (e.g., 5-star rating) */
        rating: "text-foreground",
        /** Years of experience badge */
        experience: "text-foreground",
        /** Licensed/certified badge */
        licensed: "text-foreground",
        /** General trust badge */
        default: "text-foreground",
      },
      size: {
        sm: "text-sm",
        default: "text-base",
        lg: "text-lg",
      },
      appearance: {
        /** Simple inline display */
        inline: "",
        /** Pill-shaped badge with background */
        pill: "bg-muted px-4 py-2 rounded-full",
        /** Card-style with border */
        card: "bg-white border border-border px-4 py-3 rounded-lg shadow-sm",
        /** Outlined pill */
        outlined: "border border-border px-4 py-2 rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      appearance: "inline",
    },
  }
);

// Icon mapping for different badge types
const iconMap: Record<string, LucideIcon> = {
  star: Star,
  shield: Shield,
  clock: Clock,
  award: Award,
  check: CheckCircle,
  thumbsUp: ThumbsUp,
  users: Users,
  zap: Zap,
};

export interface TrustBadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof trustBadgeVariants> {
  /** Icon to display (name from iconMap or custom LucideIcon) */
  icon?: keyof typeof iconMap | LucideIcon;
  /** Icon color - defaults to gold */
  iconColor?: "gold" | "blue" | "green" | "current";
  /** Main text content */
  label: string;
  /** Optional secondary text (e.g., "Google Reviews") */
  sublabel?: string;
  /** Rating value (1-5) for rating variant */
  rating?: number;
  /** Show stars for rating */
  showStars?: boolean;
}

/**
 * TrustBadge Component
 *
 * Displays trust signals like ratings, certifications, and experience.
 *
 * @example
 * // 5-star rating badge
 * <TrustBadge
 *   variant="rating"
 *   icon="star"
 *   label="4.9"
 *   sublabel="Google Reviews"
 *   rating={5}
 *   showStars
 * />
 *
 * @example
 * // Years of experience
 * <TrustBadge
 *   variant="experience"
 *   icon="clock"
 *   label="20+ Years Experience"
 * />
 *
 * @example
 * // Licensed badge
 * <TrustBadge
 *   variant="licensed"
 *   icon="shield"
 *   label="Licensed & Insured"
 *   appearance="pill"
 * />
 *
 * @example
 * // Card-style badge
 * <TrustBadge
 *   icon="award"
 *   label="Best HVAC Company 2024"
 *   sublabel="Houston Business Awards"
 *   appearance="card"
 * />
 */
const TrustBadge = React.forwardRef<HTMLDivElement, TrustBadgeProps>(
  (
    {
      className,
      variant = "default",
      size = "default",
      appearance = "inline",
      icon,
      iconColor = "gold",
      label,
      sublabel,
      rating,
      showStars = false,
      ...props
    },
    ref
  ) => {
    // Get the icon component
    const IconComponent = typeof icon === "string" ? iconMap[icon] : icon;

    // Icon color classes
    const iconColorClass = {
      gold: "text-secondary",
      blue: "text-primary",
      green: "text-green-600",
      current: "text-current",
    }[iconColor];

    // Icon size based on badge size
    const iconSize = {
      sm: "h-4 w-4",
      default: "h-5 w-5",
      lg: "h-6 w-6",
    }[size || "default"];

    // Star size for ratings
    const starSize = {
      sm: "h-3 w-3",
      default: "h-4 w-4",
      lg: "h-5 w-5",
    }[size || "default"];

    return (
      <div
        ref={ref}
        className={cn(trustBadgeVariants({ variant, size, appearance }), className)}
        {...props}
      >
        {/* Icon */}
        {IconComponent && (
          <IconComponent className={cn(iconSize, iconColorClass)} />
        )}

        {/* Content */}
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5">
            {/* Main label */}
            <span className="font-semibold">{label}</span>

            {/* Star rating display */}
            {showStars && rating && (
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      starSize,
                      i < rating
                        ? "fill-secondary text-secondary"
                        : "fill-muted text-muted"
                    )}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Sublabel */}
          {sublabel && (
            <span className="text-sm text-muted-foreground">{sublabel}</span>
          )}
        </div>
      </div>
    );
  }
);
TrustBadge.displayName = "TrustBadge";

/**
 * TrustBadgeGroup Component
 *
 * A flex container for multiple trust badges.
 *
 * @example
 * <TrustBadgeGroup>
 *   <TrustBadge icon="star" label="4.9" sublabel="Rating" />
 *   <TrustBadge icon="clock" label="20+ Years" />
 *   <TrustBadge icon="shield" label="Licensed" />
 * </TrustBadgeGroup>
 */
const TrustBadgeGroup = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    /** Direction of badges */
    direction?: "row" | "column";
    /** Gap between badges */
    gap?: "sm" | "default" | "lg";
  }
>(({ className, direction = "row", gap = "default", children, ...props }, ref) => {
  const gapClass = {
    sm: "gap-3",
    default: "gap-4 md:gap-6",
    lg: "gap-6 md:gap-8",
  }[gap];

  return (
    <div
      ref={ref}
      className={cn(
        "flex flex-wrap items-center",
        direction === "column" && "flex-col items-start",
        gapClass,
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
});
TrustBadgeGroup.displayName = "TrustBadgeGroup";

export { TrustBadge, TrustBadgeGroup, trustBadgeVariants };
