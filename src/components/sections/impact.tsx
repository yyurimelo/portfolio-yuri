"use client";

import { motion } from "motion/react";
import { Zap } from "lucide-react";

import { FadeIn } from "@/components/motion/fade-in";
import { EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/utils";

type Problem = {
  label: string;
  /** Icon badge color. */
  color: string;
  /** Desktop position around the statement. */
  place: string;
  tilt: number;
};

/** What a client gets, in a few words. */
const problems: Problem[] = [
  { label: "Sites que impressionam", color: "#2b5cff", place: "left-[2%] top-[10%]", tilt: -6 },
  { label: "Automação com IA", color: "#ff6a1f", place: "left-[6%] top-[44%]", tilt: 4 },
  { label: "Sistemas sob medida", color: "#0a0e1a", place: "left-[1%] top-[78%]", tilt: -3 },
  { label: "Performance e SEO", color: "#f5b100", place: "right-[2%] top-[8%]", tilt: 5 },
  { label: "Integrações e APIs", color: "#e2479b", place: "right-[6%] top-[44%]", tilt: -4 },
  { label: "Entrega rápida", color: "#18b26b", place: "right-[1%] top-[78%]", tilt: 3 },
];

/** One statement, with what I deliver floating around it. */
export function Impact() {
  return (
    <section aria-labelledby="impacto-title" className="relative overflow-hidden bg-paper py-16 md:py-20">
      <div className="relative mx-auto max-w-[84rem] px-5 sm:px-8 2xl:min-h-[26rem]">
        <div className="mx-auto max-w-3xl text-center 2xl:max-w-[46rem] 2xl:pt-6">
          <FadeIn inView y={10}>
            <p className="font-serif text-xl italic text-ink/55 md:text-2xl">Na prática</p>
          </FadeIn>
          <FadeIn inView y={20} delay={0.1}>
            <h2
              id="impacto-title"
              className="mt-4 text-[clamp(1.9rem,3.2vw,3.4rem)] font-medium leading-[1.12] tracking-[-0.03em] text-ink"
            >
              Resolvo dores reais de produto: do trabalho manual que trava o time à tela lenta que
              afasta o usuário, <span className="text-ink/35">com código que vira resultado medido.</span>
            </h2>
          </FadeIn>
        </div>

        <ul className="mx-auto mt-10 flex max-w-xl flex-wrap justify-center gap-2.5 2xl:mt-0 2xl:block 2xl:max-w-none">
          {problems.map((problem, index) => (
            <motion.li
              key={problem.label}
              className={cn("2xl:absolute", problem.place)}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.3 + index * 0.08 }}
            >
              {/* Tilt only where the pills float around the text; a gentle bob,
                  offset per pill so they never move in sync. */}
              <div
                className="flex animate-float items-center gap-2.5 rounded-full bg-white py-2.5 pl-2.5 pr-5 text-[0.95rem] font-medium text-ink shadow-[0_14px_30px_-14px_rgb(10_20_60/0.35)] ring-1 ring-ink/5 motion-reduce:animate-none 2xl:[rotate:var(--tilt)]"
                style={{ animationDelay: `${index * -0.9}s`, "--tilt": `${problem.tilt}deg` } as React.CSSProperties}
              >
                <span className="grid size-7 place-items-center rounded-full text-white" style={{ background: problem.color }}>
                  <Zap className="size-3.5 fill-current" aria-hidden />
                </span>
                {problem.label}
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
