"use client";

import { useRef } from "react";
import { useInView } from "motion/react";

import { CoverVideo } from "./cover-video";

type InViewVideoProps = {
  src: string;
  poster: string;
  className?: string;
};

/** Plays only while at least 40% of it is on screen. */
export function InViewVideo({ src, poster, className }: InViewVideoProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });

  return (
    <div ref={ref} className="size-full">
      <CoverVideo src={src} poster={poster} active={inView} className={className} />
    </div>
  );
}
