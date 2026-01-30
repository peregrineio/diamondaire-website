import { Container } from "@/components/Container";
import { Skeleton, FormSkeleton } from "@/components/ui/skeleton";

/**
 * Loading Component - Contact Page
 *
 * Shows loading skeletons while the contact page is loading.
 */
export default function ContactLoading() {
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

      {/* Main Content Skeleton */}
      <section className="py-16 md:py-20 lg:py-24 bg-background">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form Column */}
            <FormSkeleton />

            {/* Contact Info Column */}
            <div className="space-y-6">
              <Skeleton className="h-10 w-48" />
              <div className="space-y-4">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 rounded-lg bg-muted">
                    <Skeleton className="h-12 w-12 rounded-full flex-shrink-0" />
                    <div className="flex-1">
                      <Skeleton className="mb-2 h-4 w-20" />
                      <Skeleton className="h-5 w-40" />
                    </div>
                  </div>
                ))}
              </div>
              {/* Map Skeleton */}
              <Skeleton className="h-64 w-full rounded-xl" />
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
