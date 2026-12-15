"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// Registro único de plugins, solo en el navegador (este módulo también se evalúa en el render del servidor).
// Importar gsap desde aquí, no desde "gsap", para que el registro ya esté hecho.
if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger);
}

/** Todo lo animado va dentro de estas condiciones: con reduced-motion no se crea ninguna animación. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const MOTION_DESKTOP = `(min-width: 1024px) and ${MOTION_OK}`; // lg de Tailwind
export const MOTION_MOBILE = `(max-width: 1023.98px) and ${MOTION_OK}`;

export { gsap, ScrollTrigger, useGSAP };
