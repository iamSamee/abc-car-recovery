export const GTM_ID = "GTM-57BM8M6S";
export const GA4_ID = "G-LWWZ5YBEN1";
// Google Ads account tag (base Google tag for the Ads account).
export const ADS_ID = "AW-16923071907";
// Google Ads "Call (07356 202939)" conversion: 30s+ calls via a Google forwarding number.
export const ADS_CALL_CONVERSION = `${ADS_ID}/04-3CNaXibIdEKOrxoU_`;

type DataLayerEvent = { event: string } & Record<string, unknown>;

declare global {
  interface Window {
    dataLayer?: DataLayerEvent[];
  }
}

/**
 * Send an event to GTM and GA4 with ONE dataLayer message. A gtag('event') call
 * is itself a dataLayer push that GTM triggers on, so pushing {event} as well
 * made every click fire GTM tags (and Ads conversions) twice. Safe to call
 * before GTM/GA4 load: the message is queued in dataLayer.
 */
export function track(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  if (window.gtag) {
    // send_to keeps this out of the Google Ads tag, which GTM fires separately.
    window.gtag("event", event, { ...params, send_to: GA4_ID });
  } else {
    window.dataLayer.push({ event, ...params });
  }
}
