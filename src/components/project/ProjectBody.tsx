import type { Project } from "@/content/portfolio";
import { Pill } from "@/components/ui/Pill";

/** Project details in reading order: blocks, then 역할, then 기술. */
export function ProjectBody({ project }: { project: Project }) {
  return (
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
  );
}
