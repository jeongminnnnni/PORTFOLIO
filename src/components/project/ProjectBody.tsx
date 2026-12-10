import type { Project } from "@/content/portfolio";
import { Pill } from "@/components/ui/Pill";
import { Metrics } from "@/components/project/Metrics";
import { FlowDiagram } from "@/components/project/FlowDiagram";
import { PhoneGallery, ProjectMedia } from "@/components/project/ProjectMedia";

/**
 * Project details in reading order:
 * headline numbers → demo / screens → architecture → text blocks, 역할, 기술 → result charts.
 */
export function ProjectBody({ project }: { project: Project }) {
  const media = (project.media ?? []).map((m, i) => ({ m, n: i + 1 }));
  const lead = media.filter(({ m }) => (m.at ?? "lead") === "lead");
  const result = media.filter(({ m }) => m.at === "result");
  // Two or more phone screens read as one flow, so they share a single panel.
  const phones = lead.filter(({ m }) => m.frame === "phone");
  const gallery = phones.length >= 2 ? phones : [];
  const solo = lead.filter((item) => !gallery.includes(item));

  return (
    <div className="flex flex-col gap-10">
      {project.metrics?.length ? <Metrics metrics={project.metrics} /> : null}

      {gallery.length ? <PhoneGallery items={gallery.map(({ m, n }) => ({ media: m, index: n }))} /> : null}

      {solo.map(({ m, n }) => (
        <ProjectMedia key={m.src} media={m} index={n} />
      ))}

      {project.diagram ? <FlowDiagram diagram={project.diagram} /> : null}

      <dl className="grid grid-cols-1 gap-x-8 gap-y-3 md:grid-cols-[6rem_1fr] md:gap-y-6">
        {project.blocks.map((block) => (
          <div key={block.label} className="contents">
            <dt className="text-label pt-1 text-ink-muted">{block.label}</dt>
            <dd className="mb-3 md:mb-0">
              <ul className="flex flex-col gap-2.5">
                {block.body.map((line) => (
                  <li key={line} className="text-body flex gap-3 text-ink-secondary">
                    <span aria-hidden className="mt-[0.75em] h-px w-3 shrink-0 bg-line" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}

        <dt className="text-label pt-1 text-ink-muted">역할</dt>
        <dd className="text-body mb-3 text-ink-secondary md:mb-0">{project.role}</dd>

        {project.stack.length > 0 ? (
          <>
            <dt className="text-label pt-1.5 text-ink-muted">기술</dt>
            <dd className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <Pill key={tech}>{tech}</Pill>
              ))}
            </dd>
          </>
        ) : null}
      </dl>

      {result.map(({ m, n }) => (
        <ProjectMedia key={m.src} media={m} index={n} />
      ))}
    </div>
  );
}
