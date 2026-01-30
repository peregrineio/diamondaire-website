import { Container } from "@/components/Container";
import {
  Skeleton,
  CardSkeleton,
  ReviewCardSkeleton,
  SectionHeaderSkeleton,
  CityCardSkeleton,
} from "@/components/ui/skeleton";

/**
 * Loading Component - Homepage
 *
 * Shows loading skeletons while the homepage content is loading.
 * This provides immediate visual feedback and reduces perceived load time.
 */
export default function Loading() {
  return (
    <div className="flex flex-col">
      {/* Hero Section Skeleton */}
      <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary via-primary to-primary">
        <Container className="relative z-10 py-20 md:py-24 lg:py-32">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
            {/* Headline Skeleton */}
            <Skeleton className="mb-6 h-14 w-full max-w-2xl bg-white/20" />
            {/* Subheadline Skeleton */}
            <Skeleton className="mb-10 h-8 w-full max-w-xl bg-white/20" />
            {/* Trust Badges Skeleton */}
            <div className="mb-12 flex flex-wrap justify-center gap-6">
              <Skeleton className="h-8 w-40 bg-white/20" />
              <Skeleton className="h-8 w-44 bg-white/20" />
              <Skeleton className="h-8 w-36 bg-white/20" />
            </div>
            {/* CTA Buttons Skeleton */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 w-full sm:w-auto">
              <Skeleton className="h-14 w-full sm:w-48 bg-secondary/50" />
              <Skeleton className="h-14 w-full sm:w-48 bg-white/20" />
            </div>
          </div>
        </Container>
      </section>

      {/* Value Props Section Skeleton */}
      <section className="py-16 md:py-20 lg:py-24 bg-background">
        <Container>
          <SectionHeaderSkeleton />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="text-center p-8 rounded-xl bg-white border border-border"
              >
                <Skeleton className="mx-auto mb-6 h-20 w-20 rounded-2xl" />
                <Skeleton className="mx-auto mb-4 h-7 w-48" />
                <Skeleton className="mx-auto mb-2 h-4 w-full" />
                <Skeleton className="mx-auto h-4 w-4/5" />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Services Section Skeleton */}
      <section className="py-16 md:py-20 lg:py-24 bg-muted">
        <Container>
          <SectionHeaderSkeleton />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[...Array(4)].map((_, i) => (
              <CardSkeleton key={i} />
            ))}
          </div>
        </Container>
      </section>

      {/* Membership CTA Skeleton */}
      <section className="py-16 md:py-20 lg:py-24 bg-gradient-to-br from-primary via-primary to-primary">
        <Container>
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            <div className="flex-1">
              <Skeleton className="mb-4 h-6 w-24 bg-white/20 rounded-full" />
              <Skeleton className="mb-4 h-12 w-full max-w-md bg-white/20" />
              <Skeleton className="mb-6 h-6 w-full max-w-sm bg-white/20" />
              <div className="space-y-3 mb-8">
                {[...Array(4)].map((_, i) => (
                  <Skeleton key={i} className="h-5 w-64 bg-white/20" />
                ))}
              </div>
              <Skeleton className="h-14 w-48 bg-secondary/50" />
            </div>
            <div className="flex-1">
              <Skeleton className="h-80 w-full rounded-2xl bg-white/10" />
            </div>
          </div>
        </Container>
      </section>

      {/* Reviews Section Skeleton */}
      <section className="py-16 md:py-20 lg:py-24 bg-background">
        <Container>
          <div className="mb-12 text-center">
            <Skeleton className="mx-auto mb-6 h-10 w-64 rounded-full" />
            <Skeleton className="mx-auto mb-4 h-10 w-80" />
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[...Array(4)].map((_, i) => (
              <ReviewCardSkeleton key={i} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Skeleton className="mx-auto h-6 w-48" />
          </div>
        </Container>
      </section>

      {/* Service Areas Section Skeleton */}
      <section className="py-16 md:py-20 lg:py-24 bg-background">
        <Container>
          <SectionHeaderSkeleton />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Map Skeleton */}
            <Skeleton className="h-[400px] w-full rounded-xl" />
            {/* Cities Grid Skeleton */}
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <CityCardSkeleton isFeatured />
              </div>
              {[...Array(6)].map((_, i) => (
                <CityCardSkeleton key={i} />
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Contact Section Skeleton */}
      <section className="py-16 md:py-20 lg:py-24 bg-[#F5F5F5]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Form Skeleton */}
            <Skeleton className="h-[500px] w-full rounded-xl" />
            {/* Info Skeleton */}
            <div className="space-y-6">
              <Skeleton className="h-10 w-64" />
              <Skeleton className="h-6 w-80" />
              <div className="space-y-4">
                {[...Array(4)].map((_, i) => (
                  <Skeleton key={i} className="h-20 w-full rounded-lg" />
                ))}
              </div>
              <Skeleton className="h-40 w-full rounded-xl" />
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
