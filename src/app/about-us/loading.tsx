import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { Skeleton, SectionHeaderSkeleton, CardSkeleton } from "@/components/ui/skeleton";

/**
 * Loading Component - About Us Page
 *
 * Shows loading skeletons while the about page is loading.
 */
export default function AboutLoading() {
  return (
    <div className="min-h-screen">
      {/* Hero Skeleton */}
      <section className="relative w-full py-16 md:py-20 lg:py-28 bg-gradient-to-br from-primary via-primary to-primary">
        <Container>
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
            <Skeleton className="mb-6 h-14 w-full max-w-lg bg-white/20" />
            <Skeleton className="mb-10 h-8 w-80 bg-white/20" />
            <div className="flex flex-wrap justify-center gap-6">
              <Skeleton className="h-8 w-36 bg-white/20" />
              <Skeleton className="h-8 w-44 bg-white/20" />
              <Skeleton className="h-8 w-40 bg-white/20" />
            </div>
          </div>
        </Container>
      </section>

      {/* Our Story Section Skeleton */}
      <Section background="white" padding="lg">
        <Container>
          <div className="max-w-4xl mx-auto">
            <SectionHeaderSkeleton />
            <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
              {/* Image Skeleton */}
              <Skeleton className="aspect-square md:aspect-[4/5] rounded-2xl" />
              {/* Text Skeleton */}
              <div className="space-y-6">
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                {/* Mission Box Skeleton */}
                <div className="bg-muted rounded-xl p-6 border-l-4 border-secondary">
                  <Skeleton className="mb-2 h-6 w-32" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Why Choose Us Section Skeleton */}
      <Section background="muted" padding="lg">
        <Container>
          <SectionHeaderSkeleton />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <CardSkeleton key={i} />
            ))}
          </div>
        </Container>
      </Section>

      {/* Our Process Section Skeleton */}
      <Section background="white" padding="lg">
        <Container>
          <SectionHeaderSkeleton />
          <div className="relative max-w-4xl mx-auto space-y-8 md:space-y-12">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex flex-col md:flex-row items-center md:py-4">
                <div className="w-full md:w-5/12">
                  <div className="bg-white border border-border rounded-xl p-6">
                    <Skeleton className="mb-3 h-4 w-16" />
                    <Skeleton className="mb-2 h-6 w-40" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                  </div>
                </div>
                <div className="hidden md:block w-2/12" />
                <div className="hidden md:block w-5/12" />
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Brands Section Skeleton */}
      <Section background="muted" padding="lg">
        <Container>
          <SectionHeaderSkeleton />
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4 md:gap-6">
            {[...Array(8)].map((_, i) => (
              <Skeleton key={i} className="h-20 rounded-xl" />
            ))}
          </div>
        </Container>
      </Section>

      {/* CTA Skeleton */}
      <Section background="white" padding="lg">
        <Container>
          <Skeleton className="h-96 w-full rounded-2xl" />
        </Container>
      </Section>
    </div>
  );
}
