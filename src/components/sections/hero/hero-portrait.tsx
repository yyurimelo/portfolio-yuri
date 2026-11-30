"use client";

import Image from "next/image";
import { motion } from "motion/react";

import { enter, heroTimeline } from "@/lib/motion";
import { useSkipEntrance } from "@/lib/navigation-state";
import { siteConfig } from "@/config/site";

/**
 * Cut-out portrait rising into frame, fading into the page at the bottom.
 */
export function HeroPortrait() {
  const skipEntrance = useSkipEntrance();

  return (
    <motion.div
      className="ios-no-blur relative h-full"
      initial={skipEntrance ? false : { opacity: 0, y: 120, scale: 1.05, filter: "blur(14px)" }}
      animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)", transitionEnd: { filter: "none" } }}
      transition={enter(heroTimeline.portrait, 1.6)}
    >
      <Image
        src="/images/yuri-melo-portrait.webp"
        alt={`Retrato de ${siteConfig.name}`}
        width={1100}
        height={1214}
        preload
        fetchPriority="high"
        loading="eager"
        sizes="(min-width: 768px) 720px, 90vw"
        className="h-full w-auto max-w-none select-none object-contain [mask-image:linear-gradient(to_bottom,black_62%,transparent_96%)]"
        draggable={false}
      />
    </motion.div>
  );
}
