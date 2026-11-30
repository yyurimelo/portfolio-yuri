import Image from "next/image";

import { BrowserFrame } from "../devices/browser-frame";
import { PhoneFrame } from "../devices/phone-frame";
import { CoverVideo } from "../media/cover-video";
import { CoverBadge, CoverStage } from "./cover-stage";
import { coverSizes, type CoverProps } from "./types";

/** Echoes the landing's planet horizon: a white rim of light rising from below. */
const BACKGROUND =
  "radial-gradient(120% 70% at 50% 135%, #000 58%, rgb(255 255 255 / 0.55) 60%, rgb(255 255 255 / 0.08) 66%, transparent 74%), radial-gradient(60% 50% at 50% 0%, rgb(255 255 255 / 0.06), transparent 70%), #000";

/** The landing playing in a browser, with the mobile hero beside it. */
export function NovaCover({ active, hero }: CoverProps) {
  return (
    <CoverStage background={BACKGROUND}>
      <BrowserFrame url="nova" className="absolute left-[6%] top-[10%] w-[72%]">
        <div className="aspect-[16/10]">
          <CoverVideo
            src={hero ? "/projects/nova/intro.mp4" : "/projects/nova/intro-cover.mp4"}
            poster={hero ? "/projects/nova/intro-poster.webp" : "/projects/nova/intro-poster-sm.webp"}
            active={active}
          />
        </div>
      </BrowserFrame>

      <PhoneFrame className="absolute bottom-[-14%] right-[7%] w-[22%]">
        <Image
          src="/projects/nova/mobile.webp"
          alt=""
          width={600}
          height={1298}
          sizes={coverSizes(0.22, hero)}
          className="size-full object-cover object-top"
        />
      </PhoneFrame>

      <CoverBadge logo={{ src: "/projects/nova/wordmark.svg", width: 140, height: 24, scale: 0.6 }} />
    </CoverStage>
  );
}
