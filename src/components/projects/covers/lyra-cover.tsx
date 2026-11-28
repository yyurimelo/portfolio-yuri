import Image from "next/image";

import { cn } from "@/lib/utils";

import { BrowserFrame } from "../devices/browser-frame";
import { CoverBadge, CoverStage } from "./cover-stage";
import { coverSizes, type CoverProps } from "./types";

/** Each user picks a primary color in Lyra: violet on one side, pink on the other. */
const BACKGROUND =
  "radial-gradient(55% 70% at 8% 15%, rgb(142 81 255 / 0.4), transparent 60%), radial-gradient(55% 70% at 95% 95%, rgb(236 72 153 / 0.35), transparent 60%), #07060a";

const windows = [
  {
    src: "/projects/lyra/conversation-yuri.webp",
    url: "lyra · Yuri",
    position: "left-[5%] top-[9%]",
    lift: "-translate-x-[2%] -rotate-1",
  },
  {
    src: "/projects/lyra/conversation-camila.webp",
    url: "lyra · Camila",
    position: "right-[5%] top-[27%]",
    lift: "translate-x-[2%] rotate-1",
  },
];

/** Two people, two windows: the same conversation seen from both sides. */
export function LyraCover({ active, hero }: CoverProps) {
  return (
    <CoverStage background={BACKGROUND}>
      {windows.map((window) => (
        <BrowserFrame
          key={window.src}
          url={window.url}
          className={cn(
            "absolute w-[60%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
            window.position,
            active && window.lift,
          )}
        >
          <Image
            src={window.src}
            alt=""
            width={1920}
            height={1200}
            sizes={coverSizes(0.6, hero)}
            className="aspect-[16/10] w-full object-cover object-top"
          />
        </BrowserFrame>
      ))}

      <CoverBadge
        logo={{ src: "/projects/lyra/logo.png", width: 1281, height: 410 }}
        label="Tempo real"
      />
    </CoverStage>
  );
}
