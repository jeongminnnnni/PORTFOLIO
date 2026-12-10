"use client";

import Image from "next/image";
import Link from "next/link";
import { useModeCopy } from "@/components/mode/ModeProvider";
import { categories, projectsIn } from "@/content/portfolio";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

export function CategoryCards() {
  const order = useModeCopy().categoryOrder;
  const sorted = [...categories].sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));

  return (
    <Section id="categories" index="03" label="All Projects">
      <ul className="grid grid-cols-1 gap-4">
        {sorted.map((c, i) => (
          <li key={c.id}>
            <Reveal delay={i * 0.05}>
              <Link
                href={`/projects/${c.id}`}
                className="group flex items-center gap-5 rounded-2xl bg-surface p-6 shadow-card transition-shadow duration-200 ease-out hover:shadow-card-hover md:gap-8 md:p-8"
              >
                <div className="min-w-0 flex-1">
                  <span className="font-mono text-xs font-semibold text-ink-muted">
                    {projectsIn(c.id).length}개 프로젝트
                  </span>
                  <h3 className="text-h2 mt-2 text-ink transition-colors duration-200 group-hover:text-accent">
                    {c.name}
                  </h3>
                  <p className="text-body mt-2 text-ink-secondary">{c.capability}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-ink">
                    전체 보기
                    <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </div>
                <Image
                  src={c.icon}
                  alt=""
                  width={320}
                  height={320}
                  sizes="(min-width: 768px) 160px, 112px"
                  className="h-28 w-28 shrink-0 transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:scale-105 md:h-40 md:w-40"
                />
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
