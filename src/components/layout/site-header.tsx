"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import { useLenis } from "lenis/react";
import Link from "next/link";

import { FadeIn } from "@/components/motion/fade-in";
import { siteConfig } from "@/config/site";
import { heroTimeline } from "@/lib/motion";
import { cn } from "@/lib/utils";

import { MenuOverlay, type RevealOrigin } from "./menu-overlay";
import { MenuToggle } from "./menu-toggle";

const MENU_ID = "site-menu";

/** Center of `element` plus the radius needed to cover the whole viewport from it. */
function measureOrigin(element: HTMLElement): RevealOrigin {
  const rect = element.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  const radius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  );
  return { x, y, radius };
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [origin, setOrigin] = useState<RevealOrigin>({ x: 0, y: 0, radius: 0 });
  const toggleRef = useRef<HTMLButtonElement>(null);
  const lenis = useLenis();
  const close = useCallback(() => setOpen(false), []);

  const toggle = () => {
    if (toggleRef.current) setOrigin(measureOrigin(toggleRef.current));
    setOpen((value) => !value);
  };

  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
  }, [open, lenis]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, close]);

  return (
    <>
      <FadeIn
        y={-12}
        delay={heroTimeline.header}
        className="pointer-events-none fixed inset-x-0 top-0 z-50"
      >
        <header className="mx-auto flex max-w-screen-2xl items-center justify-between px-5 py-5 sm:px-8 sm:py-6">
          <Link
            href="/"
            onClick={close}
            className={cn(
              "pointer-events-auto font-serif text-[1.75rem] italic leading-none tracking-tight transition-colors duration-500",
              open ? "text-white" : "text-ink",
            )}
          >
            {siteConfig.name}
          </Link>
          <div className="pointer-events-auto">
            <MenuToggle
              ref={toggleRef}
              open={open}
              onToggle={toggle}
              controls={MENU_ID}
            />
          </div>
        </header>
      </FadeIn>

      <AnimatePresence custom={origin}>
        {open && <MenuOverlay id={MENU_ID} origin={origin} onNavigate={close} />}
      </AnimatePresence>
    </>
  );
}
