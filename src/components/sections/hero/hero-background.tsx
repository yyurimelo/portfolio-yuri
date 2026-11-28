"use client";

import { motion, useTransform, type MotionValue } from "motion/react";

import { EASE_IN_OUT, enter, heroTimeline } from "@/lib/motion";

type HeroBackgroundProps = {
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
};

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

const drift = (duration: number) => ({
  duration,
  ease: EASE_IN_OUT,
  repeat: Infinity,
  repeatType: "mirror" as const,
});

/**
 * Layered light: a soft horizontal blue band, two drifting glows that lean
 * against the pointer, film grain, and a fade back to paper at the bottom.
 */
export function HeroBackground({ pointerX, pointerY }: HeroBackgroundProps) {
  const glowX = useTransform(pointerX, [-0.5, 0.5], [40, -40]);
  const glowY = useTransform(pointerY, [-0.5, 0.5], [24, -24]);

  return (
    <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden bg-paper">
      <motion.div
        className="absolute inset-x-0 top-[18%] h-[64%] origin-center"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, var(--color-brand-mist) 22%, var(--color-brand-soft) 46%, var(--color-brand-mist) 74%, transparent 100%)",
        }}
        initial={{ opacity: 0, scaleY: 0.4 }}
        animate={{ opacity: 1, scaleY: 1 }}
        transition={enter(heroTimeline.background, 1.8)}
      />

      <motion.div className="absolute inset-0 will-change-transform" style={{ x: glowX, y: glowY }}>
        <motion.div
          className="absolute left-[-12%] top-[30%] h-[55%] w-[55%] rounded-full bg-brand opacity-50 blur-[110px] will-change-transform"
          animate={{ x: ["0%", "18%"], y: ["0%", "-10%"], scale: [1, 1.15] }}
          transition={drift(14)}
        />
        <motion.div
          className="absolute right-[-10%] top-[34%] h-[50%] w-[50%] rounded-full bg-brand-electric opacity-40 blur-[120px] will-change-transform"
          animate={{ x: ["0%", "-16%"], y: ["0%", "8%"], scale: [1.1, 0.95] }}
          transition={drift(17)}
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
