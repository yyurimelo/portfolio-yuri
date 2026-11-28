"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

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

    if (shouldPlay) {
      video.play().catch(() => {
        /* Autoplay can be refused (e.g. data saver); the poster stays. */
      });
    } else {
      video.pause();
    }
  }, [shouldPlay]);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload={shouldPlay ? "auto" : "none"}
      aria-hidden
      className={cn("size-full object-cover", className)}
    />
  );
}
