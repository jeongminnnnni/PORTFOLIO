import type { Metadata } from "next";
import Link from "next/link";
import { about, profile } from "@/content/portfolio";
import { Header } from "@/components/sections/Header";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Experience } from "@/components/sections/Experience";
import { Education } from "@/components/sections/Education";
import { Footer } from "@/components/sections/Footer";

const title = `About | ${profile.name}`;

export const metadata: Metadata = {
  title,
  description: about.lead,
  openGraph: { title, description: about.lead, type: "website", locale: "ko_KR" },
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="flex-1 pt-20">
        <div className="mx-auto max-w-5xl px-5 pt-8 md:px-8 md:pt-16">
          <Link
            href="/#about"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-ink-muted transition-colors duration-200 hover:text-accent"
          >
            <span aria-hidden>←</span> 메인으로
          </Link>
        </div>
        <About />
        <Skills />
        <Experience />
        <Education />
      </main>
      <Footer />
    </>
  );
}
