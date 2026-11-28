"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { ReactLenis, useLenis } from "lenis/react";
import { MotionConfig } from "motion/react";

import { clearHistoryNavigation, markHistoryNavigation } from "@/lib/navigation-state";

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

/** How long a new route may keep "settling" (streamed content, images, carousel). */
const SETTLE_MS = 1200;
const STORAGE_KEY = "scroll-positions";
const USER_INPUT = ["wheel", "touchstart", "keydown", "pointerdown"] as const;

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
 * Owns scroll position across navigations.
 *
 * - Links: start at the top, or at the `#hash` section (e.g. `/#projetos`).
 * - Back/forward: return to where the user was on that page, also across
 *   full page loads (positions live in sessionStorage).
 *
 * The browser's own restoration is off: it moves the page underneath Lenis,
 * which then jumps on the next wheel tick. Instead, on every route change
 * the inertia is killed and the target position is held while the page
 * settles (streamed content can change its height for a moment). The hold
 * ends as soon as the user touches anything, or after SETTLE_MS.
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
      markHistoryNavigation();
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

    const target = () => {
      if (restored !== null) return restored;
      const hash = window.location.hash;
      return (hash && document.querySelector<HTMLElement>(hash)) || 0;
    };
    const apply = () => {
      lenis.resize();
      lenis.scrollTo(target(), { immediate: true, force: true });
    };

    // Kill any inertia carried over from the previous page, then jump.
    lenis.stop();
    apply();
    lenis.start();

    // Hold the position while the page settles; let go on the first input.
    const heightWatcher = new ResizeObserver(apply);
    heightWatcher.observe(document.body);
    const finish = () => {
      heightWatcher.disconnect();
      USER_INPUT.forEach((type) => window.removeEventListener(type, finish));
      window.clearTimeout(timer);
      settling.current = false;
      clearHistoryNavigation();
    };
    USER_INPUT.forEach((type) => window.addEventListener(type, finish, { passive: true }));
    const timer = window.setTimeout(finish, SETTLE_MS);

    return finish;
  }, [pathname, lenis]);

  return null;
}
