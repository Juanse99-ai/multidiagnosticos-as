"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import type { Consent } from "./ind-cookies";
import { META_PIXEL_ID, track } from "@/lib/meta-pixel";

/**
 * Carga el Meta Pixel solo con consentimiento de marketing y envía:
 * - PageView en cada página (también en navegación interna).
 * - ViewContent en las páginas de servicio (/taller, /baterias, /autopartes).
 * - Contact en cualquier clic a un enlace de WhatsApp (wa.me).
 * El evento Lead lo envía el formulario de /agendar (ind-book-form.tsx).
 * Si el visitante retira el consentimiento, se revoca y deja de enviar.
 */

const SERVICE_PAGES: Record<string, string> = {
  "/taller": "Taller",
  "/baterias": "Baterías",
  "/autopartes": "Autopartes",
};

function loadPixel() {
  if (window.fbq) return;
  const fbq = function (...args: unknown[]) {
    if (fbq.callMethod) (fbq.callMethod as (...a: unknown[]) => void)(...args);
    else fbq.queue!.push(args);
  } as NonNullable<Window["fbq"]> & { push?: unknown; loaded?: boolean; version?: string };
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.queue = [];
  window.fbq = fbq;
  if (!window._fbq) window._fbq = fbq;

  const s = document.createElement("script");
  s.async = true;
  s.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(s);

  fbq("init", META_PIXEL_ID);
}

export function MetaPixel() {
  const pathname = usePathname();
  const ready = useRef(false);

  // Consentimiento: carga al aceptar, revoca al rechazar.
  useEffect(() => {
    const apply = (c?: Consent | null) => {
      if (c?.marketing) {
        const first = !window.fbq;
        loadPixel();
        window.fbq!("consent", "grant");
        if (first || !ready.current) {
          ready.current = true;
          track("PageView");
          const name = SERVICE_PAGES[window.location.pathname];
          if (name) track("ViewContent", { content_name: name, content_category: "Servicio" });
        }
      } else if (window.fbq) {
        window.fbq("consent", "revoke");
        ready.current = false;
      }
    };
    apply(window.__mdasConsent);
    const onConsent = (e: Event) => apply((e as CustomEvent<Consent>).detail);
    window.addEventListener("mdas:consent", onConsent);
    return () => window.removeEventListener("mdas:consent", onConsent);
  }, []);

  // Navegación interna (la primera página ya la contó el efecto de consentimiento).
  const firstPath = useRef(true);
  useEffect(() => {
    if (firstPath.current) { firstPath.current = false; return; }
    if (!ready.current) return;
    track("PageView");
    const name = SERVICE_PAGES[pathname];
    if (name) track("ViewContent", { content_name: name, content_category: "Servicio" });
  }, [pathname]);

  // Clics a WhatsApp en todo el sitio.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href*='wa.me/']") as HTMLAnchorElement | null;
      if (!a) return;
      track("Contact", { content_name: "WhatsApp", page: window.location.pathname });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
