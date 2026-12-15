/**
 * Diagrama del hero: lo que ya usas, anvynt al centro y lo que obtienes.
 * Los textos son HTML real (legibles y traducibles); las conexiones son SVG decorativo.
 * Las columnas usan justify-around, así el centro de cada fila cae en (i + 0.5) / n del alto.
 */
function Connectors({ count, side }) {
  const ys = Array.from({ length: count }, (_, i) => ((i + 0.5) / count) * 100);
  return (
    <svg viewBox="0 0 40 100" preserveAspectRatio="none" aria-hidden="true" className="h-full w-full overflow-visible">
      {ys.map((y) => (
        <path
          key={y}
          d={side === "in" ? `M0 ${y} C 22 ${y}, 18 50, 40 50` : `M0 50 C 22 50, 18 ${y}, 40 ${y}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}

function Column({ label, items, kind }) {
  return (
    <div className="flex h-full min-w-0 flex-col">
      <p className="mb-3 text-center text-xs font-semibold text-white/60">{label}</p>
      <ul className="flex flex-1 flex-col justify-around">
        {items.map((item) => (
          <li
            key={item}
            data-node={kind}
            className={`rounded-lg border px-2 py-2 text-center text-xs leading-tight sm:px-3 sm:text-sm ${
              kind === "output" ? "border-brand/40 bg-brand/10 text-white" : "border-white/15 bg-white/5 text-white/80"
            }`}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function InteropDiagram({ diagram }) {
  return (
    <figure className="relative rounded-2xl border border-white/10 bg-ink/60 p-4 shadow-2xl shadow-black/40 sm:p-6">
      <figcaption className="sr-only">{diagram.label}</figcaption>
      <div className="grid h-72 grid-cols-[minmax(0,1fr)_1.75rem_auto_1.75rem_minmax(0,1fr)] sm:h-80 sm:grid-cols-[minmax(0,1fr)_3rem_auto_3rem_minmax(0,1fr)]">
        <Column label={diagram.inputsLabel} items={diagram.inputs} kind="input" />
        <div data-draw="in" className="origin-left pt-7 text-white/35">
          <Connectors count={diagram.inputs.length} side="in" />
        </div>
        <div className="flex flex-col justify-center pt-7">
          <div
            data-node="core"
            className="flex flex-col items-center rounded-xl border border-brand/60 bg-navy px-3 py-4 text-center shadow-[0_0_40px_-8px_rgba(0,216,222,0.45)] sm:px-5"
          >
            <span className="font-display text-base font-bold tracking-wordmark text-brand sm:text-lg">{diagram.core}</span>
            <span className="mt-1 text-[11px] text-white/70 sm:text-xs">{diagram.coreCaption}</span>
          </div>
        </div>
        <div data-draw="out" className="origin-left pt-7 text-brand/60">
          <Connectors count={diagram.outputs.length} side="out" />
        </div>
        <Column label={diagram.outputsLabel} items={diagram.outputs} kind="output" />
      </div>
    </figure>
  );
}
