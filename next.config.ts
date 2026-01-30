import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* =============================================================================
     PERFORMANCE OPTIMIZATIONS
     ============================================================================= */

  // Enable React strict mode for better development experience
  reactStrictMode: true,

  // Enable image optimization
  images: {
    // Optimize images served from these domains
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "maps.googleapis.com",
      },
    ],
    // Modern image formats for better compression
    formats: ["image/avif", "image/webp"],
    // Device sizes for responsive images
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    // Image sizes for the sizes attribute
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    // Minimum cache TTL for optimized images (1 week)
    minimumCacheTTL: 604800,
  },

  // Compression is enabled by default in Next.js 13+

  // Experimental features for better performance
  experimental: {
    // Optimize CSS for production
    optimizeCss: true,
    // Optimize package imports for smaller bundles
    optimizePackageImports: [
      "lucide-react",
      "framer-motion",
      "@radix-ui/react-accordion",
      "@radix-ui/react-dialog",
      "@radix-ui/react-navigation-menu",
      "@radix-ui/react-select",
    ],
  },

  // Configure headers for caching and security
  async headers() {
    return [
      {
        // Apply to all routes
        source: "/:path*",
        headers: [
          {
            key: "X-DNS-Prefetch-Control",
            value: "on",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
          {
            key: "Referrer-Policy",
            value: "origin-when-cross-origin",
          },
        ],
      },
      {
        // Cache static assets aggressively
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        // Cache fonts
        source: "/fonts/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },

  // Redirects for common URL patterns
  async redirects() {
    return [
      // Redirect /about to /about-us for consistency
      {
        source: "/about",
        destination: "/about-us",
        permanent: true,
      },
      // Redirect /services to main services page
      {
        source: "/services/:slug",
        destination: "/:slug",
        permanent: false,
        has: [
          {
            type: "query",
            key: "redirect",
            value: "true",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
