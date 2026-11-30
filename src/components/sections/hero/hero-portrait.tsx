"use client";

import Image from "next/image";
import { heroTimeline } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { useSkipEntrance } from "@/lib/navigation-state";
import { siteConfig } from "@/config/site";

/**
 * Cut-out portrait rising into frame, fading into the page at the bottom.
 */
export function HeroPortrait() {
  const skipEntrance = useSkipEntrance();

  return (
    <div
      className={cn("relative h-full", !skipEntrance && "animate-enter")}
      style={
        {
          "--enter-y": "120px",
          "--enter-scale": "1.05",
          "--enter-blur": "14px",
          "--enter-duration": "1.6s",
          animationDelay: `${heroTimeline.portrait}s`,
        } as React.CSSProperties
      }
    >
      <Image
        src="/images/yuri-melo-portrait.webp"
        alt={`Retrato de ${siteConfig.name}`}
        width={1100}
        height={1214}
        preload
        sizes="(min-width: 768px) 720px, 90vw"
        className="h-full w-auto max-w-none select-none object-contain [mask-image:linear-gradient(to_bottom,black_62%,transparent_96%)]"
        draggable={false}
      />
    </div>
  );
}
