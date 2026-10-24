import Link from "next/link";
import { about, education, experience } from "@/content/portfolio";
import { Section } from "@/components/ui/Section";

export function AboutCard() {
  const current = experience[0];
  const school = education[0];

  return (
    <Section id="about" index="01" label="About">
      <Link
        href="/about"
        className="group flex flex-col rounded-2xl border border-line bg-surface p-6 transition-colors duration-200 ease-out hover:border-accent/40 md:p-8"
      >
        <p className="text-h2 text-ink">{about.lead}</p>
        <dl className="mt-6 grid grid-cols-1 gap-x-6 gap-y-2 border-t border-line pt-5 md:grid-cols-[5rem_1fr]">
          <dt className="text-label pt-1 text-ink-muted">경력</dt>
          <dd className="text-body mb-2 text-ink-secondary md:mb-0">
            {current.org}, {current.role}, {current.period}
          </dd>
          <dt className="text-label pt-1 text-ink-muted">학력</dt>
          <dd className="text-body text-ink-secondary">
            {school.title}, {school.detail}
          </dd>
        </dl>
        <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-ink">
          경력, 역량, 학력 자세히 보기
          <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1">
            →
          </span>
        </span>
      </Link>
    </Section>
  );
}
