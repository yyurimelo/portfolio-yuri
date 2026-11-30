"use client";

import { Fragment, useSyncExternalStore } from "react";
import { motion, type Variants } from "motion/react";

import { FadeIn } from "@/components/motion/fade-in";
import { SplitReveal } from "@/components/motion/split-reveal";
import { EASE_OUT } from "@/lib/motion";
import { Testimonials } from "@/components/sections/testimonials";
import { cn } from "@/lib/utils";

type Link = {
  /** SVG path in a 100×100 box. */
  path: string;
  /** Where the connector box sits, relative to the card it starts from. */
  box: string;
};

const steps: { title: string; text: string; tilt: number; offset: string; link?: Link }[] = [
  {
    title: "Entender",
    text: "Mergulho no problema, nos usuários e nas regras de negócio antes da primeira linha de código.",
    tilt: -5,
    offset: "lg:mt-24",
    // From card 1's top-right corner, arcing up onto card 2.
    link: { path: "M6 94 C 4 46, 40 10, 94 8", box: "-right-[17%] -top-[14%] h-[34%] w-[36%]" },
  },
  {
    title: "Construir",
    text: "Arquitetura, API e interface pensadas juntas, com código tipado, testado e fácil de evoluir.",
    tilt: 4,
    offset: "lg:mt-4",
    // From card 2's right edge, looping down onto card 3.
    link: {
      path: "M4 20 C 34 20, 52 16, 58 40 C 64 64, 50 82, 92 90",
      box: "-right-[15%] top-[40%] h-[34%] w-[30%]",
    },
  },
  {
    title: "Entregar",
    text: "Deploy com CI/CD, métricas e ajustes contínuos até o produto rodar bem em produção.",
    tilt: -3,
    offset: "lg:mt-28",
  },
];

const WIDE = "(min-width: 1024px)";

/** Tilts and curly connectors are a desktop flourish; phones get a clean stack. */
function useWide() {
  return useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia(WIDE);
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    },
    () => window.matchMedia(WIDE).matches,
    () => true,
  );
}

const card: Variants = {
  hidden: { opacity: 0, y: 60, rotate: 0 },
  visible: (step: { tilt: number; index: number }) => ({
    opacity: 1,
    y: 0,
    rotate: step.tilt,
    transition: { duration: 1.1, ease: EASE_OUT, delay: 0.1 + step.index * 0.14 },
  }),
};

/** Three tilted cards joined by hand-drawn connectors that draw themselves in. */
export function Process() {
  const wide = useWide();

  return (
    <section
      id="processo"
      aria-labelledby="processo-title"
      className="relative overflow-hidden bg-paper pb-12 pt-24 md:pb-20 md:pt-32"
      style={{
        backgroundImage:
          "radial-gradient(45% 40% at 50% 50%, color-mix(in oklab, var(--color-brand-mist) 80%, transparent), transparent 75%)",
      }}
    >
      <header className="mx-auto mb-12 flex max-w-5xl flex-col items-center px-5 text-center md:mb-20">
        <FadeIn inView y={10}>
          <p className="font-serif text-xl italic text-ink/55 md:text-2xl">/ Como eu trabalho</p>
        </FadeIn>
        <h2 id="processo-title" className="mt-3 text-ink">
          <SplitReveal
            text="Do problema ao produto no ar"
            className="block text-[clamp(2.4rem,5.5vw,4.75rem)] font-medium leading-[1] tracking-[-0.035em] lg:whitespace-nowrap"
          />
        </h2>
      </header>

      <motion.ol
        className="mx-auto flex max-w-md flex-col px-5 sm:px-8 lg:grid lg:max-w-6xl lg:grid-cols-3 lg:items-start lg:gap-5"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
      >
        {steps.map((step, index) => (
          <Fragment key={step.title}>
            <motion.li
              custom={{ tilt: wide ? step.tilt : 0, index }}
              variants={card}
              whileHover={wide ? { rotate: 0, y: -10, transition: { duration: 0.5, ease: EASE_OUT } } : undefined}
              // Earlier cards sit above later ones so their connectors draw on top.
              style={{ zIndex: steps.length - index }}
              className={cn(
                "relative flex flex-col gap-10 rounded-[1.75rem] bg-[#f1f3f7] p-7 shadow-[0_30px_60px_-35px_rgb(10_20_60/0.35)] ring-1 ring-white",
                "lg:aspect-[4/4.6] lg:justify-between lg:gap-0 lg:rounded-[2rem] lg:p-9",
                step.offset,
              )}
            >
              <span className="text-[clamp(3rem,6vw,5rem)] leading-none tracking-[-0.04em] text-ink/90">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-[clamp(1.6rem,2.6vw,2.25rem)] font-medium leading-tight tracking-[-0.02em] text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-xs text-[0.98rem] leading-relaxed text-ink/60">{step.text}</p>
              </div>

              {step.link && wide && (
                <Connector path={step.link.path} className={step.link.box} delay={0.9 + index * 0.35} />
              )}
            </motion.li>

            {index < steps.length - 1 && <MobileLink delay={0.5 + index * 0.25} />}
          </Fragment>
        ))}
      </motion.ol>

      <Testimonials />
    </section>
  );
}

type ConnectorProps = { path: string; className: string; delay: number };

/** A loose hand-drawn line with a ring at each end, drawn on scroll. */
function Connector({ path, className, delay }: ConnectorProps) {
  const draw = { duration: 1.1, ease: EASE_OUT, delay };
  const [start, end] = endpoints(path);

  return (
    <svg
      aria-hidden
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      fill="none"
      className={cn("pointer-events-none absolute overflow-visible", className)}
    >
      <motion.path
        d={path}
        stroke="var(--color-brand)"
        strokeWidth="1.5"
        strokeLinecap="round"
        variants={{ hidden: { pathLength: 0, opacity: 0 }, visible: { pathLength: 1, opacity: 1, transition: draw } }}
      />
      <Ring at={start} delay={delay} />
      <Ring at={end} delay={delay + 1} />
    </svg>
  );
}

/** Rings are drawn in HTML space so they stay round when the SVG stretches. */
function Ring({ at: [x, y], delay }: { at: [number, number]; delay: number }) {
  return (
    <foreignObject x={x} y={y} width="1" height="1" className="overflow-visible">
      <motion.span
        className="block size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-brand bg-paper"
        variants={{ hidden: { scale: 0 }, visible: { scale: 1, transition: { duration: 0.35, ease: EASE_OUT, delay } } }}
      />
    </foreignObject>
  );
}

/** Short vertical connector between stacked cards on phones. */
function MobileLink({ delay }: { delay: number }) {
  return (
    <li aria-hidden className="flex h-14 flex-col items-center lg:hidden">
      <motion.span
        className="w-0.5 flex-1 origin-top rounded-full bg-brand/70"
        variants={{ hidden: { scaleY: 0 }, visible: { scaleY: 1, transition: { duration: 0.6, ease: EASE_OUT, delay } } }}
      />
      <motion.span
        className="size-3 rounded-full border-2 border-brand bg-paper"
        variants={{ hidden: { scale: 0 }, visible: { scale: 1, transition: { duration: 0.35, ease: EASE_OUT, delay: delay + 0.5 } } }}
      />
    </li>
  );
}

/** First and last points of a simple "M x y ... x y" path. */
function endpoints(path: string): [[number, number], [number, number]] {
  const nums = path.match(/-?\d+(\.\d+)?/g)!.map(Number);
  return [
    [nums[0], nums[1]],
    [nums[nums.length - 2], nums[nums.length - 1]],
  ];
}
