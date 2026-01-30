import { Container } from "@/components/Container";
import { Skeleton, CardSkeleton, SectionHeaderSkeleton } from "@/components/ui/skeleton";

/**
 * Loading Component - Services Page
 *
 * Shows loading skeletons while the services page is loading.
 */
export default function ServicesLoading() {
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

      {/* Services Grid Skeleton */}
      <section className="py-16 md:py-20 lg:py-24 bg-muted">
        <Container>
          <SectionHeaderSkeleton />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[...Array(8)].map((_, i) => (
              <CardSkeleton key={i} />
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
