"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { ReactLenis, useLenis } from "lenis/react";
import { MotionConfig } from "motion/react";

type SmoothScrollProps = { children: React.ReactNode };

/**
 * App-wide motion setup: Lenis inertial scrolling plus a MotionConfig that
 * honors the user's reduced-motion preference for every motion component.
 */
export function SmoothScroll({ children }: SmoothScrollProps) {
  return (
    <ReactLenis root options={{ lerp: 0.09, anchors: true }}>
      <RouteScrollReset />
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ReactLenis>
  );
}

/**
 * Lenis owns the scroll position, so Next's own scroll-to-top on navigation
 * gets overridden. On every route change jump to the top, or to the `#hash`
 * target when the link points at a section (e.g. `/#projetos`).
 */
function RouteScrollReset() {
  const pathname = usePathname();
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    const hash = window.location.hash;
    const target = hash ? document.querySelector<HTMLElement>(hash) : null;
    lenis.scrollTo(target ?? 0, { immediate: true, force: true });
  }, [pathname, lenis]);

  return null;
}
