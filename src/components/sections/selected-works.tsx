import { FadeIn } from "@/components/motion/fade-in";
import { SplitReveal } from "@/components/motion/split-reveal";
import { WorkCard } from "@/components/works/work-card";
import { selectedWorks } from "@/config/works";

/** Editorial grid of the strongest projects, two per row. */
export function SelectedWorks() {
  return (
    <section
      id="trabalhos"
      className="relative overflow-hidden bg-paper py-24 md:py-32"
      style={{
        backgroundImage:
          "radial-gradient(60% 45% at 50% 30%, color-mix(in oklab, var(--color-brand-mist) 70%, transparent), transparent 70%)",
      }}
    >
      <header className="mx-auto mb-14 flex max-w-6xl flex-col items-center px-5 text-center md:mb-20">
        <FadeIn inView y={10}>
          <p className="font-serif text-xl italic text-ink/55 md:text-2xl">/ Melhores projetos</p>
        </FadeIn>
        <h2 className="mt-3 text-ink">
          <SplitReveal
            text="Trabalhos selecionados"
            className="block text-[clamp(2.6rem,6.5vw,6.5rem)] font-medium leading-[0.98] tracking-[-0.035em] lg:whitespace-nowrap"
          />
        </h2>
      </header>

      <div className="mx-auto grid max-w-[90rem] gap-x-10 gap-y-20 px-5 sm:px-8 lg:grid-cols-2 xl:px-12">
        {selectedWorks.map((work, index) => (
          <FadeIn key={work.slug} inView y={50} blur={0} delay={index * 0.12} duration={1.2}>
            <WorkCard work={work} />
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
