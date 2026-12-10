/**
 * Meta Pixel (conjunto de datos "Web Multidiagnósticos AS", portafolio Multidiagnósticos As).
 * Solo se carga si el visitante aceptó las cookies de marketing (ver ind-cookies.tsx).
 * Si no hay consentimiento, track() no hace nada.
 */

export const META_PIXEL_ID = "2217255382539247";

type Fbq = ((...args: unknown[]) => void) & { callMethod?: unknown; queue?: unknown[] };

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

export type PixelEvent = "PageView" | "ViewContent" | "Contact" | "Lead";

export function track(event: PixelEvent, params?: Record<string, unknown>) {
  if (typeof window === "undefined" || !window.fbq) return;
  if (!window.__mdasConsent?.marketing) return;
  if (params) window.fbq("track", event, params);
  else window.fbq("track", event);
}
