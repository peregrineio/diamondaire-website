import { Container } from "@/components/Container";
import { Skeleton, SectionHeaderSkeleton, CityCardSkeleton } from "@/components/ui/skeleton";

/**
 * Loading Component - Service Areas Page
 *
 * Shows loading skeletons while the service areas page is loading.
 */
export default function ServiceAreasLoading() {
  return (
    <div className="min-h-screen">
      {/* Hero Skeleton */}
      <section className="relative w-full py-16 md:py-20 lg:py-24 bg-gradient-to-br from-primary via-primary to-primary">
        <Container>
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
            <Skeleton className="mb-6 h-12 w-80 bg-white/20" />
            <Skeleton className="mb-10 h-6 w-96 bg-white/20" />
            <div className="flex flex-wrap justify-center gap-6">
              <Skeleton className="h-8 w-36 bg-white/20" />
              <Skeleton className="h-8 w-40 bg-white/20" />
              <Skeleton className="h-8 w-36 bg-white/20" />
            </div>
          </div>
        </Container>
      </section>

      {/* Service Areas Grid Skeleton */}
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

      {/* All Areas List Skeleton */}
      <section className="py-16 md:py-20 lg:py-24 bg-muted">
        <Container>
          <SectionHeaderSkeleton />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {[...Array(12)].map((_, i) => (
              <CityCardSkeleton key={i} />
            ))}
          </div>
        </Container>
      </section>

      {/* CTA Skeleton */}
      <section className="py-16 md:py-20 lg:py-24 bg-gradient-to-br from-primary via-primary to-primary">
        <Container>
          <div className="text-center">
            <Skeleton className="mx-auto mb-4 h-10 w-72 bg-white/20" />
            <Skeleton className="mx-auto mb-8 h-6 w-96 bg-white/20" />
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Skeleton className="h-14 w-48 bg-secondary/50" />
              <Skeleton className="h-14 w-48 bg-white/20" />
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
