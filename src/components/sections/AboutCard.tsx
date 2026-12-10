"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  about,
  awards,
  education,
  experience,
  getProject,
  highlights,
  profile,
  shortTitle,
  skills,
} from "@/content/portfolio";
import { Section } from "@/components/ui/Section";
import { Emphasize } from "@/components/ui/Emphasize";
import { useModeCopy } from "@/components/mode/ModeProvider";

/** Soft lift used instead of borders to separate the panels (see globals.css). */
const lift = "shadow-card";

/** One shadowed panel with an English label on top. */
function Panel({ label, className = "", children }: { label?: string; className?: string; children: ReactNode }) {
  return (
    <div className={`rounded-2xl bg-surface p-5 md:p-6 ${lift} ${className}`}>
      {label ? <p className="text-label mb-3 text-ink-muted">{label}</p> : null}
      {children}
    </div>
  );
}

function Dash() {
  return <span aria-hidden className="mt-[0.7em] h-px w-2 shrink-0 bg-ink-muted/40" />;
}

/**
 * Everything about me, split into shadowed panels: profile and intro, philosophy,
 * then Experience · Key Projects · Awards · Skills · Education in small type.
 */
export function AboutCard() {
  const { aboutLead, mainProjectIds } = useModeCopy();

  // Projects shown in Main Work are on this page; the rest live on their category page.
  const hrefFor = (id: string) =>
    mainProjectIds.includes(id) ? `#${id}` : `/projects/${getProject(id).category}#${id}`;

  return (
    <Section id="about" index="01" label="About">
      <div className="flex flex-col gap-4 text-[13px] leading-relaxed text-ink-secondary">
        <Panel className="md:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-7">
            <Image
              src={profile.photo.src}
              width={profile.photo.width}
              height={profile.photo.height}
              alt={`${profile.name} 사진`}
              sizes="128px"
              className={`h-auto w-24 shrink-0 rounded-xl bg-line-subtle md:w-28 ${lift}`}
            />
            <div>
              <p className="font-mono text-xs font-semibold text-ink-muted">
                {profile.name} · {profile.nameEn}
              </p>
              <p className="text-h2 mt-2 text-ink">{aboutLead}</p>
            </div>
          </div>
          {about.body.map((paragraph) => (
            <p key={paragraph} className="mt-5 text-[14px] leading-relaxed">
              {paragraph}
            </p>
          ))}
        </Panel>

        <div className={`rounded-2xl bg-accent-subtle px-5 py-4 md:px-6 ${lift}`}>
          <p className="text-label text-accent">{about.philosophyLabel}</p>
          <p className="mt-2 text-[14px] font-semibold leading-relaxed text-ink">{about.philosophy}</p>
        </div>

        <Panel label="Experience">
          {experience.map((item) => (
            <div key={item.org + item.period}>
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="text-[14px] font-bold text-ink">{item.org}</span>
                <span>{item.role}</span>
                <span className="font-mono text-[11px] text-ink-muted">{item.period}</span>
                {item.ongoing ? (
                  <span className="rounded-full bg-accent-subtle px-2 py-0.5 font-mono text-[11px] font-semibold text-accent-hover">
                    재직 중
                  </span>
                ) : null}
              </p>
              <ul className="mt-1.5 flex flex-col gap-1">
                {item.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-2">
                    <Dash />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Panel>

        <Panel label="Key Projects">
          <ul className="flex flex-col gap-1">
            {highlights.map(({ id, result }) => (
              <li key={id} className="flex gap-2">
                <Dash />
                <span>
                  <Link
                    href={hrefFor(id)}
                    className="font-semibold text-ink underline decoration-ink-muted/30 underline-offset-4 transition-colors duration-200 hover:text-accent hover:decoration-accent"
                  >
                    {shortTitle(getProject(id))}
                  </Link>
                  <span className="mx-1.5 text-ink-muted">·</span>
                  <Emphasize text={result} />
                </span>
              </li>
            ))}
          </ul>
        </Panel>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Panel label="Awards">
            <ul className="flex flex-col gap-1">
              {awards.map((award) => (
                <li key={award} className="flex gap-2">
                  <Dash />
                  <span>
                    <Emphasize text={award} />
                  </span>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel label="Education">
            <ul className="flex flex-col gap-1.5">
              {education.map((row) => (
                <li key={row.title}>
                  <p className="font-semibold text-ink">{row.title}</p>
                  <p className="text-ink-muted">
                    <Emphasize text={row.detail} />
                  </p>
                </li>
              ))}
            </ul>
          </Panel>
        </div>

        <Panel label="Skills">
          <div className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
            {skills.map((group) => (
              <div key={group.title}>
                <p className="text-[12px] font-bold text-ink">{group.title}</p>
                <ul className="mt-1 flex flex-col gap-0.5">
                  {group.items.map((item) => (
                    <li key={item}>
                      <Emphasize text={item} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </Section>
  );
}
