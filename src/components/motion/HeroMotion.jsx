"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/components/motion/gsap";

/**
 * Único momento de movimiento autoral del hero: el diagrama se arma de izquierda a derecha.
 * El texto no se anima (es el LCP y debe verse de inmediato).
 * Estado inicial: nodos con visibility: hidden y conectores en scaleX(0) por CSS (globals.css), solo si hay JS
 * y movimiento permitido; así no hay parpadeo antes de hidratar. autoAlpha los vuelve visibles.
 */
export default function HeroMotion({ children, className = "" }) {
  const scope = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // ~1.3 s en total: el diagrama queda completo antes de que la persona termine de leer el título.
        gsap
          .timeline({ defaults: { ease: "power2.out", duration: 0.3 }, delay: 0.1 })
          .fromTo("[data-node='input']", { autoAlpha: 0, x: -10 }, { autoAlpha: 1, x: 0, stagger: 0.05 })
          .fromTo("[data-draw='in']", { scaleX: 0 }, { scaleX: 1 }, "-=0.1")
          .fromTo("[data-node='core']", { autoAlpha: 0, scale: 0.94 }, { autoAlpha: 1, scale: 1 })
          .fromTo("[data-draw='out']", { scaleX: 0 }, { scaleX: 1 })
          .fromTo("[data-node='output']", { autoAlpha: 0, x: 10 }, { autoAlpha: 1, x: 0, stagger: 0.05 }, "-=0.1");
      });
      // useGSAP revierte el contexto al desmontar; mm.revert() limpia también los estilos de matchMedia.
      return () => mm.revert();
    },
    { scope }
  );

  return (
    <div ref={scope} className={className}>
      {children}
    </div>
  );
}
