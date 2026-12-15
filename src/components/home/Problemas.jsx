import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import ProblemExplorer from "@/components/home/ProblemExplorer";
import { localePath } from "@/lib/routes";
import { LINES } from "@/lib/lines";

/** Servidor: arma la lista mínima que necesita el explorador (componente de cliente). */
export default function Problemas({ copy, locale }) {
  const s = copy.soluciones;
  const items = s.items.map(({ slug, title, summary, problem, solution, ai, human }) => ({
    slug,
    title,
    summary,
    problem,
    solution,
    ai,
    human,
    href: localePath(locale, `${LINES.business.path}/${slug}`),
  }));
  const labels = {
    tabsLabel: copy.problemas.tabsLabel,
    problemLabel: s.problemLabel,
    solutionLabel: s.solutionLabel,
    aiLabel: s.aiLabel,
    humanLabel: s.humanLabel,
    detailLink: s.detailLink,
  };

  return (
    <Section id="problemas" tone="mist" labelledBy="problemas-title">
      <SectionHeader id="problemas-title" title={copy.problemas.title} intro={copy.problemas.intro} />
      <ProblemExplorer items={items} labels={labels} />
    </Section>
  );
}
