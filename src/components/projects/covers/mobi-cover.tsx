import Image from "next/image";

import { cn } from "@/lib/utils";

import { PhoneFrame } from "../devices/phone-frame";
import { CoverStage } from "./cover-stage";
import { coverSizes, type CoverProps } from "./types";

const BACKGROUND =
  "radial-gradient(70% 80% at 50% 0%, rgb(255 255 255 / 0.18), transparent 60%), linear-gradient(160deg, #ff6a2b 0%, #f2470f 100%)";

const screens = [
  { src: "/projects/mobi/router.webp", idle: "-rotate-[9deg] translate-y-[10%]", lift: "-rotate-[12deg] -translate-x-[8%] translate-y-[6%]" },
  { src: "/projects/mobi/dashboard.webp", idle: "", lift: "-translate-y-[5%]" },
  { src: "/projects/mobi/form.webp", idle: "rotate-[9deg] translate-y-[10%]", lift: "rotate-[12deg] translate-x-[8%] translate-y-[6%]" },
];

/** Three screens fanned out over a giant wordmark; the fan opens on hover. */
export function MobiCover({ active, hero }: CoverProps) {
  return (
    <CoverStage background={BACKGROUND}>
      <p
        aria-hidden
        className="absolute inset-x-0 top-[6%] text-center text-[24cqw] font-semibold leading-none tracking-[-0.05em] text-white/16"
      >
        MOBI
      </p>

      <div className="absolute inset-x-0 bottom-[-28%] flex justify-center gap-[2cqw]">
        {screens.map((screen) => (
          <PhoneFrame
            key={screen.src}
            className={cn(
              "w-[22%] origin-bottom transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
              active ? screen.lift : screen.idle,
            )}
          >
            <Image
              src={screen.src}
              alt=""
              width={540}
              height={1200}
              sizes={coverSizes(0.22, hero)}
              className="size-full object-cover object-top"
            />
          </PhoneFrame>
        ))}
      </div>
    </CoverStage>
  );
}
