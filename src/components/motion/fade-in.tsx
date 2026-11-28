"use client";

import { motion, type HTMLMotionProps } from "motion/react";

import { enter } from "@/lib/motion";

type FadeInProps = HTMLMotionProps<"div"> & {
  delay?: number;
  duration?: number;
  /** Starting offset in px. Positive `x` slides in from the right. */
  x?: number;
  y?: number;
  blur?: number;
  /** Wait until the element scrolls into view instead of playing on mount. */
  inView?: boolean;
};

const visible = { opacity: 1, x: 0, y: 0, filter: "blur(0px)" };

/** Opacity + offset + blur entrance. The building block for secondary UI. */
export function FadeIn({
  delay = 0,
  duration = 1.1,
  x = 0,
  y = 16,
  blur = 8,
  inView = false,
  children,
  ...props
}: FadeInProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x, y, filter: `blur(${blur}px)` }}
      {...(inView
        ? { whileInView: visible, viewport: { once: true, amount: 0.3 } }
        : { animate: visible })}
      transition={enter(delay, duration)}
      {...props}
    >
      {children}
    </motion.div>
  );
}
