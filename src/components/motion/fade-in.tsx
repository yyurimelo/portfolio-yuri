"use client";

import { motion, type HTMLMotionProps } from "motion/react";

import { enter } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { useSkipEntrance } from "@/lib/navigation-state";

type FadeInProps = HTMLMotionProps<"div"> & {
  delay?: number;
  duration?: number;
  /** Starting offset in px. Positive `x` slides in from the right. */
  x?: number;
  y?: number;
  /** Starting blur in px. Use 0 for large or animated content (blur is costly). */
  blur?: number;
  /** Wait until the element scrolls into view instead of playing on mount. */
  inView?: boolean;
};

/**
 * `transitionEnd` drops the filter once the entrance is done: even
 * `blur(0px)` keeps the element on an offscreen filter surface, which makes
 * everything animating inside it repaint on every frame.
 */
const visible = {
  opacity: 1,
  x: 0,
  y: 0,
  filter: "blur(0px)",
  transitionEnd: { filter: "none" },
};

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
  const skipEntrance = useSkipEntrance();

  // Mount entrances are plain CSS so they start at first paint, before
  // hydration. Only scroll-triggered reveals need Motion.
  if (!inView) {
    const { className, style, ...rest } = props;
    return (
      <motion.div
        className={skipEntrance ? className : cn("animate-enter", className)}
        style={{
          ...style,
          ["--enter-x" as string]: `${x}px`,
          ["--enter-y" as string]: `${y}px`,
          ["--enter-blur" as string]: `${blur}px`,
          ["--enter-duration" as string]: `${duration}s`,
          animationDelay: `${delay}s`,
        }}
        {...rest}
      >
        {children}
      </motion.div>
    );
  }

  const hidden = blur > 0 ? { opacity: 0, x, y, filter: `blur(${blur}px)` } : { opacity: 0, x, y };
  const shown = blur > 0 ? visible : { opacity: 1, x: 0, y: 0 };

  return (
    <motion.div
      initial={skipEntrance ? false : hidden}
      {...(inView && !skipEntrance
        ? { whileInView: shown, viewport: { once: true, amount: 0.3 } }
        : { animate: shown })}
      transition={enter(delay, duration)}
      {...props}
    >
      {children}
    </motion.div>
  );
}
