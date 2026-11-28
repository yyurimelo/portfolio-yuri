import type { Transition } from "motion/react";

/** Expo-out: fast start, long soft landing. Base curve for every entrance. */
export const EASE_OUT = [0.16, 1, 0.3, 1] as const;

/** Symmetric curve for loops and state changes. */
export const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const;

export const spring = {
  /** Pointer-follow motion (parallax, magnetic). */
  soft: { stiffness: 120, damping: 20, mass: 0.6 },
  /** Snappy UI feedback. */
  snappy: { stiffness: 380, damping: 30 },
} as const;

/**
 * Hero intro choreography, in seconds from first paint.
 * Kept in one place so the sequence reads like a timeline.
 */
export const heroTimeline = {
  background: 0,
  header: 0.2,
  badge: 0.35,
  heading: 0.45,
  role: 0.75,
  portrait: 0.6,
  details: 1.15,
} as const;

export function enter(delay = 0, duration = 1.1): Transition {
  return { duration, delay, ease: EASE_OUT };
}
