/**
 * Testimonials constants
 * Diamond Aire Mechanical Website
 */

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
  source: "google" | "homeadvisor" | "yelp" | "other";
  featured?: boolean;
  technician?: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "matthew-dillon",
    name: "Matthew Dillon",
    rating: 5,
    text: "I have been a customer of Diamond Aire for several years now. I have always been more than satisfied with their service as well as their technicians. Josh has been to my house on several occasions, and he has gone above and beyond every single time. I highly recommend not only Diamond Aire, but Josh as well. Their prices are always competitive and more than fair, whether it's installing a brand new AC system, or yearly maintenance, both of which I've had done. Two thumbs up, five stars, and highly recommended!",
    date: "2024",
    source: "google",
    featured: true,
    technician: "Josh",
  },
  {
    id: "christopher-king",
    name: "Christopher King",
    rating: 5,
    text: "Prompt, Professional experts doing the job they were called to do with no trying to sell stuff!! Absolute confidence in this group.",
    date: "2024",
    source: "google",
    featured: true,
  },
  {
    id: "mark-coats",
    name: "Mark Coats",
    rating: 5,
    text: "I had accidentally cut a wire to my AC unit while cutting a tree. I called late and they were there the next morning at 9am. They got my air working again in no time. Diamond Aire has been our AC team for a long time. I would never call anyone else.",
    date: "2024",
    source: "google",
    featured: true,
  },
  {
    id: "ebby-john",
    name: "Ebby John",
    rating: 5,
    text: "I have used Diamond Aire twice now and very satisfied with their service. They replaced a couple blower fans, diagnosed Freon leak, and replaced compressor fan. This is a smaller down to earth company that I feel is sincere and trustworthy. They went to extra efforts in diagnosing to make sure they didn't add unnecessary costs. I would definitely use them again.",
    date: "2024",
    source: "google",
    featured: true,
  },
  {
    id: "duston-saffell",
    name: "Duston Saffell",
    rating: 5,
    text: "Diamond Aire, are awesome always professional, timely and fair! Been using them for 20 plus years and couldn't be happier! I recommend them to anyone needing a/c question or repairs!",
    date: "2024",
    source: "google",
    featured: false,
  },
] as const;

// Featured testimonials for homepage
export const FEATURED_TESTIMONIALS = TESTIMONIALS.filter(
  (testimonial) => testimonial.featured
);

// Key testimonial for hero/about sections
export const KEY_TESTIMONIAL = TESTIMONIALS.find(
  (testimonial) => testimonial.id === "matthew-dillon"
);

// Testimonial themes extracted from reviews
export const TESTIMONIAL_THEMES = [
  {
    theme: "Fast Response",
    frequency: "High",
    example: "Next morning at 9am",
  },
  {
    theme: "No Upselling",
    frequency: "High",
    example: "No trying to sell stuff",
  },
  {
    theme: "Fair Prices",
    frequency: "High",
    example: "Prices are always competitive and fair",
  },
  {
    theme: "Josh Excellence",
    frequency: "High",
    example: "Josh has gone above and beyond every single time",
  },
  {
    theme: "Long-term Loyalty",
    frequency: "Medium",
    example: "Been using them for 20 plus years",
  },
  {
    theme: "Communication",
    frequency: "Medium",
    example: "Communication was excellent",
  },
  {
    theme: "Trustworthy",
    frequency: "Medium",
    example: "Sincere and trustworthy",
  },
  {
    theme: "Efficient",
    frequency: "Medium",
    example: "Finished the job in 2 hours",
  },
] as const;
