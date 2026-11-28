"use client";

import { motion, stagger, type Variants } from "motion/react";

import { cn } from "@/lib/utils";
import { EASE_OUT } from "@/lib/motion";

type SplitRevealProps = {
  text: string;
  as?: "h1" | "h2" | "p" | "span";
  className?: string;
  delay?: number;
  /** Seconds between words. */
  step?: number;
  duration?: number;
};

const word: Variants = {
  hidden: { y: "115%", rotate: 4 },
  visible: (duration: number) => ({
    y: "0%",
    rotate: 0,
    transition: { duration, ease: EASE_OUT },
  }),
};

/**
 * Masked word-by-word reveal: each word slides up from behind its own clip.
 * Plays once, the first time the text enters the viewport.
 * Screen readers get the full sentence through `aria-label`.
 */
export function SplitReveal({
  text,
  as = "span",
  className,
  delay = 0,
  step = 0.08,
  duration = 1.1,
}: SplitRevealProps) {
  const Tag = motion[as];
  const words = text.split(" ");

  return (
    <Tag
      aria-label={text}
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      transition={{ delayChildren: stagger(step, { startDelay: delay }) }}
    >
      {words.map((value, index) => (
        <span
          key={`${value}-${index}`}
          aria-hidden
          className={cn(
            // Breathing room on every side so italic overhangs, ascenders and
            // descenders are not clipped by the mask; negative margins cancel it
            // out in the layout.
            "-mx-[0.1em] -mb-[0.14em] -mt-[0.1em] inline-block overflow-hidden px-[0.1em] pb-[0.14em] pt-[0.1em] align-bottom",
            index < words.length - 1 && "mr-[0.14em]",
          )}
        >
          <motion.span
            className="inline-block origin-bottom-left will-change-transform"
            variants={word}
            custom={duration}
          >
            {value}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
