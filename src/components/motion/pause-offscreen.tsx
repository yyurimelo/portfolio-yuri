"use client";

import { useRef } from "react";

import { usePauseOffscreen } from "@/hooks/use-pause-offscreen";

/** A `<section>` whose CSS animations pause while it is out of view. */
export function PauseOffscreenSection(props: React.ComponentProps<"section">) {
  const ref = useRef<HTMLElement>(null);
  usePauseOffscreen(ref);
  return <section ref={ref} {...props} />;
}
