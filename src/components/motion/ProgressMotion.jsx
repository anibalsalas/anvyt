"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, MOTION_DESKTOP, MOTION_MOBILE } from "@/components/motion/gsap";

/**
 * Llena la línea de progreso del proceso según el scroll (ScrollTrigger con scrub).
 * Un solo ScrollTrigger activo: la pista horizontal en escritorio o la vertical en móvil, según el ancho.
 * Sin JS o con reduced-motion la línea se muestra completa.
 */
export default function ProgressMotion({ children, className = "" }) {
  const scope = useRef(null);

  useGSAP(
    () => {
      const scrollTrigger = () => ({ trigger: scope.current, start: "top 75%", end: "bottom 60%", scrub: 0.6 });
      const mm = gsap.matchMedia();
      mm.add(MOTION_DESKTOP, () => {
        gsap.fromTo("[data-progress='x']", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: scrollTrigger() });
      });
      mm.add(MOTION_MOBILE, () => {
        gsap.fromTo("[data-progress='y']", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: scrollTrigger() });
      });

      // Las fuentes (next/font, display: swap) cambian el alto del texto al cargar: recalcular start/end.
      let alive = true;
      document.fonts?.ready.then(() => alive && ScrollTrigger.refresh());

      return () => {
        alive = false;
        mm.revert();
      };
    },
    { scope }
  );

  return (
    <div ref={scope} className={className}>
      {children}
    </div>
  );
}
