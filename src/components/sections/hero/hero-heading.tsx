import { Sparkle } from "lucide-react";

import { FadeIn } from "@/components/motion/fade-in";
import { RotatingText } from "@/components/motion/rotating-text";
import { SplitReveal } from "@/components/motion/split-reveal";
import { siteConfig } from "@/config/site";
import { heroTimeline } from "@/lib/motion";

export function HeroHeading() {
  return (
    <div className="flex flex-col items-center text-center">
      <FadeIn delay={heroTimeline.badge} y={10}>
        <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-ink/8 bg-white/60 py-1.5 pl-2 pr-3.5 text-xs font-medium text-ink/80 backdrop-blur-md sm:mb-7 sm:text-[0.8rem]">
          <span className="grid size-5 place-items-center rounded-full bg-ink text-white">
            <Sparkle className="size-3 fill-current" aria-hidden />
          </span>
          {siteConfig.tagline}
        </p>
      </FadeIn>

      <h1 className="text-ink">
        <span className="sr-only">
          {siteConfig.name}, {siteConfig.roles[0]}
        </span>
        <span aria-hidden className="block">
          <SplitReveal
            text={`Olá, eu sou ${siteConfig.firstName}`}
            immediate
            delay={heroTimeline.heading}
            className="block text-[clamp(2.75rem,7.4vw,6.75rem)] font-medium leading-[0.95] tracking-[-0.035em]"
          />
          <RotatingText
            items={siteConfig.roles}
            delay={heroTimeline.role}
            className="-mt-[0.06em] block font-serif text-[clamp(3.1rem,10.6vw,10rem)] italic leading-[1] tracking-[-0.02em]"
          />
        </span>
      </h1>
    </div>
  );
}
