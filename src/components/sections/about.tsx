import { ArrowRight } from "lucide-react";
import { FaGithub, FaInstagram, FaLinkedinIn } from "react-icons/fa6";

import { PhotoCard } from "@/components/about/photo-card";
import { FadeIn } from "@/components/motion/fade-in";
import { SplitReveal } from "@/components/motion/split-reveal";
import { journey, journeyStart, type JourneyStep } from "@/config/journey";
import { projects } from "@/config/projects";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const socialIcons = { LinkedIn: FaLinkedinIn, GitHub: FaGithub, Instagram: FaInstagram } as const;

const work = journey.filter((step) => step.kind === "work");
const study = journey.filter((step) => step.kind === "study");
const companies = new Set(work.map((step) => step.place)).size;
const years = Number(process.env.NEXT_PUBLIC_BUILD_YEAR) - Number(journeyStart);

const stats = [
  { value: `${years}+`, label: "anos escrevendo código" },
  { value: String(companies), label: "empresas" },
  { value: String(projects.length), label: "projetos no portfólio" },
];

/** Who I am: portrait, short bio, a few numbers and the journey since 2022. */
export function About() {
  return (
    <section id="sobre" aria-labelledby="sobre-title" className="bg-paper py-24 md:py-32">
      <header className="mx-auto mb-14 flex max-w-5xl flex-col items-center px-5 text-center md:mb-20">
        <FadeIn inView y={10}>
          <p className="font-serif text-xl italic text-ink/55 md:text-2xl">/ Quem sou eu</p>
        </FadeIn>
        <h2 id="sobre-title" className="mt-3 text-[clamp(2.4rem,5.5vw,4.75rem)] font-medium leading-[1] tracking-[-0.035em] text-ink">
          <SplitReveal text="Construindo produtos" className="lg:whitespace-nowrap" />{" "}
          <SplitReveal text={`desde ${journeyStart}`} delay={0.25} className="text-ink/35 lg:whitespace-nowrap" />
        </h2>
      </header>

      <div className="mx-auto grid max-w-6xl items-start gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 [&>*]:min-w-0">
        <div className="mx-auto w-full max-w-md lg:sticky lg:top-28">
          <FadeIn inView y={40} blur={0} duration={1.2}>
            <PhotoCard />
          </FadeIn>
          <FadeIn inView delay={0.2} className="mt-5 flex justify-center gap-2 lg:justify-start">
            {siteConfig.socials.map((social) => {
              const Icon = socialIcons[social.label];
              return (
                <a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="grid size-11 place-items-center rounded-full bg-white text-ink ring-1 ring-ink/8 transition-colors hover:bg-ink hover:text-white"
                >
                  <Icon className="size-4" aria-hidden />
                </a>
              );
            })}
          </FadeIn>
        </div>

        <div className="flex flex-col gap-12">
          <FadeIn inView y={16}>
            <p className="text-[clamp(1.15rem,1.6vw,1.35rem)] leading-relaxed text-ink/80">
              Desenvolvedor full stack que gosta de transformar ideia em produto: da modelagem do
              banco à última animação da interface. Comecei no técnico em informática do CEFET/RJ e,
              desde então, construo sistemas web e mobile, hoje com foco em produtos com IA, performance e uma experiência que encanta.
            </p>
          </FadeIn>

          <FadeIn inView y={16} delay={0.1}>
            <dl className="grid grid-cols-3 divide-x divide-ink/10 rounded-3xl bg-white/70 py-6 ring-1 ring-ink/6">
              {stats.map((stat) => (
                <div key={stat.label} className="px-4 text-center sm:px-6">
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="text-[clamp(2rem,4vw,2.75rem)] font-medium leading-none tracking-[-0.03em] text-ink">
                    {stat.value}
                  </dd>
                  <dd className="mt-2 text-xs leading-snug text-ink/55 sm:text-sm">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </FadeIn>

          <Timeline title="Experiência" steps={work} />
          <Timeline title="Formação" steps={study} />
        </div>
      </div>
    </section>
  );
}

function Timeline({ title, steps }: { title: string; steps: JourneyStep[] }) {
  return (
    <div>
      <FadeIn inView y={10}>
        <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/45">{title}</h3>
      </FadeIn>
      <ol className="mt-3">
        {steps.map((step, index) => (
          <FadeIn
            key={`${step.role}-${step.place}-${step.from}`}
            inView
            y={12}
            delay={index * 0.07}
            className="flex items-center justify-between gap-4 border-b border-ink/8 py-4"
          >
            <span className="min-w-0">
              <span className="block font-medium text-ink">{step.role}</span>
              <span className="text-sm text-ink/50">{step.place}</span>
            </span>
            <span className="flex shrink-0 items-center gap-2 text-sm tabular-nums text-ink/65">
              {step.from}
              <ArrowRight className="size-3.5 text-ink/30" aria-hidden />
              <span className={cn(step.to === "Hoje" && "rounded-full bg-brand/10 px-2 py-0.5 font-medium text-brand")}>
                {step.to}
              </span>
            </span>
          </FadeIn>
        ))}
      </ol>
    </div>
  );
}
