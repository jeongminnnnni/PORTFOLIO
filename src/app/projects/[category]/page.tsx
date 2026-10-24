import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, profile, projectsIn } from "@/content/portfolio";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { ProjectAccordion } from "@/components/project/ProjectAccordion";

type Props = { params: Promise<{ category: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const c = categories.find((item) => item.id === category);
  if (!c) return {};
  const title = `${c.name} | ${profile.name}`;
  return {
    title,
    description: c.capability,
    openGraph: { title, description: c.capability, type: "website", locale: "ko_KR" },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const c = categories.find((item) => item.id === category);
  if (!c) notFound();

  // The card's featured project leads the page.
  const items = projectsIn(c.id).sort(
    (a, b) => Number(b.id === c.featuredId) - Number(a.id === c.featuredId),
  );
  const others = categories.filter((item) => item.id !== c.id);

  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-3xl flex-1 px-5 pb-16 pt-28 md:px-8 md:pt-36">
        <Link
          href="/#categories"
          className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-ink-muted transition-colors duration-200 hover:text-accent"
        >
          <span aria-hidden>←</span> 메인으로
        </Link>

        <p className="text-label mt-10 text-ink-muted">
          <span className="text-accent">Projects</span> / {items.length}개
        </p>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-ink md:text-4xl">{c.name}</h1>
        <p className="text-body mt-3 text-ink-secondary">{c.capability}</p>
        <p className="mt-2 text-sm text-ink-muted">항목을 누르면 내용이 펼쳐집니다.</p>

        <div className="mt-10">
          <ProjectAccordion projects={items} />
        </div>

        <nav aria-label="다른 카테고리" className="mt-16">
          <p className="text-label text-ink-muted">다른 카테고리</p>
          <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {others.map((o) => (
              <li key={o.id}>
                <Link
                  href={`/projects/${o.id}`}
                  className="group flex items-center justify-between rounded-xl border border-line bg-surface px-5 py-4 text-[15px] font-bold text-ink transition-colors duration-200 hover:border-accent/40 hover:text-accent"
                >
                  {o.name}
                  <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </main>
      <Footer />
    </>
  );
}
