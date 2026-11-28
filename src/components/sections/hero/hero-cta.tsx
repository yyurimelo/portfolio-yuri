"use client";

import { useEffect, useRef, useState } from "react";
import { Menu } from "@base-ui/react/menu";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Download, FileText } from "lucide-react";

import { ContactDialog } from "@/components/contact/contact-dialog";
import { Magnetic } from "@/components/motion/magnetic";
import { siteConfig } from "@/config/site";
import { EASE_OUT, heroTimeline } from "@/lib/motion";

type Mode = "contact" | "resume";

const MODES = {
  contact: { label: "Vamos conversar", icon: ArrowRight },
  resume: { label: "Currículo", icon: FileText },
} as const;

/** How long each label stays before the button flips to the other one. */
const INTERVAL_MS = 3600;

/**
 * One call to action that alternates between "Currículo" and
 * "Vamos conversar" (starting with the résumé). A click always does what the button says at that moment,
 * and the label freezes while the pointer or focus is on it, so it never
 * changes right under a click.
 */
export function HeroCta() {
  const reduceMotion = useReducedMotion();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [mode, setMode] = useState<Mode>("resume");
  const firstFlip = useRef(true);
  const [engaged, setEngaged] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const paused = reduceMotion || engaged || dialogOpen || menuOpen;

  useEffect(() => {
    if (paused) return;
    // The first flip also waits for the hero entrance to finish.
    const wait = firstFlip.current ? INTERVAL_MS + heroTimeline.details * 1000 : INTERVAL_MS;
    const timer = window.setTimeout(() => {
      firstFlip.current = false;
      setMode((current) => (current === "contact" ? "resume" : "contact"));
    }, wait);
    return () => window.clearTimeout(timer);
  }, [mode, paused]);

  const { label, icon: Icon } = MODES[mode];

  const handleClick = () => {
    if (mode === "contact") setDialogOpen(true);
    else setMenuOpen(true);
  };

  return (
    <>
      <Magnetic strength={0.25}>
        <motion.button
          ref={buttonRef}
          type="button"
          layout
          transition={{ layout: { duration: 0.5, ease: EASE_OUT } }}
          onClick={handleClick}
          onPointerEnter={() => setEngaged(true)}
          onPointerLeave={() => setEngaged(false)}
          // Keyboard focus only: after a click, focus stays here and must not freeze it.
          onFocus={(event) => event.currentTarget.matches(":focus-visible") && setEngaged(true)}
          onBlur={() => setEngaged(false)}
          aria-haspopup={mode === "resume" ? "menu" : "dialog"}
          className="group relative inline-flex h-14 cursor-pointer items-center gap-3 overflow-hidden rounded-full bg-ink pl-2 pr-7 text-sm font-medium text-white shadow-[0_18px_40px_-16px_rgb(10_20_60/0.6)] outline-none focus-visible:ring-4 focus-visible:ring-brand/40"
        >
          <span
            aria-hidden
            className="absolute inset-0 origin-left scale-x-0 rounded-full bg-brand transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
          />
          <motion.span
            layout="position"
            className="relative grid size-10 place-items-center overflow-hidden rounded-full bg-white/10"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={mode}
                initial={{ y: 18, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -18, opacity: 0 }}
                transition={{ duration: 0.45, ease: EASE_OUT }}
              >
                <Icon
                  className="size-4 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-45"
                  aria-hidden
                />
              </motion.span>
            </AnimatePresence>
          </motion.span>
          <span className="relative grid overflow-hidden">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={mode}
                className="whitespace-nowrap"
                initial={{ y: "110%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                exit={{ y: "-110%", opacity: 0 }}
                transition={{ duration: 0.5, ease: EASE_OUT }}
              >
                {label}
              </motion.span>
            </AnimatePresence>
          </span>
        </motion.button>
      </Magnetic>

      <ContactDialog open={dialogOpen} onOpenChange={setDialogOpen} />

      <Menu.Root open={menuOpen} onOpenChange={setMenuOpen}>
        <Menu.Portal>
          <Menu.Positioner anchor={buttonRef} side="top" align="end" sideOffset={10} className="z-50 outline-none">
            <Menu.Popup className="w-48 origin-(--transform-origin) rounded-2xl bg-popover p-1.5 text-popover-foreground shadow-md ring-1 ring-foreground/10 outline-none data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95">
              {siteConfig.resume.map((file) => (
                <Menu.Item
                  key={file.href}
                  render={<a href={file.href} download />}
                  className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-sm outline-none data-highlighted:bg-muted"
                >
                  {file.label}
                  <Download className="size-4 text-muted-foreground" aria-hidden />
                </Menu.Item>
              ))}
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    </>
  );
}
