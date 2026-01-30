"use client";

import * as React from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { Star, ExternalLink, Quote } from "lucide-react";
import { Container } from "@/components/Container";
import { cn } from "@/lib/utils";

/* =============================================================================
   TESTIMONIALS DATA
   ============================================================================= */

interface Testimonial {
  id: string;
  name: string;
  initial: string;
  rating: number;
  text: string;
  highlight: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Matthew Dillon",
    initial: "M",
    rating: 5,
    text: "I have been a customer of Diamond Aire for several years now. I have always been more than satisfied with their service as well as their technicians. Josh has been to my house on several occasions, and he has gone above and beyond every single time. Their prices are always competitive and more than fair.",
    highlight: "Josh has gone above and beyond every single time",
  },
  {
    id: "2",
    name: "Christopher King",
    initial: "C",
    rating: 5,
    text: "Prompt, Professional experts doing the job they were called to do with no trying to sell stuff!! Absolute confidence in this group.",
    highlight: "No trying to sell stuff",
  },
  {
    id: "3",
    name: "Mark Coats",
    initial: "M",
    rating: 5,
    text: "I had accidentally cut a wire to my AC unit while cutting a tree. I called late and they were there the next morning at 9am. They got my air working again in no time. Diamond Aire has been our AC team for a long time. I would never call anyone else.",
    highlight: "Next morning at 9am",
  },
  {
    id: "4",
    name: "Ebby John",
    initial: "E",
    rating: 5,
    text: "I have used Diamond Aire twice now and very satisfied with their service. This is a smaller down to earth company that I feel is sincere and trustworthy. They went to extra efforts in diagnosing to make sure they didn't add unnecessary costs.",
    highlight: "Sincere and trustworthy",
  },
];

/* =============================================================================
   ANIMATION VARIANTS
   ============================================================================= */

const sectionVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

/* =============================================================================
   STAR RATING COMPONENT
   ============================================================================= */

function StarRating({ rating, className }: { rating: number; className?: string }) {
  return (
    <div
      className={cn("flex items-center gap-0.5", className)}
      aria-label={`${rating} out of 5 stars`}
    >
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={cn(
            "w-4 h-4",
            i < rating
              ? "fill-diamond-gold text-diamond-gold"
              : "fill-gray-200 text-gray-200"
          )}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

/* =============================================================================
   GOOGLE BADGE COMPONENT
   ============================================================================= */

function GoogleBadge({ className }: { className?: string }) {
  return (
    <div className={cn(
      "inline-flex items-center gap-1.5 text-xs text-muted-foreground/60",
      className
    )}>
      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" aria-hidden="true">
        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
      </svg>
      <span>Google</span>
    </div>
  );
}

/* =============================================================================
   REVIEW CARD COMPONENT
   ============================================================================= */

function ReviewCard({ testimonial, featured = false }: { testimonial: Testimonial; featured?: boolean }) {
  return (
    <div
      className={cn(
        "group relative flex flex-col h-full rounded-2xl",
        "transition-all duration-500 ease-out",
        featured
          ? "bg-primary text-white p-8 md:p-10 shadow-xl"
          : "bg-white border border-gray-100 p-7 md:p-8 hover:shadow-lg hover:-translate-y-1"
      )}
    >
      {/* Quote icon for featured */}
      {featured && (
        <Quote
          className="h-8 w-8 text-diamond-gold/30 mb-4 -scale-x-100"
          strokeWidth={1.5}
          aria-hidden="true"
        />
      )}

      {/* Star rating */}
      <StarRating
        rating={testimonial.rating}
        className="mb-4"
      />

      {/* Highlighted quote */}
      {featured && testimonial.highlight && (
        <p className="
          font-heading font-bold text-2xl md:text-3xl
          leading-snug text-white mb-4
        ">
          &ldquo;{testimonial.highlight}&rdquo;
        </p>
      )}

      {/* Review text */}
      <blockquote className="flex-1 mb-5">
        <p className={cn(
          "font-body leading-relaxed",
          featured
            ? "text-base text-white/70"
            : "text-sm text-muted-foreground"
        )}>
          {featured
            ? testimonial.text
            : testimonial.text.length > 160
              ? testimonial.text.substring(0, 160).trim() + "..."
              : testimonial.text
          }
        </p>
      </blockquote>

      {/* Footer */}
      <div className={cn(
        "flex items-center justify-between pt-4",
        featured ? "border-t border-white/10" : "border-t border-gray-100"
      )}>
        <div className="flex items-center gap-3">
          <div className={cn(
            "flex h-9 w-9 items-center justify-center rounded-full",
            "font-heading font-bold text-sm",
            featured
              ? "bg-diamond-gold/20 text-diamond-gold"
              : "bg-primary/10 text-primary"
          )}>
            {testimonial.initial}
          </div>
          <span className={cn(
            "font-heading font-semibold text-sm",
            featured ? "text-white" : "text-foreground"
          )}>
            {testimonial.name}
          </span>
        </div>
        <GoogleBadge className={featured ? "text-white/40" : ""} />
      </div>
    </div>
  );
}

/* =============================================================================
   REVIEWS SECTION COMPONENT
   ============================================================================= */

export interface ReviewsSectionProps {
  title?: string;
  subtitle?: string;
  googleMapsUrl?: string;
  className?: string;
}

export function ReviewsSection({
  title = "Trusted by Our Neighbors",
  googleMapsUrl = "https://www.google.com/maps/place/Diamond+Aire+Mechanical/@29.9698,-95.7073,15z",
  className,
}: ReviewsSectionProps) {
  const [featured, ...rest] = TESTIMONIALS;

  return (
    <section
      className={cn("py-20 md:py-24 lg:py-32 bg-[#FAFAFA]", className)}
      aria-labelledby="reviews-heading"
    >
      <Container>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={sectionVariants}
        >
          {/* Section Header */}
          <motion.div
            className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 md:mb-16"
            variants={fadeInUp}
          >
            <div className="max-w-lg">
              <span className="
                inline-block font-heading text-xs font-semibold
                uppercase tracking-[0.2em] text-diamond-gold
                mb-4
              ">
                Customer Reviews
              </span>
              <h2
                id="reviews-heading"
                className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl leading-tight text-foreground"
              >
                {title}
              </h2>
            </div>

            {/* Rating Summary */}
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="font-heading text-4xl font-bold text-foreground">5.0</div>
                <StarRating rating={5} className="justify-end" />
              </div>
              <div className="w-px h-12 bg-gray-200" aria-hidden="true" />
              <div className="text-sm text-muted-foreground font-body leading-snug">
                Perfect rating<br />on Google Reviews
              </div>
            </div>
          </motion.div>

          {/* Reviews Layout — Featured + 3 smaller */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Featured review — takes more space */}
            <motion.div
              className="lg:col-span-5"
              variants={cardVariants}
            >
              <ReviewCard testimonial={featured} featured />
            </motion.div>

            {/* Remaining reviews — stacked right */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {rest.map((testimonial) => (
                <motion.div key={testimonial.id} variants={cardVariants}>
                  <ReviewCard testimonial={testimonial} />
                </motion.div>
              ))}
            </div>
          </div>

          {/* See All Reviews */}
          <motion.div
            className="mt-10 md:mt-12 text-center"
            variants={fadeInUp}
          >
            <Link
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex items-center gap-2
                font-heading text-sm font-semibold
                text-primary hover:text-diamond-gold
                transition-colors duration-200
                group
              "
            >
              Read All Reviews on Google
              <ExternalLink
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}

ReviewsSection.displayName = "ReviewsSection";

export default ReviewsSection;
