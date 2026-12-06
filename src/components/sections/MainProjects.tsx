"use client";

import { getProject, shortTitle } from "@/content/portfolio";
import { useModeCopy } from "@/components/mode/ModeProvider";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectBody } from "@/components/project/ProjectBody";

export function MainProjects() {
  const items = useModeCopy().mainProjectIds.map(getProject);

  return (
    <Section
      id="work"
      index="02"
      label="Main Work"
      aside={
        <ol className="flex flex-col gap-1.5 font-mono text-xs text-ink-muted">
          {items.map((p, i) => (
            <li key={p.id}>
              <a
                href={`#${p.id}`}
                className="transition-colors duration-200 ease-out hover:text-accent"
              >
                {String(i + 1).padStart(2, "0")}&nbsp;&nbsp;{shortTitle(p)}
              </a>
            </li>
          ))}
        </ol>
      }
    >
      <div className="flex flex-col">
        {items.map((project, i) => (
          <article
            key={project.id}
            id={project.id}
            className="scroll-mt-24 border-b border-line py-14 first:pt-0 last:border-b-0 last:pb-0"
          >
            <Reveal>
              <p className="font-mono text-xs font-semibold text-ink-muted">
                {String(i + 1).padStart(2, "0")} &nbsp;/&nbsp; {project.meta}
              </p>
              <h3 className="text-h2 mt-3 text-ink">{project.title}</h3>
              <p className="mt-3 text-lg font-extrabold tracking-tight text-accent md:text-xl">
                {project.summary}
              </p>
              <div className="mt-8">
                <ProjectBody project={project} />
              </div>
            </Reveal>
          </article>
        ))}
      </div>
    </Section>
  );
}
