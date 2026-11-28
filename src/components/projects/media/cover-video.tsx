"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

/** A card must stay active this long before its clip starts (skips fly-bys). */
const PLAY_DELAY_MS = 400;

type CoverVideoProps = {
  src: string;
  poster: string;
  /** Plays while true, pauses (keeping the frame) when false. */
  active: boolean;
  className?: string;
};

/**
 * Muted looping clip that only starts downloading once it is first activated,
 * so a row of covers costs a few posters until someone actually looks at one.
 */
export function CoverVideo({ src, poster, active, className }: CoverVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduceMotion = useReducedMotion();
  const shouldPlay = active && !reduceMotion;

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    if (!shouldPlay) {
      video.pause();
      return;
    }
    // Start decoding only once the card has settled in the spotlight, so
    // scrolling past or a quick drift does not trigger a burst of work.
    const timer = window.setTimeout(() => {
      video.preload = "auto";
      video.play().catch(() => {
        /* Autoplay can be refused (e.g. data saver); the poster stays. */
      });
    }, PLAY_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [shouldPlay]);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden
      className={cn("size-full object-cover", className)}
    />
  );
}
