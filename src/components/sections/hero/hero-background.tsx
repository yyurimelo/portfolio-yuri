"use client";

import { motion, useTransform, type MotionValue } from "motion/react";

import { enter, heroTimeline } from "@/lib/motion";
import { useSkipEntrance } from "@/lib/navigation-state";

type HeroBackgroundProps = {
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
};

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

/**
 * A soft glow painted as a radial gradient. It replaces a blurred disk:
 * `filter: blur()` at this radius on a drifting layer is re-rasterized every
 * frame by iOS WebKit (Safari and Chrome), which stalled the whole page there.
 * The box is padded by the old blur radius so the falloff spreads as far.
 */
const glow = (color: string) =>
  `radial-gradient(closest-side, ${color} 0%, color-mix(in oklab, ${color} 90%, transparent) 35%, color-mix(in oklab, ${color} 45%, transparent) 70%, transparent 100%)`;

/**
 * Layered light: a soft horizontal blue band, two drifting glows that lean
 * against the pointer, film grain, and a fade back to paper at the bottom.
 * The glow drift is plain CSS (compositor only, no filters) and pauses off screen.
 */
export function HeroBackground({ pointerX, pointerY }: HeroBackgroundProps) {
  const glowX = useTransform(pointerX, [-0.5, 0.5], [40, -40]);
  const glowY = useTransform(pointerY, [-0.5, 0.5], [24, -24]);
  const skipEntrance = useSkipEntrance();

  return (
    <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden bg-paper">
      <motion.div
        className="absolute inset-x-0 top-[18%] h-[64%] origin-center"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, var(--color-brand-mist) 22%, var(--color-brand-soft) 46%, var(--color-brand-mist) 74%, transparent 100%)",
        }}
        initial={skipEntrance ? false : { opacity: 0, scaleY: 0.4 }}
        animate={{ opacity: 1, scaleY: 1 }}
        transition={enter(heroTimeline.background, 1.8)}
      />

      <motion.div className="absolute inset-0 will-change-transform" style={{ x: glowX, y: glowY }}>
        <div
          className="absolute left-[-12%] top-[30%] -m-[110px] box-content h-[55%] w-[55%] p-[110px] animate-drift-a opacity-50 motion-reduce:animate-none"
          style={{ background: glow("var(--color-brand)") }}
        />
        <div
          className="absolute right-[-10%] top-[34%] -m-[120px] box-content h-[50%] w-[50%] p-[120px] animate-drift-b opacity-40 motion-reduce:animate-none"
          style={{ background: glow("var(--color-brand-electric)") }}
        />
      </motion.div>

      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{ backgroundImage: GRAIN }}
      />
      <div className="absolute inset-x-0 bottom-0 h-1/4 bg-linear-to-b from-transparent to-paper" />
    </div>
  );
}
