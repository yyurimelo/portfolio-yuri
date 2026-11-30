import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { FadeIn } from "@/components/motion/fade-in";
import { SplitReveal } from "@/components/motion/split-reveal";
import type { Project } from "@/config/projects";

import { covers } from "../covers";

type ProjectHeroProps = {
  project: Project;
  /** 1-based position among all projects, shown as "03 / 07". */
  position: number;
  total: number;
};

const pad = (value: number) => String(value).padStart(2, "0");

/**
 * Editorial case-study header: navigation row, the name set large, a lede
 * with the links beside it, then a ruled strip of facts above the cover.
 */
export function ProjectHero({ project, position, total }: ProjectHeroProps) {
  const Cover = covers[project.slug];

  const facts = [
    { label: "Período", value: project.period },
    { label: "Papel", value: project.role },
    { label: "Stack", value: project.stack.slice(0, 4).join(" · ") },
  ];

  return (
    <header className="mx-auto max-w-6xl px-5 pt-28 sm:px-8 md:pt-36">
      <FadeIn y={8} className="flex items-center justify-between text-sm">
        <Link
          href="/#projetos"
          className="group inline-flex items-center gap-2 font-medium text-ink/55 transition-colors hover:text-ink"
        >
          <ArrowLeft
            aria-hidden
            className="size-4 transition-transform duration-300 group-hover:-translate-x-1"
          />
          Todos os projetos
        </Link>
        <span className="tabular-nums text-ink/40">
          {pad(position)} <span className="text-ink/20">/</span> {pad(total)}
        </span>
      </FadeIn>

      <h1 className="mt-14 text-ink md:mt-20">
        <SplitReveal
          text={project.title}
          immediate
          delay={0.1}
          className="block font-serif text-[clamp(4.25rem,13vw,11rem)] italic leading-[0.95] tracking-[-0.02em]"
        />
      </h1>

      <div className="mt-8 grid gap-8 md:mt-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-16">
        <SplitReveal
          as="p"
          text={project.summary}
          immediate
          delay={0.3}
          step={0.012}
          duration={0.9}
          className="block max-w-2xl text-[clamp(1.15rem,1.7vw,1.4rem)] leading-[1.5] text-ink/70"
        />

        {project.links.length > 0 && (
          <FadeIn delay={0.5} className="flex flex-wrap gap-2 md:justify-end">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex h-11 items-center gap-1.5 rounded-full bg-ink px-5 text-sm font-medium text-white transition-colors duration-300 hover:bg-brand"
              >
                {link.label}
                <ArrowUpRight
                  aria-hidden
                  className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            ))}
          </FadeIn>
        )}
      </div>

      <dl className="mt-12 grid grid-cols-1 border-t border-ink/10 sm:grid-cols-3 md:mt-16">
        {facts.map((fact, index) => (
          <FadeIn
            key={fact.label}
            delay={0.55 + index * 0.08}
            y={10}
            className="border-b border-ink/10 py-5 sm:border-b-0 sm:pr-6"
          >
            <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/40">
              {fact.label}
            </dt>
            <dd className="mt-2 text-[0.95rem] font-medium leading-snug text-ink">{fact.value}</dd>
          </FadeIn>
        ))}
      </dl>

      <FadeIn delay={0.7} y={50} blur={14} duration={1.5} className="mt-6 md:mt-10">
        <div className="overflow-hidden rounded-[1.75rem] shadow-[0_50px_100px_-50px_rgb(10_20_60/0.55)] ring-1 ring-ink/5">
          <Cover active hero />
        </div>
      </FadeIn>
    </header>
  );
}
