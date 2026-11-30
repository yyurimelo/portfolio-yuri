import { BrowserFrame } from "../devices/browser-frame";
import { CoverVideo } from "../media/cover-video";
import { CoverBadge, CoverStage } from "./cover-stage";
import type { CoverProps } from "./types";

const BACKGROUND =
  "radial-gradient(70% 80% at 50% 115%, rgb(34 197 94 / 0.45), transparent 65%), radial-gradient(50% 60% at 0% 0%, rgb(34 197 94 / 0.12), transparent 60%), #070a08";

/** Product landing in a browser plus the vertical launch teaser beside it. */
export function AgileCover({ active, hero }: CoverProps) {
  return (
    <CoverStage background={BACKGROUND}>
      <BrowserFrame url="agile · 3code" className="absolute left-[6%] top-[10%] w-[70%]">
        <div className="aspect-video">
          <CoverVideo
            src={hero ? "/projects/agile/landing.mp4" : "/projects/agile/landing-cover.mp4"}
            poster={hero ? "/projects/agile/landing-poster.webp" : "/projects/agile/landing-poster-sm.webp"}
            active={active}
          />
        </div>
      </BrowserFrame>

      <div className="absolute bottom-[9%] right-[5%] w-[27%] overflow-hidden rounded-[2cqw] shadow-[0_3cqw_6cqw_-1cqw_rgb(0_0_0/0.6)] ring-1 ring-white/15">
        <div className="aspect-[480/597]">
          <CoverVideo
            src="/projects/agile/promo.mp4"
            poster={hero ? "/projects/agile/promo-poster.webp" : "/projects/agile/promo-poster-sm.webp"}
            active={active}
          />
        </div>
      </div>

      <CoverBadge
        logo={{ src: "/projects/agile/logo.png", width: 985, height: 343 }}
        label="3Code"
      />
    </CoverStage>
  );
}
