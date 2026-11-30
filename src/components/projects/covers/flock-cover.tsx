import Image from "next/image";

import { BrowserFrame } from "../devices/browser-frame";
import { PhoneFrame } from "../devices/phone-frame";
import { CoverVideo } from "../media/cover-video";
import { CoverBadge, CoverStage } from "./cover-stage";
import { coverSizes, type CoverProps } from "./types";

const BACKGROUND =
  "radial-gradient(70% 90% at 15% 110%, rgb(176 112 48 / 0.55), transparent 60%), radial-gradient(60% 70% at 95% -10%, rgb(255 255 255 / 0.08), transparent 60%), #0a0a0a";

/** Landing on desktop with the mobile version in front; the desktop plays a scroll-through. */
export function FlockCover({ active, hero }: CoverProps) {
  return (
    <CoverStage background={BACKGROUND}>
      <BrowserFrame url="flock.cam" className="absolute left-[6%] top-[12%] w-[72%]">
        <div className="aspect-[16/10]">
          <CoverVideo
            src={hero ? "/projects/flock/landing.mp4" : "/projects/flock/landing-cover.mp4"}
            poster={hero ? "/projects/flock/landing-poster.webp" : "/projects/flock/landing-poster-sm.webp"}
            active={active}
          />
        </div>
      </BrowserFrame>

      <PhoneFrame className="absolute bottom-[-14%] right-[7%] w-[22%]">
        <Image
          src="/projects/flock/landing-mobile.webp"
          alt=""
          width={600}
          height={1298}
          sizes={coverSizes(0.22, hero)}
          className="size-full object-cover object-top"
        />
      </PhoneFrame>

      <CoverBadge
        logo={{ src: "/projects/flock/mark.svg", width: 494, height: 494 }}
        label="Flock"
      />
    </CoverStage>
  );
}
