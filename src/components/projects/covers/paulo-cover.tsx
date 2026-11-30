import Image from "next/image";

import { BrowserFrame } from "../devices/browser-frame";
import { PhoneFrame } from "../devices/phone-frame";
import { CoverVideo } from "../media/cover-video";
import { CoverBadge, CoverStage } from "./cover-stage";
import { coverSizes, type CoverProps } from "./types";

const BACKGROUND =
  "radial-gradient(70% 80% at 85% 10%, rgb(255 255 255 / 0.55), transparent 60%), radial-gradient(70% 90% at 0% 100%, rgb(47 107 255 / 0.55), transparent 65%), linear-gradient(160deg, #dfe9ff 0%, #9dbcff 100%)";

/** A designer's portfolio, so the cover stays light and airy like the site. */
export function PauloCover({ active, hero }: CoverProps) {
  return (
    <CoverStage background={BACKGROUND}>
      <BrowserFrame
        url="paulodsgn.com.br"
        tone="light"
        className="absolute left-[6%] top-[10%] w-[72%]"
      >
        <div className="aspect-[16/10]">
          <CoverVideo
            src={hero ? "/projects/paulo/showcase.mp4" : "/projects/paulo/showcase-cover.mp4"}
            poster={hero ? "/projects/paulo/showcase-poster.webp" : "/projects/paulo/showcase-poster-sm.webp"}
            active={active}
          />
        </div>
      </BrowserFrame>

      <PhoneFrame className="absolute bottom-[-14%] right-[7%] w-[22%]">
        <Image
          src="/projects/paulo/mobile.webp"
          alt=""
          width={600}
          height={1298}
          sizes={coverSizes(0.22, hero)}
          className="size-full object-cover object-top"
        />
      </PhoneFrame>

      <CoverBadge logo={{ src: "/projects/paulo/logo.svg", width: 240, height: 71 }} />
    </CoverStage>
  );
}
