import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { About } from "@/components/sections/about";
import { Hero } from "@/components/sections/hero";
import { Impact } from "@/components/sections/impact";
import { Process } from "@/components/sections/process";
import { Projects } from "@/components/sections/projects";
import { SelectedWorks } from "@/components/sections/selected-works";
import { StackMarquee } from "@/components/sections/stack-marquee";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <StackMarquee />
        <Projects />
        <Impact />
        <Process />
        <SelectedWorks />
        <About />
      </main>
      <SiteFooter />
    </>
  );
}
