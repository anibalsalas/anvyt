// Estilos por estado. Todos cumplen 4.5:1 sobre blanco; la forma (punto lleno/hueco) también distingue el estado.
const STYLES = {
  available: { box: "border-accent-deep/30 bg-accent-deep/10 text-accent-deep", dot: "bg-accent-deep" },
  "early-access": { box: "border-accent-deep/30 bg-white text-accent-deep", dot: "bg-accent-deep" },
  "in-development": { box: "border-carbon/20 bg-mist text-carbon", dot: "bg-carbon" },
  evaluation: { box: "border-carbon/20 bg-white text-carbon/80", dot: "border border-carbon/60 bg-transparent" },
  service: { box: "border-accent-deep/30 bg-accent-deep/10 text-accent-deep", dot: "bg-accent-deep" },
  "on-demand": { box: "border-carbon/20 bg-mist text-carbon", dot: "bg-carbon" },
  roadmap: { box: "border-carbon/20 bg-white text-carbon/80", dot: "border border-carbon/60 bg-transparent" },
};

/** Etiqueta de estado de un producto o familia de soluciones. `label` viene de i18n. */
export default function StatusBadge({ status, label, className = "" }) {
  const style = STYLES[status] ?? STYLES.evaluation;
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-semibold ${style.box} ${className}`}
    >
      <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
      {label}
    </span>
  );
}
