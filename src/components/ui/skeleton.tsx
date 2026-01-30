import { cn } from "@/lib/utils";

/* =============================================================================
   SKELETON COMPONENT

   Animated loading placeholder for content that is still loading.
   Used to provide visual feedback while data or components are being fetched.
   ============================================================================= */

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Animation variant */
  variant?: "pulse" | "shimmer";
}

/**
 * Skeleton Component
 *
 * A loading placeholder that shows an animated effect while content loads.
 *
 * @example
 * // Basic usage
 * <Skeleton className="h-4 w-[250px]" />
 *
 * @example
 * // Card skeleton
 * <div className="space-y-2">
 *   <Skeleton className="h-[200px] w-full rounded-xl" />
 *   <Skeleton className="h-4 w-3/4" />
 *   <Skeleton className="h-4 w-1/2" />
 * </div>
 */
function Skeleton({
  className,
  variant = "pulse",
  ...props
}: SkeletonProps) {
  return (
    <div
      className={cn(
        "rounded-md bg-muted",
        variant === "pulse" && "animate-pulse",
        variant === "shimmer" &&
          "relative overflow-hidden before:absolute before:inset-0 before:-translate-x-full before:animate-[shimmer_2s_infinite] before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent",
        className
      )}
      {...props}
    />
  );
}

/* =============================================================================
   SKELETON VARIANTS - Pre-built loading states for common patterns
   ============================================================================= */

/**
 * Card Skeleton - Loading state for service cards
 */
function CardSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn("rounded-xl border border-border bg-white p-6", className)}>
      <Skeleton className="mx-auto mb-6 h-16 w-16 rounded-full" />
      <Skeleton className="mx-auto mb-3 h-6 w-3/4" />
      <Skeleton className="mx-auto mb-2 h-4 w-full" />
      <Skeleton className="mx-auto mb-2 h-4 w-5/6" />
      <Skeleton className="mx-auto h-4 w-2/3" />
    </div>
  );
}

/**
 * Review Card Skeleton - Loading state for testimonial cards
 */
function ReviewCardSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn("rounded-xl border-0 bg-white p-6 shadow-md", className)}>
      <div className="mb-4 flex items-start justify-between">
        <Skeleton className="h-12 w-12 rounded-full" />
        <div className="flex gap-1">
          {[...Array(5)].map((_, i) => (
            <Skeleton key={i} className="h-4 w-4" />
          ))}
        </div>
      </div>
      <Skeleton className="mb-2 h-4 w-full" />
      <Skeleton className="mb-2 h-4 w-full" />
      <Skeleton className="mb-4 h-4 w-3/4" />
      <div className="flex items-center justify-between border-t border-gray-100 pt-4">
        <Skeleton className="h-5 w-24" />
        <Skeleton className="h-6 w-24 rounded-full" />
      </div>
    </div>
  );
}

/**
 * Section Header Skeleton - Loading state for section titles
 */
function SectionHeaderSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn("mb-12 text-center", className)}>
      <Skeleton className="mx-auto mb-4 h-10 w-64" />
      <Skeleton className="mx-auto h-6 w-96 max-w-full" />
    </div>
  );
}

/**
 * Form Skeleton - Loading state for contact form
 */
function FormSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn("rounded-xl bg-white p-6 shadow-lg", className)}>
      <Skeleton className="mb-6 h-8 w-48" />
      <Skeleton className="mb-6 h-4 w-64" />
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
        </div>
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-12 w-full" />
      </div>
    </div>
  );
}

/**
 * City Card Skeleton - Loading state for service area cards
 */
function CityCardSkeleton({
  className,
  isFeatured = false
}: {
  className?: string;
  isFeatured?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-xl border border-border bg-white",
        isFeatured ? "p-8" : "p-6",
        className
      )}
    >
      <Skeleton
        className={cn(
          "mb-4 rounded-full",
          isFeatured ? "h-14 w-14" : "h-10 w-10"
        )}
      />
      <Skeleton
        className={cn(
          "mb-2",
          isFeatured ? "h-8 w-48" : "h-6 w-32"
        )}
      />
      {isFeatured && <Skeleton className="mb-4 h-4 w-64" />}
      <Skeleton className={cn(isFeatured ? "h-5 w-28" : "h-4 w-24")} />
    </div>
  );
}

export {
  Skeleton,
  CardSkeleton,
  ReviewCardSkeleton,
  SectionHeaderSkeleton,
  FormSkeleton,
  CityCardSkeleton,
};
