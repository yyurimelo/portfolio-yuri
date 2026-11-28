import Image from "next/image";

import { cn } from "@/lib/utils";

type CoverStageProps = {
  /** Any CSS background: the project's color world. */
  background: string;
  className?: string;
  children: React.ReactNode;
};

/**
 * Shared canvas for every cover: 16:10, its own container-query context (so
 * devices and labels scale with the card via `cqw`), plus a soft inner rim.
 */
export function CoverStage({ background, className, children }: CoverStageProps) {
  return (
    <div
      className={cn("@container relative aspect-[16/10] overflow-hidden", className)}
      style={{ background }}
    >
      {children}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/8"
      />
    </div>
  );
}

type CoverBadgeProps = {
  /** `scale` shrinks wide wordmarks so every badge carries the same visual weight. */
  logo?: { src: string; width: number; height: number; scale?: number };
  label?: string;
};

/**
 * Glass chip with the project's mark. Always in the same spot (bottom-left)
 * so the row of covers reads as one system.
 */
export function CoverBadge({ logo, label }: CoverBadgeProps) {
  return (
    <div className="absolute bottom-[5%] left-[6%] flex h-[5.6cqw] items-center gap-[1.2cqw] rounded-full bg-black/60 px-[2.2cqw] text-[1.9cqw] font-medium leading-none text-white ring-1 ring-white/15">
      {logo && (
        <Image
          src={logo.src}
          alt=""
          width={logo.width}
          height={logo.height}
          unoptimized={logo.src.endsWith(".svg")}
          className="block w-auto"
          style={{ height: `${2.6 * (logo.scale ?? 1)}cqw` }}
        />
      )}
      {label && <span className="leading-none">{label}</span>}
    </div>
  );
}
