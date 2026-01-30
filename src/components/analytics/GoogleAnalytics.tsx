"use client";

import Script from "next/script";

/* =============================================================================
   GOOGLE ANALYTICS 4 COMPONENT

   Loads the GA4 tracking script and initializes the dataLayer.
   Only renders when NEXT_PUBLIC_GA_ID environment variable is set.

   Usage:
   - Add your GA4 Measurement ID to .env.local
   - Component is automatically added to layout.tsx
   ============================================================================= */

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID;

/**
 * GoogleAnalytics Component
 *
 * Loads Google Analytics 4 tracking script.
 * Only renders in production when GA_MEASUREMENT_ID is provided.
 */
export function GoogleAnalytics() {
  // Don't render if no measurement ID is configured
  if (!GA_MEASUREMENT_ID) {
    return null;
  }

  return (
    <>
      {/* Global Site Tag (gtag.js) - Google Analytics */}
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script
        id="google-analytics"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}', {
              page_path: window.location.pathname,
              send_page_view: true
            });
          `,
        }}
      />
    </>
  );
}

GoogleAnalytics.displayName = "GoogleAnalytics";

export default GoogleAnalytics;
