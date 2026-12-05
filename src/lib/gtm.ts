export const DEFAULT_GTM_ID = "GTM-K6R23VP5";

export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID?.trim() || DEFAULT_GTM_ID;

export function isValidGtmId(id: string): boolean {
  return /^GTM-[A-Z0-9]+$/i.test(id);
}

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    __gtmLoaded?: string;
  }
}

function isTrackingExcluded(): boolean {
  if (typeof window === "undefined") return true;
  if (window.location.pathname.startsWith("/admin")) return true;
  const params = new URLSearchParams(window.location.search);
  return params.get("preview") === "builder";
}

export function pushGtmEvent(
  event: string,
  params: Record<string, unknown> = {}
): void {
  if (typeof window === "undefined") return;
  if (!isValidGtmId(GTM_ID)) return;
  if (isTrackingExcluded()) return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}
