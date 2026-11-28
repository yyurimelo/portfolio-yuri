"use client";

import Link from "next/link";
import { motion, type Variants } from "motion/react";

import { siteConfig } from "@/config/site";
import { EASE_IN_OUT, EASE_OUT } from "@/lib/motion";

/** Center and covering radius of the reveal circle, in viewport px. */
export type RevealOrigin = { x: number; y: number; radius: number };

type MenuOverlayProps = {
  id: string;
  origin: RevealOrigin;
  onNavigate: () => void;
};

/** Smallest circle: same size as the toggle, so the panel grows out of it. */
const TOGGLE_RADIUS = 24;

const MotionLink = motion.create(Link);

const at = ({ x, y }: RevealOrigin) => `at ${x}px ${y}px`;

const panel: Variants = {
  closed: (origin: RevealOrigin) => ({
    clipPath: `circle(${TOGGLE_RADIUS}px ${at(origin)})`,
    transition: { duration: 0.7, ease: EASE_IN_OUT, delay: 0.15 },
  }),
  open: (origin: RevealOrigin) => ({
    clipPath: `circle(${origin.radius}px ${at(origin)})`,
    transition: { duration: 0.9, ease: EASE_IN_OUT },
  }),
};

const list: Variants = {
  closed: { transition: { staggerChildren: 0.04, staggerDirection: -1 } },
  open: { transition: { staggerChildren: 0.07, delayChildren: 0.3 } },
};

const item: Variants = {
  closed: { y: "110%", transition: { duration: 0.4, ease: EASE_IN_OUT } },
  open: { y: "0%", transition: { duration: 0.9, ease: EASE_OUT } },
};

const footer: Variants = {
  closed: { opacity: 0, y: 12, transition: { duration: 0.3 } },
  open: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_OUT, delay: 0.6 } },
};

export function MenuOverlay({ id, origin, onNavigate }: MenuOverlayProps) {
  return (
    <motion.div
      id={id}
      role="dialog"
      aria-modal="true"
      aria-label="Menu principal"
      className="fixed inset-0 z-40 flex flex-col justify-between bg-ink px-6 pb-10 pt-32 text-white sm:px-12"
      variants={panel}
      custom={origin}
      initial="closed"
      animate="open"
      exit="closed"
    >
      <nav aria-label="Seções">
        <motion.ul variants={list} className="flex flex-col gap-1">
          {siteConfig.navigation.map((link, index) => (
            <li key={link.href} className="overflow-hidden">
              <MotionLink
                variants={item}
                href={link.href}
                onClick={onNavigate}
                className="group inline-flex items-baseline gap-4 font-serif text-[clamp(3rem,9vw,7rem)] italic leading-[1.05] text-white/90 outline-none transition-colors duration-300 hover:text-brand-soft focus-visible:text-brand-soft"
              >
                <span className="font-sans text-sm not-italic tabular-nums text-white/40">
                  0{index + 1}
                </span>
                {link.label}
              </MotionLink>
            </li>
          ))}
        </motion.ul>
      </nav>

      <motion.div
        variants={footer}
        className="flex flex-col gap-6 border-t border-white/10 pt-6 text-sm text-white/60 sm:flex-row sm:items-end sm:justify-between"
      >
        <a
          href={`mailto:${siteConfig.contact.email}`}
          className="text-base text-white transition-colors hover:text-brand-soft"
        >
          {siteConfig.contact.email}
        </a>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {[...siteConfig.socials, ...siteConfig.resume].map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </motion.div>
    </motion.div>
  );
}
