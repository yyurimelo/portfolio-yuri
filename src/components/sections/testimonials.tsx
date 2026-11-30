import Image from "next/image";

import { FadeIn } from "@/components/motion/fade-in";
import { siteConfig } from "@/config/site";
import { testimonials } from "@/config/testimonials";
import { cn } from "@/lib/utils";

const linkedin = siteConfig.socials.find((social) => social.label === "LinkedIn")?.href;

/**
 * Two recommendations side by side with a hairline between them; the second
 * sits lower, like a conversation. Stacks on phones. Rendered inside the
 * process section so both read as one block.
 */
export function Testimonials() {
  return (
    <div aria-label="Recomendações" role="region" className="mt-16 md:mt-24">
      <div className="mx-auto grid max-w-6xl px-5 sm:px-8 md:grid-cols-2">
        {testimonials.map((item, index) => (
          <FadeIn
            key={item.name}
            inView
            y={24}
            delay={index * 0.15}
            className={cn(
              "py-8 md:px-10 md:py-0",
              index === 0 ? "md:border-r md:border-ink/10 md:pb-24 md:pl-0" : "border-t border-ink/10 md:border-t-0 md:pt-28 md:pr-0",
            )}
          >
            <figure className="relative pr-10">
              <span
                aria-hidden
                className="absolute right-0 top-0 font-serif text-6xl leading-[0.7] text-ink/85"
              >
                ”
              </span>
              <blockquote className="max-w-md text-[1.05rem] leading-relaxed text-ink/80">
                {item.quote}
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <Image
                  src={item.avatar}
                  alt=""
                  width={44}
                  height={44}
                  unoptimized
                  className="size-11 shrink-0 rounded-full"
                />
                <span className="flex flex-col">
                  <span className="text-sm font-semibold text-ink">{item.name}</span>
                  <span className="text-[0.8rem] text-ink/50">{item.role}</span>
                </span>
              </figcaption>
            </figure>
          </FadeIn>
        ))}
      </div>

      {linkedin && (
        <FadeIn inView delay={0.3} className="mt-10 text-center">
          <a
            href={linkedin}
            target="_blank"
            rel="noreferrer"
            className="text-sm text-ink/45 underline-offset-4 transition-colors hover:text-ink hover:underline"
          >
            Recomendações publicadas no LinkedIn
          </a>
        </FadeIn>
      )}
    </div>
  );
}
