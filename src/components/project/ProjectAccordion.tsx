"use client";

import { useEffect } from "react";
import { shortTitle, type Project } from "@/content/portfolio";
import { ProjectBody } from "@/components/project/ProjectBody";

/** Opens the <details> whose id matches the URL hash, so /projects/ai#menu-ai lands expanded. */
function useOpenOnHash() {
  useEffect(() => {
    const open = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const el = id ? document.getElementById(id) : null;
      if (el instanceof HTMLDetailsElement) {
        el.open = true;
        el.scrollIntoView({ block: "start" });
      }
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);
}

export function ProjectAccordion({ projects }: { projects: Project[] }) {
  useOpenOnHash();

  return (
    <div className="flex flex-col gap-4">
      {projects.map((project, i) => (
        <details
          key={project.id}
          id={project.id}
          className="group scroll-mt-24 rounded-2xl bg-surface px-5 shadow-card transition-shadow duration-200 hover:shadow-card-hover open:hover:shadow-card md:px-7"
        >
          <summary className="flex cursor-pointer list-none items-start gap-4 py-5 md:py-6 [&::-webkit-details-marker]:hidden">
            <div className="min-w-0 flex-1">
              <p className="font-mono text-xs font-semibold text-ink-muted">
                {String(i + 1).padStart(2, "0")} &nbsp;/&nbsp; {project.meta}
              </p>
              <h2 className="mt-2 text-lg font-bold leading-snug text-ink transition-colors duration-200 group-hover:text-accent md:text-xl">
                {shortTitle(project)}
              </h2>
              <p className="text-body mt-2 text-ink-secondary">{project.summary}</p>
            </div>
            <span
              aria-hidden
              className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-line-subtle text-ink-muted transition-transform duration-200 group-open:rotate-45"
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-none stroke-current" strokeWidth="2.5" strokeLinecap="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
          </summary>
          <div className="pb-10 pt-2">
            <ProjectBody project={project} />
          </div>
        </details>
      ))}
    </div>
  );
}
