import Image from "next/image";

import { cn } from "@/lib/utils";

import { BrowserFrame } from "../devices/browser-frame";
import { CoverBadge, CoverStage } from "./cover-stage";
import { coverSizes, type CoverProps } from "./types";

const BACKGROUND =
  "radial-gradient(60% 80% at 100% 100%, rgb(255 109 31 / 0.45), transparent 60%), radial-gradient(40% 50% at 0% 0%, rgb(255 109 31 / 0.12), transparent 60%), #0b0908";

/** The inbox with the bell open; a notification detail lands on top on hover. */
export function FlowCover({ active, hero }: CoverProps) {
  return (
    <CoverStage background={BACKGROUND}>
      <BrowserFrame url="flow · notificações" className="absolute left-[6%] top-[10%] w-[72%]">
        <Image
          src="/projects/flow/inbox.webp"
          alt=""
          width={1920}
          height={1200}
          sizes={coverSizes(0.72, hero)}
          className="aspect-[16/10] w-full object-cover object-top"
        />
      </BrowserFrame>

      <div
        className={cn(
          "absolute bottom-[7%] right-[5%] w-[36%] overflow-hidden rounded-[2.4cqw] shadow-[0_3cqw_7cqw_-1cqw_rgb(0_0_0/0.75)] ring-1 ring-white/12 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
          active ? "-translate-y-[4%] scale-[1.03]" : "translate-y-0",
        )}
      >
        <Image
          src="/projects/flow/notification-detail.webp"
          alt=""
          width={896}
          height={793}
          sizes={coverSizes(0.36, hero)}
          className="w-full"
        />
      </div>

      <CoverBadge label="Flow · notificações" />
    </CoverStage>
  );
}
