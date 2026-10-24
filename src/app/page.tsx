import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { MainProjects } from "@/components/sections/MainProjects";
import { CategoryCards } from "@/components/sections/CategoryCards";
import { AboutCard } from "@/components/sections/AboutCard";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <AboutCard />
        <MainProjects />
        <CategoryCards />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
