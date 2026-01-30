/**
 * Robots.txt Generator
 * Diamond Aire Mechanical Website
 *
 * Configures search engine crawler behavior.
 * Reference: https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots
 */

import { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/constants";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = SITE_CONFIG.url;

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/", // Protect API routes
          "/admin/", // Protect admin pages (if any)
          "/_next/", // Next.js internal routes
          "/private/", // Private pages (if any)
        ],
      },
      {
        // Special rules for Google
        userAgent: "Googlebot",
        allow: "/",
        disallow: ["/api/"],
      },
      {
        // Special rules for Bing
        userAgent: "Bingbot",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
