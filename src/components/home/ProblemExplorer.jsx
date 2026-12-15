"use client";

import { useId, useRef, useState } from "react";
import Link from "next/link";
import ArrowIcon from "@/components/ui/ArrowIcon";

/**
 * Pestañas accesibles (patrón WAI-ARIA Tabs, activación automática): flechas, Inicio y Fin.
 * Recibe solo los campos que muestra, no el diccionario completo.
 */
export default function ProblemExplorer({ items, labels }) {
  const [active, setActive] = useState(0);
  const tabsRef = useRef([]);
  const baseId = useId();

  function onKeyDown(e) {
    const last = items.length - 1;
    const map = { ArrowRight: active + 1, ArrowDown: active + 1, ArrowLeft: active - 1, ArrowUp: active - 1, Home: 0, End: last };
    if (!(e.key in map)) return;
    e.preventDefault();
    let next = map[e.key];
    if (next > last) next = 0;
    if (next < 0) next = last;
    setActive(next);
    tabsRef.current[next]?.focus();
  }

  const item = items[active];

  return (
    <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-12">
      {/* Móvil: fila de chips desplazable, para que el panel quede a la vista. Escritorio: lista vertical. */}
      <div
        role="tablist"
        aria-label={labels.tabsLabel}
        onKeyDown={onKeyDown}
        className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0 lg:pb-0"
      >
        {items.map((it, i) => {
          const selected = i === active;
          return (
            <button
              key={it.slug}
              ref={(el) => (tabsRef.current[i] = el)}
              id={`${baseId}-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`${baseId}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              className={`shrink-0 rounded-full border px-4 py-2.5 text-left transition-colors lg:rounded-xl lg:py-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-deep ${
                selected ? "border-accent-deep/40 bg-white shadow-sm" : "border-carbon/15 bg-white/60 hover:bg-white lg:border-transparent lg:bg-transparent"
              }`}
            >
              <span className={`block whitespace-nowrap font-display font-semibold lg:whitespace-normal ${selected ? "text-accent-deep" : "text-carbon"}`}>{it.title}</span>
              <span className="mt-0.5 hidden text-sm text-carbon/70 lg:block">{it.summary}</span>
            </button>
          );
        })}
      </div>

      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${active}`}
        tabIndex={0}
        className="rounded-2xl border border-carbon/10 bg-white p-6 shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-deep sm:p-8"
      >
        <h3 className="font-display text-2xl font-bold text-carbon">{item.title}</h3>
        <p className="mt-1 text-carbon/70 lg:hidden">{item.summary}</p>
        <dl className="mt-6 grid gap-6 sm:grid-cols-2">
          <div>
            <dt className="text-sm font-semibold text-carbon">{labels.problemLabel}</dt>
            <dd className="mt-1.5 leading-relaxed text-carbon/75">{item.problem}</dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-carbon">{labels.solutionLabel}</dt>
            <dd className="mt-1.5 leading-relaxed text-carbon/75">{item.solution}</dd>
          </div>
          <div className="rounded-xl bg-mist p-4">
            <dt className="text-sm font-semibold text-accent-deep">{labels.aiLabel}</dt>
            <dd className="mt-1.5 text-sm leading-relaxed text-carbon/80">{item.ai}</dd>
          </div>
          <div className="rounded-xl bg-mist p-4">
            <dt className="text-sm font-semibold text-carbon">{labels.humanLabel}</dt>
            <dd className="mt-1.5 text-sm leading-relaxed text-carbon/80">{item.human}</dd>
          </div>
        </dl>
        <Link
          href={item.href}
          className="group mt-8 inline-flex items-center gap-2 py-2 font-semibold text-accent-deep underline decoration-accent-deep/30 underline-offset-[6px] hover:decoration-accent-deep"
        >
          {labels.detailLink}
          <ArrowIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </div>
  );
}
