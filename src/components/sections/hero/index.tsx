"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

import { FadeIn } from "@/components/motion/fade-in";
import { SplitReveal } from "@/components/motion/split-reveal";
import { siteConfig } from "@/config/site";
import { usePauseOffscreen } from "@/hooks/use-pause-offscreen";
import { usePointerParallax } from "@/hooks/use-pointer-parallax";
import { heroTimeline } from "@/lib/motion";

import { AvailabilityBadge } from "./availability-badge";
import { HeroBackground } from "./hero-background";
import { HeroCta } from "./hero-cta";
import { HeroHeading } from "./hero-heading";
import { HeroPortrait } from "./hero-portrait";
import { HeroProof } from "./hero-proof";

/**
 * Composition only: each child owns its entrance, this component owns depth.
 * Pointer and scroll parallax are applied on wrapper layers so they never
 * fight with the entrance animations underneath.
 */
export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const pointer = usePointerParallax();
  usePauseOffscreen(sectionRef);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const headingX = useTransform(pointer.x, [-0.5, 0.5], [10, -10]);
  const headingY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const headingOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const portraitX = useTransform(pointer.x, [-0.5, 0.5], [-18, 18]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 90]);

  const detailsX = useTransform(pointer.x, [-0.5, 0.5], [-6, 6]);
  const detailsY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const detailsOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="relative isolate h-svh min-h-[640px] overflow-hidden"
    >
      <HeroBackground pointerX={pointer.x} pointerY={pointer.y} />

      <motion.div
        className="absolute inset-x-0 top-[clamp(5.5rem,12.5svh,8rem)] z-30 px-4"
        style={{ x: headingX, y: headingY, opacity: headingOpacity }}
      >
        <HeroHeading />
      </motion.div>

      <motion.div
        className="absolute bottom-0 left-1/2 z-20 h-[min(52svh,560px)] -translate-x-[40%] md:-translate-x-1/2 md:h-[min(63svh,740px)]"
        style={{ x: portraitX, y: portraitY }}
      >
        <HeroPortrait />
      </motion.div>

      <motion.div
        className="absolute inset-0 z-30 mx-auto max-w-screen-2xl"
        style={{ x: detailsX, y: detailsY, opacity: detailsOpacity }}
      >
        <FadeIn
          x={-32}
          y={0}
          delay={heroTimeline.details}
          className="absolute bottom-28 left-1/2 w-max -translate-x-1/2 md:bottom-auto md:left-8 md:top-[56%] md:translate-x-0"
        >
          <AvailabilityBadge />
        </FadeIn>

        <div className="absolute right-[5%] top-[53%] hidden w-[17rem] md:block xl:right-[6%] xl:w-[22.5rem]">
          <SplitReveal
            as="p"
            text={siteConfig.intro}
            delay={heroTimeline.details + 0.1}
            step={0.018}
            duration={0.9}
            className="text-[1.05rem] leading-[1.45] text-ink/85"
          />
        </div>

        <FadeIn
          delay={heroTimeline.details + 0.3}
          className="absolute bottom-10 left-8 hidden lg:block"
        >
          <HeroProof />
        </FadeIn>

        <FadeIn
          delay={heroTimeline.details + 0.4}
          className="absolute bottom-8 left-1/2 w-max -translate-x-1/2 md:bottom-14 md:left-auto md:right-[12%] md:translate-x-0"
        >
          <HeroCta />
        </FadeIn>
      </motion.div>
    </section>
  );
}
