"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { motion, stagger, type Variants } from "motion/react";

import { EASE_OUT } from "@/lib/motion";
import { useSkipEntrance } from "@/lib/navigation-state";

type SplitRevealProps = {
  text: string;
  as?: "h1" | "h2" | "p" | "span";
  className?: string;
  delay?: number;
  /** Seconds between words. */
  step?: number;
  duration?: number;
  /**
   * Above-the-fold text: animate with CSS from the first paint instead of
   * waiting for JavaScript to hydrate and detect it in view.
   */
  immediate?: boolean;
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
 * Per-word clip with breathing room on every side so italic overhangs,
 * ascenders and descenders are not clipped; negative margins cancel it out.
 */
const MASK =
  "-mx-[0.1em] -mb-[0.14em] -mt-[0.1em] inline-block overflow-hidden px-[0.1em] pb-[0.14em] pt-[0.1em] align-bottom";

/**
 * Masked word-by-word reveal: each word slides up from behind its own clip.
 * Plays once, the first time the text enters the viewport, and not at all
 * when the user comes back to the page with back/forward.
 *
 * Once the reveal is over the per-word masks are swapped for plain text:
 * fewer elements, nothing left on its own layer, and no risk of the browser
 * failing to repaint a word that sat inside a transformed clip.
 */
export function SplitReveal({
  text,
  as = "span",
  className,
  delay = 0,
  step = 0.08,
  duration = 1.1,
  immediate = false,
}: SplitRevealProps) {
  const skipEntrance = useSkipEntrance();
  const [settled, setSettled] = useState(skipEntrance);
  const timer = useRef<number | undefined>(undefined);
  const words = text.split(" ");

  const total = (delay + step * (words.length - 1) + duration) * 1000;

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // CSS mode: the animation is already running; swap to plain text after it.
  useEffect(() => {
    if (!immediate || settled) return;
    timer.current = window.setTimeout(() => setSettled(true), total + 80);
  }, [immediate, settled, total]);

  if (settled) {
    const Plain = as;
    return <Plain className={className}>{text}</Plain>;
  }

  if (immediate) {
    const Plain = as;
    return (
      <Plain aria-label={text} className={className}>
        {words.map((value, index) => (
          <Fragment key={`${value}-${index}`}>
            {index > 0 && " "}
            <span aria-hidden className={MASK}>
              <span
                className="animate-enter-word inline-block origin-bottom-left"
                style={
                  {
                    "--enter-duration": `${duration}s`,
                    animationDelay: `${delay + index * step}s`,
                  } as React.CSSProperties
                }
              >
                {value}
              </span>
            </span>
          </Fragment>
        ))}
      </Plain>
    );
  }

  const Tag = motion[as];

  return (
    <Tag
      aria-label={text}
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      transition={{ delayChildren: stagger(step, { startDelay: delay }) }}
      onAnimationStart={() => {
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setSettled(true), total + 80);
      }}
    >
      {words.map((value, index) => (
        <Fragment key={`${value}-${index}`}>
          {/* A real space (not margin) so line breaks and centering match the
              settled plain text exactly: no jump when the masks are removed. */}
          {index > 0 && " "}
          <span
            aria-hidden
            // Breathing room on every side so italic overhangs, ascenders and
            // descenders are not clipped by the mask; negative margins cancel
            // it out in the layout.
            className={MASK}
          >
            <motion.span
              className="inline-block origin-bottom-left"
              variants={word}
              custom={duration}
            >
              {value}
            </motion.span>
          </span>
        </Fragment>
      ))}
    </Tag>
  );
}
