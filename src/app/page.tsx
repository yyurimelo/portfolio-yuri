import { SiteHeader } from "@/components/layout/site-header";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { StackMarquee } from "@/components/sections/stack-marquee";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <StackMarquee />
        <Projects />
      </main>
    </>
  );
}
