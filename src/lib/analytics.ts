/* =============================================================================
   ANALYTICS & CONVERSION TRACKING UTILITIES

   Provides type-safe functions for tracking events across:
   - Google Analytics 4 (gtag)
   - Meta Pixel (fbq)

   Usage:
   import { trackEvent, trackFormSubmission, trackPhoneClick } from '@/lib/analytics';

   // Track custom event
   trackEvent('button_click', { button_name: 'Schedule Online' });

   // Track form submission
   trackFormSubmission('contact_form', { service: 'ac-repair' });

   // Track phone click
   trackPhoneClick('(281) 255-4141');
   ============================================================================= */

// Extend Window interface for analytics
declare global {
  interface Window {
    gtag?: (
      command: string,
      action: string,
      params?: Record<string, unknown>
    ) => void;
    fbq?: (
      action: string,
      event: string,
      params?: Record<string, unknown>
    ) => void;
    dataLayer?: unknown[];
  }
}

/* =============================================================================
   TYPE DEFINITIONS
   ============================================================================= */

export type EventCategory =
  | 'engagement'
  | 'conversion'
  | 'navigation'
  | 'form'
  | 'click';

export interface AnalyticsEvent {
  name: string;
  category?: EventCategory;
  label?: string;
  value?: number;
  [key: string]: unknown;
}

/* =============================================================================
   GOOGLE ANALYTICS FUNCTIONS
   ============================================================================= */

/**
 * Check if Google Analytics is loaded
 */
export function isGALoaded(): boolean {
  return typeof window !== 'undefined' && typeof window.gtag === 'function';
}

/**
 * Track a custom event in Google Analytics 4
 *
 * @param eventName - Name of the event
 * @param params - Optional event parameters
 */
export function trackGAEvent(
  eventName: string,
  params?: Record<string, unknown>
): void {
  if (!isGALoaded()) {
    console.debug('[Analytics] GA not loaded, skipping event:', eventName);
    return;
  }

  window.gtag?.('event', eventName, params);
  console.debug('[Analytics] GA event tracked:', eventName, params);
}

/**
 * Track a page view in Google Analytics 4
 *
 * @param url - Page URL
 * @param title - Page title
 */
export function trackGAPageView(url: string, title?: string): void {
  if (!isGALoaded()) return;

  window.gtag?.('event', 'page_view', {
    page_path: url,
    page_title: title,
  });
}

/* =============================================================================
   META PIXEL FUNCTIONS
   ============================================================================= */

/**
 * Check if Meta Pixel is loaded
 */
export function isMetaPixelLoaded(): boolean {
  return typeof window !== 'undefined' && typeof window.fbq === 'function';
}

/**
 * Track a standard Meta Pixel event
 *
 * @param eventName - Name of the event (e.g., 'Lead', 'Contact', 'Schedule')
 * @param params - Optional event parameters
 */
export function trackMetaEvent(
  eventName: string,
  params?: Record<string, unknown>
): void {
  if (!isMetaPixelLoaded()) {
    console.debug('[Analytics] Meta Pixel not loaded, skipping event:', eventName);
    return;
  }

  window.fbq?.('track', eventName, params);
  console.debug('[Analytics] Meta event tracked:', eventName, params);
}

/**
 * Track a custom Meta Pixel event
 *
 * @param eventName - Custom event name
 * @param params - Optional event parameters
 */
export function trackMetaCustomEvent(
  eventName: string,
  params?: Record<string, unknown>
): void {
  if (!isMetaPixelLoaded()) return;

  window.fbq?.('trackCustom', eventName, params);
}

/* =============================================================================
   UNIFIED TRACKING FUNCTIONS

   These functions track events across ALL analytics platforms simultaneously.
   ============================================================================= */

/**
 * Track a custom event across all analytics platforms
 *
 * @param eventName - Name of the event
 * @param params - Optional event parameters
 *
 * @example
 * trackEvent('cta_click', { button_name: 'Schedule Online', location: 'hero' });
 */
export function trackEvent(
  eventName: string,
  params?: Record<string, unknown>
): void {
  // Google Analytics
  trackGAEvent(eventName, params);

  // Meta Pixel (custom event)
  trackMetaCustomEvent(eventName, params);
}

/**
 * Track form submission as a conversion
 *
 * @param formName - Name/identifier of the form
 * @param formData - Optional form data to track
 *
 * @example
 * trackFormSubmission('contact_form', { service: 'ac-repair' });
 */
export function trackFormSubmission(
  formName: string,
  formData?: Record<string, unknown>
): void {
  // Google Analytics - track as generate_lead event (recommended GA4 event)
  trackGAEvent('generate_lead', {
    event_category: 'conversion',
    event_label: formName,
    form_name: formName,
    ...formData,
  });

  // Meta Pixel - track as Lead conversion
  trackMetaEvent('Lead', {
    content_name: formName,
    ...formData,
  });

  console.debug('[Analytics] Form submission tracked:', formName, formData);
}

/**
 * Track phone number click as a conversion
 *
 * @param phoneNumber - The phone number clicked
 * @param location - Where on the page the click occurred
 *
 * @example
 * trackPhoneClick('(281) 255-4141', 'header');
 */
export function trackPhoneClick(
  phoneNumber: string,
  location?: string
): void {
  // Google Analytics - track phone click
  trackGAEvent('click', {
    event_category: 'engagement',
    event_label: 'phone_call',
    link_text: phoneNumber,
    link_url: `tel:${phoneNumber.replace(/[^0-9]/g, '')}`,
    location: location,
  });

  // Meta Pixel - track as Contact conversion
  trackMetaEvent('Contact', {
    content_name: 'phone_call',
    content_category: location,
  });

  console.debug('[Analytics] Phone click tracked:', phoneNumber, location);
}

/**
 * Track "Schedule Online" or similar CTA button clicks
 *
 * @param buttonName - Name of the button
 * @param destination - Where the button leads to
 * @param location - Where on the page the button is located
 *
 * @example
 * trackScheduleClick('Schedule Online', '/contact', 'hero');
 */
export function trackScheduleClick(
  buttonName: string,
  destination?: string,
  location?: string
): void {
  // Google Analytics
  trackGAEvent('cta_click', {
    event_category: 'engagement',
    event_label: buttonName,
    button_name: buttonName,
    destination: destination,
    location: location,
  });

  // Meta Pixel - track as Schedule conversion
  trackMetaEvent('Schedule', {
    content_name: buttonName,
    content_category: location,
  });

  console.debug('[Analytics] Schedule click tracked:', buttonName, destination);
}

/**
 * Track service page view (for retargeting)
 *
 * @param serviceName - Name of the service being viewed
 * @param serviceCategory - Category of the service
 *
 * @example
 * trackServiceView('AC Repair', 'cooling');
 */
export function trackServiceView(
  serviceName: string,
  serviceCategory?: string
): void {
  // Google Analytics
  trackGAEvent('view_item', {
    event_category: 'engagement',
    item_name: serviceName,
    item_category: serviceCategory,
  });

  // Meta Pixel - track as ViewContent
  trackMetaEvent('ViewContent', {
    content_name: serviceName,
    content_category: serviceCategory,
    content_type: 'service',
  });
}

/* =============================================================================
   EXPORT DEFAULT
   ============================================================================= */

const analytics = {
  trackEvent,
  trackFormSubmission,
  trackPhoneClick,
  trackScheduleClick,
  trackServiceView,
  trackGAEvent,
  trackGAPageView,
  trackMetaEvent,
  trackMetaCustomEvent,
  isGALoaded,
  isMetaPixelLoaded,
};

export default analytics;
