/**
 * Lightweight analytics event helper for Amul Photography.
 * Safely emits events to Google Analytics 4 (gtag) when configured via VITE_GA_MEASUREMENT_ID.
 * Never falls back to any previous client's analytics ID.
 */
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export type TrackableAction =
  | 'enquiry_submit'
  | 'whatsapp_click'
  | 'phone_click'
  | 'email_click'
  | 'direct_us_click'
  | 'instagram_click'
  | 'tnwebz_attribution_click';

export function trackEvent(action: TrackableAction, label?: string) {
  try {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', action, {
        event_category: 'engagement',
        event_label: label || action,
      });
    }
  } catch {
    // Non-blocking analytics
  }
}
