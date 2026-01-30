import type { Metadata, Viewport } from "next";
import { Poppins, Inter } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { GoogleAnalytics, MetaPixel } from "@/components/analytics";
import { ChatWidget } from "@/components/chat";
import {
  generateLocalBusinessSchema,
  generateOrganizationSchema,
  generateWebsiteSchema,
  serializeSchema,
} from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/constants";

/* =============================================================================
   FONTS
   ============================================================================= */

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

/* =============================================================================
   SEO METADATA
   ============================================================================= */

export const metadata: Metadata = {
  // Default metadata (can be overridden by individual pages)
  title: {
    default: "Diamond Aire Mechanical | HVAC Services Cypress TX",
    template: "%s | Diamond Aire Mechanical",
  },
  description:
    "Family-owned HVAC experts serving Cypress, TX since 1993. AC repair, installation, maintenance, and heating services. 24/7 emergency service. Call (281) 255-4141.",
  keywords: [
    "HVAC Cypress TX",
    "AC repair Cypress",
    "air conditioning Cypress TX",
    "heating repair Cypress TX",
    "furnace repair Cypress",
    "AC installation Cypress",
    "HVAC contractor near me",
    "24/7 emergency AC repair",
    "Diamond Aire Mechanical",
    "Cypress HVAC company",
    "AC tune-up Cypress",
    "mini split installation",
  ],

  // Authors and creators
  authors: [{ name: SITE_CONFIG.name }],
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,

  // Base URL for canonical and OG URLs
  metadataBase: new URL(SITE_CONFIG.url),

  // Open Graph defaults
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: "Diamond Aire Mechanical | HVAC Services Cypress TX",
    description:
      "Family-owned HVAC experts serving Cypress, TX since 1993. AC repair, installation, maintenance. 24/7 emergency service. Call (281) 255-4141.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Diamond Aire Mechanical - Cypress TX HVAC Services",
      },
    ],
  },

  // Twitter card defaults
  twitter: {
    card: "summary_large_image",
    title: "Diamond Aire Mechanical | HVAC Services Cypress TX",
    description:
      "Family-owned HVAC experts serving Cypress, TX since 1993. 24/7 emergency AC repair service.",
    images: ["/images/og-image.jpg"],
  },

  // Robots configuration
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // Alternate languages (if applicable)
  alternates: {
    canonical: SITE_CONFIG.url,
  },

  // Verification (add actual codes when available)
  verification: {
    // google: 'your-google-verification-code',
    // yandex: 'your-yandex-verification-code',
  },

  // Category for better classification
  category: "HVAC Services",

  // Additional meta tags
  other: {
    "geo.region": "US-TX",
    "geo.placename": "Cypress",
    "geo.position": "29.9355;-95.6835",
    ICBM: "29.9355, -95.6835",
  },
};

/* =============================================================================
   VIEWPORT CONFIGURATION
   ============================================================================= */

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#1E3A5F" },
    { media: "(prefers-color-scheme: dark)", color: "#1E3A5F" },
  ],
};

/* =============================================================================
   ROOT LAYOUT
   ============================================================================= */

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Generate schema markup
  const localBusinessSchema = generateLocalBusinessSchema();
  const organizationSchema = generateOrganizationSchema();
  const websiteSchema = generateWebsiteSchema();

  return (
    <html lang="en">
      <head>
        {/* LocalBusiness Schema (HVACBusiness) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeSchema(localBusinessSchema),
          }}
        />

        {/* Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeSchema(organizationSchema),
          }}
        />

        {/* WebSite Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeSchema(websiteSchema),
          }}
        />

        {/* Preconnect to important third-party domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />

        {/* Favicon and app icons */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />

        {/* DNS prefetch for analytics and third parties */}
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
        <link rel="dns-prefetch" href="https://maps.googleapis.com" />
      </head>
      <body
        className={`${poppins.variable} ${inter.variable} font-body antialiased`}
      >
        {/* Analytics - Only loads when environment variables are set */}
        <GoogleAnalytics />
        <MetaPixel />

        {/* Skip to main content link for keyboard accessibility */}
        <a href="#main-content" className="skip-to-main">
          Skip to main content
        </a>

        <Header />
        <main id="main-content">{children}</main>
        <Footer />

        {/* Chat Widget - appears on all pages */}
        <ChatWidget />

        {/* Toast Notifications */}
        <Toaster
          position="top-center"
          expand={true}
          richColors
          closeButton
          toastOptions={{
            duration: 5000,
            classNames: {
              toast: "font-body",
              title: "font-heading font-semibold",
              description: "font-body text-sm",
            },
          }}
        />
      </body>
    </html>
  );
}
