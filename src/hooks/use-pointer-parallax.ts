"use client";

import { useEffect } from "react";
import { useMotionValue, useReducedMotion, useSpring } from "motion/react";

import { spring } from "@/lib/motion";

/**
 * Tracks the pointer across the viewport as a normalized value in [-0.5, 0.5]
 * on each axis, smoothed by a spring. Consumers map it to their own depth with
 * `useTransform`, so one listener drives every parallax layer.
 */
export function usePointerParallax() {
  const reduceMotion = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, spring.soft);
  const y = useSpring(rawY, spring.soft);

  useEffect(() => {
    if (reduceMotion) return;

    const finePointer = window.matchMedia("(pointer: fine)");
    if (!finePointer.matches) return;

    const handleMove = (event: PointerEvent) => {
      rawX.set(event.clientX / window.innerWidth - 0.5);
      rawY.set(event.clientY / window.innerHeight - 0.5);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, [rawX, rawY, reduceMotion]);

  return { x, y };
}
