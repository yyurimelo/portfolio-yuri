import Image from "next/image";

import { siteConfig } from "@/config/site";

/**
 * Portrait card: the cut-out rises from the bottom and melts into the dark
 * background, so the crop never reads as a hard cut. Name sits on top.
 */
export function PhotoCard() {
  return (
    <figure className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-[#0d0d0f] shadow-[0_40px_80px_-40px_rgb(10_20_60/0.6)]">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(55% 45% at 50% 30%, rgb(255 255 255 / 0.12), transparent 70%), radial-gradient(80% 45% at 50% 105%, rgb(43 92 255 / 0.35), transparent 70%)",
        }}
      />
      <Image
        src="/images/yuri-portrait-about.webp"
        alt={`Foto de ${siteConfig.name}`}
        width={900}
        height={1247}
        sizes="(min-width: 1024px) 440px, 90vw"
        className="absolute bottom-0 left-1/2 h-[92%] w-auto max-w-none -translate-x-1/2 [mask-image:linear-gradient(to_bottom,black_60%,transparent_98%)]"
      />
      <figcaption className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 text-white">
        <span>
          <span className="block font-serif text-3xl italic leading-none">{siteConfig.name}</span>
          <span className="mt-1.5 block text-sm text-white/65">{siteConfig.roles[0]}</span>
        </span>
        <span className="rounded-full bg-white/10 px-3 py-1.5 text-xs text-white/80 ring-1 ring-white/15">
          {siteConfig.location}
        </span>
      </figcaption>
    </figure>
  );
}
