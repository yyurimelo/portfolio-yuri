"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { EASE_OUT } from "@/lib/motion";
import { useSkipEntrance } from "@/lib/navigation-state";

type RotatingTextProps = {
  items: readonly string[];
  className?: string;
  /** Delay before the very first item animates in. */
  delay?: number;
  /** Seconds each item stays on screen. */
  interval?: number;
};

const CHAR_STEP = 0.028;

/**
 * Cycles through `items`, animating each character in with a soft blur rise.
 * Outgoing and incoming words share one grid cell, so they crossfade in place
 * without shifting the surrounding layout vertically.
 */
export function RotatingText({
  items,
  className,
  delay = 0,
  interval = 3.4,
}: RotatingTextProps) {
  const reduceMotion = useReducedMotion();
  const skipEntrance = useSkipEntrance();
  const [index, setIndex] = useState(0);
  const [hasCycled, setHasCycled] = useState(false);

  useEffect(() => {
    if (reduceMotion || items.length < 2) return;

    const firstTick = (delay + interval) * 1000;
    const timer = window.setTimeout(
      () => {
        setHasCycled(true);
        setIndex((current) => (current + 1) % items.length);
      },
      hasCycled ? interval * 1000 : firstTick,
    );
    return () => window.clearTimeout(timer);
  }, [index, items.length, interval, delay, hasCycled, reduceMotion]);

  const current = items[index];
  const startDelay = hasCycled ? 0.15 : delay;

  return (
    <span className={className}>
      <span className="sr-only">{items.join(", ")}</span>
      <span aria-hidden className="grid">
        <AnimatePresence initial={!skipEntrance}>
          <motion.span
            key={current}
            className="col-start-1 row-start-1 whitespace-nowrap"
          >
            {Array.from(current).map((char, charIndex) => (
              <motion.span
                key={charIndex}
                className="ios-no-blur inline-block"
                initial={{ opacity: 0, y: "0.32em", filter: "blur(12px)" }}
                animate={{ opacity: 1, y: "0em", filter: "blur(0px)", transitionEnd: { filter: "none" } }}
                exit={{
                  opacity: 0,
                  y: "-0.2em",
                  filter: "blur(10px)",
                  transition: { duration: 0.6, ease: EASE_OUT, delay: charIndex * 0.012 },
                }}
                transition={{
                  duration: 1,
                  ease: EASE_OUT,
                  delay: startDelay + charIndex * CHAR_STEP,
                }}
              >
                {char === " " ? " " : char}
              </motion.span>
            ))}
          </motion.span>
        </AnimatePresence>
      </span>
    </span>
  );
}
