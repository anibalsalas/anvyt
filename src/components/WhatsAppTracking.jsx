"use client";

import { useEffect } from "react";

/**
 * Registra en GA4 los clics hacia WhatsApp (evento `whatsapp_click`), solo si la analítica está activa
 * (NEXT_PUBLIC_GA_ID). No envía el texto del mensaje ni datos personales: solo la página y el botón.
 */
export default function WhatsAppTracking() {
  useEffect(() => {
    function onClick(e) {
      const link = e.target.closest?.('a[href^="https://wa.me/"]');
      if (!link || typeof window.gtag !== "function") return;
      window.gtag("event", "whatsapp_click", {
        cta: link.dataset.track || "unlabeled",
        page_path: window.location.pathname,
      });
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
