"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

/* =============================================================================
   META (FACEBOOK) PIXEL COMPONENT

   Loads the Meta Pixel tracking script and handles route changes.
   Only renders when NEXT_PUBLIC_META_PIXEL_ID environment variable is set.

   Usage:
   - Add your Meta Pixel ID to .env.local
   - Component is automatically added to layout.tsx
   ============================================================================= */

const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;

// Type for fbq function (Window interface extended in @/lib/analytics.ts)
type FbqFunction = (
  action: string,
  event: string,
  params?: Record<string, unknown>
) => void;

/**
 * MetaPixel Component
 *
 * Loads Meta (Facebook) Pixel tracking script.
 * Automatically tracks PageView on route changes.
 * Only renders when META_PIXEL_ID is provided.
 */
export function MetaPixel() {
  const pathname = usePathname();

  // Track page views on route change
  useEffect(() => {
    if (!META_PIXEL_ID || typeof window === "undefined") return;

    // Track PageView when pathname changes
    const fbq = (window as { fbq?: FbqFunction }).fbq;
    if (fbq) {
      fbq("track", "PageView");
    }
  }, [pathname]);

  // Don't render if no pixel ID is configured
  if (!META_PIXEL_ID) {
    return null;
  }

  return (
    <>
      {/* Meta Pixel Base Code */}
      <Script
        id="meta-pixel"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${META_PIXEL_ID}');
            fbq('track', 'PageView');
          `,
        }}
      />
      {/* Meta Pixel NoScript Fallback */}
      <noscript>
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
          alt=""
        />
      </noscript>
    </>
  );
}

MetaPixel.displayName = "MetaPixel";

export default MetaPixel;
