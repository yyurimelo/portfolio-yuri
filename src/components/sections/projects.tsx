import { FadeIn } from "@/components/motion/fade-in";
import { SplitReveal } from "@/components/motion/split-reveal";
import { ProjectsCarousel } from "@/components/projects/projects-carousel";
import { projects } from "@/config/projects";

export function Projects() {
  return (
    <section id="projetos" className="relative overflow-hidden bg-paper pb-24 pt-16 md:pb-32 md:pt-24">
      <header className="mx-auto mb-10 flex max-w-3xl flex-col items-center px-5 text-center md:mb-14">
        <FadeIn inView y={10}>
          <p className="font-serif text-lg italic text-ink/50">/ Projetos selecionados</p>
        </FadeIn>
        <h2 className="mt-3 text-ink">
          <SplitReveal
            text="Ideias que viraram"
            className="block text-[clamp(2.4rem,6vw,5rem)] font-medium leading-[0.95] tracking-[-0.035em]"
          />
          <SplitReveal
            text="produto."
            delay={0.2}
            className="block font-serif text-[clamp(3rem,8vw,7rem)] italic leading-[0.95]"
          />
        </h2>
      </header>

      <FadeIn inView y={60} blur={12} duration={1.4}>
        <ProjectsCarousel projects={projects} />
      </FadeIn>

      <FadeIn inView delay={0.3}>
        <p className="mt-6 text-center text-sm text-ink/45">
          Arraste para explorar · clique para abrir o projeto
        </p>
      </FadeIn>
    </section>
  );
}
