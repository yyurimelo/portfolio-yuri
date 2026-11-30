import { BrowserFrame } from "../devices/browser-frame";
import { CoverVideo } from "../media/cover-video";
import { CoverBadge, CoverStage } from "./cover-stage";
import type { CoverProps } from "./types";

const BACKGROUND =
  "radial-gradient(80% 90% at 100% 0%, rgb(52 211 153 / 0.35), transparent 60%), linear-gradient(135deg, #0c3b3a 0%, #0a2540 100%)";

/** The site recording in a wide browser, same rhythm as the other covers. */
export function IprazosCover({ active, hero }: CoverProps) {
  return (
    <CoverStage background={BACKGROUND}>
      <BrowserFrame url="iprazos.adv.br" className="absolute left-[9%] top-[8%] w-[82%]">
        <div className="aspect-video">
          <CoverVideo
            src={hero ? "/projects/iprazos/site.mp4" : "/projects/iprazos/site-cover.mp4"}
            poster={hero ? "/projects/iprazos/site-poster.webp" : "/projects/iprazos/site-poster-sm.webp"}
            active={active}
          />
        </div>
      </BrowserFrame>

      <CoverBadge
        logo={{ src: "/projects/iprazos/logo.png", width: 240, height: 62 }}
      />
    </CoverStage>
  );
}
