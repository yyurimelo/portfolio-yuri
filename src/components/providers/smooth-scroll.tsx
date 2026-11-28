"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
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
      <RouteScrollManager />
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ReactLenis>
  );
}

/** Content can still grow for a moment after a route renders (carousel, images). */
const SETTLE_PASSES = [0, 120, 320];
const STORAGE_KEY = "scroll-positions";

function loadPositions() {
  try {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    return new Map<string, number>(saved ? JSON.parse(saved) : []);
  } catch {
    return new Map<string, number>();
  }
}

/** True when this document was opened through the browser's back/forward buttons. */
function isBackForwardLoad() {
  const [entry] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
  return entry?.type === "back_forward";
}

/**
 * Owns scroll position across client navigations.
 *
 * - Links: start at the top, or at the `#hash` section (e.g. `/#projetos`).
 * - Back/forward: return to where the user was on that page, also across
 *   full page loads (positions live in sessionStorage).
 *
 * The browser's own restoration is turned off because it moves the page
 * underneath Lenis, which then still believes it is at the old position and
 * jumps on the next wheel tick. Every move here goes through Lenis instead.
 */
function RouteScrollManager() {
  const pathname = usePathname();
  const lenis = useLenis();
  const positions = useRef(new Map<string, number>());
  const currentPath = useRef(pathname);
  /** Set on back/forward: the position to restore for the page we land on. */
  const restoreTarget = useRef<number | null>(null);
  /** While a route settles, scroll events are layout noise, not user intent. */
  const settling = useRef(false);

  useEffect(() => {
    window.history.scrollRestoration = "manual";
    positions.current = loadPositions();
    if (isBackForwardLoad()) {
      restoreTarget.current = positions.current.get(window.location.pathname) ?? 0;
    }

    const persist = () => {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify([...positions.current]));
    };
    const handlePopState = () => {
      // Read now, before the incoming page emits any scroll event.
      restoreTarget.current = positions.current.get(window.location.pathname) ?? 0;
      settling.current = true;
    };
    window.addEventListener("popstate", handlePopState);
    window.addEventListener("pagehide", persist);
    return () => {
      window.removeEventListener("popstate", handlePopState);
      window.removeEventListener("pagehide", persist);
    };
  }, []);

  // Remember the latest position of whichever page is on screen.
  useEffect(() => {
    if (!lenis) return;
    const save = () => {
      if (!settling.current) positions.current.set(currentPath.current, lenis.scroll);
    };
    lenis.on("scroll", save);
    return () => lenis.off("scroll", save);
  }, [lenis]);

  // Runs before the new page can emit scroll events.
  useLayoutEffect(() => {
    currentPath.current = pathname;
    settling.current = true;
  }, [pathname]);

  useEffect(() => {
    if (!lenis) return;

    const restored = restoreTarget.current;
    restoreTarget.current = null;

    const resolveTarget = () => {
      if (restored !== null) return restored;
      const hash = window.location.hash;
      return (hash && document.querySelector<HTMLElement>(hash)) || 0;
    };

    const timers = SETTLE_PASSES.map((delay, index) =>
      window.setTimeout(() => {
        lenis.resize();
        lenis.scrollTo(resolveTarget(), { immediate: true, force: true });
        if (index === SETTLE_PASSES.length - 1) settling.current = false;
      }, delay),
    );
    return () => {
      timers.forEach(window.clearTimeout);
      settling.current = false;
    };
  }, [pathname, lenis]);

  return null;
}
