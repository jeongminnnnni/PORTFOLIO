"use client";

import Link from "next/link";
import { useModeCopy } from "@/components/mode/ModeProvider";
import { categories, getProject, projectsIn, shortTitle } from "@/content/portfolio";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

export function CategoryCards() {
  const order = useModeCopy().categoryOrder;
  const sorted = [...categories].sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));

  return (
    <Section id="categories" index="03" label="All Projects">
      <ul className="grid grid-cols-1 gap-4">
        {sorted.map((c, i) => {
          const featured = getProject(c.featuredId);
          return (
            <li key={c.id}>
              <Reveal delay={i * 0.05}>
                <Link
                  href={`/projects/${c.id}`}
                  className="group flex flex-col rounded-2xl border border-line bg-surface p-6 transition-colors duration-200 ease-out hover:border-accent/40 md:p-8"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-h2 text-ink transition-colors duration-200 group-hover:text-accent">
                      {c.name}
                    </h3>
                    <span className="shrink-0 font-mono text-xs font-semibold text-ink-muted">
                      {projectsIn(c.id).length}개 프로젝트
                    </span>
                  </div>
                  <p className="text-body mt-2 text-ink-secondary">{c.capability}</p>

                  <div className="mt-6 border-t border-line pt-5">
                    <p className="text-label text-ink-muted">대표 프로젝트</p>
                    <p className="mt-2.5 text-[15px] font-bold text-ink">{shortTitle(featured)}</p>
                    <p className="mt-1 text-sm font-semibold text-accent">{c.featuredResult}</p>
                  </div>

                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-ink">
                    전체 보기
                    <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </Link>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
