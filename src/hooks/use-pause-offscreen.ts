"use client";

import { useEffect, type RefObject } from "react";

/**
 * Marks `ref` with `data-offscreen` while it is out of view. A global CSS
 * rule pauses every CSS animation inside such elements, so looping
 * decorations (glows, marquees, pings) stop costing frames once scrolled past.
 */
export function usePauseOffscreen(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      element.toggleAttribute("data-offscreen", !entry.isIntersecting);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);
}
