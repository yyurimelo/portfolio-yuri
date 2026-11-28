import { FadeIn } from "@/components/motion/fade-in";
import type { ProjectMedia as Media } from "@/config/projects";

import { BrowserFrame } from "../devices/browser-frame";
import { PhoneFrame } from "../devices/phone-frame";
import { InViewVideo } from "../media/in-view-video";
import { ZoomableImage } from "../media/zoomable-image";

/** The project's recordings and screens, one framed block per item. */
export function ProjectMedia({ media }: { media: Media[] }) {
  return (
    <section aria-label="Telas do projeto" className="mx-auto flex max-w-6xl flex-col gap-16 px-5 py-20 sm:px-8 md:gap-24 md:py-28">
      {media.map((item) => (
        <FadeIn key={item.caption} inView y={40} blur={10} duration={1.3}>
          <figure>
            <MediaBlock item={item} />
            <figcaption className="mt-4 text-sm text-ink/50">{item.caption}</figcaption>
          </figure>
        </FadeIn>
      ))}
    </section>
  );
}

function MediaBlock({ item }: { item: Media }) {
  if (item.kind === "phones") {
    return (
      <div className="@container rounded-[1.75rem] bg-linear-to-b from-[#ff6a2b] to-[#f2470f] px-[5%] pt-[6%]">
        <div className="flex items-end justify-center gap-[3%] overflow-hidden">
          {item.screens.map((src, index) => (
            <PhoneFrame key={src} className={index % 2 ? "w-[21%] translate-y-[6%]" : "w-[21%]"}>
              <ZoomableImage
                src={src}
                alt={item.caption}
                width={540}
                height={1200}
                sizes="(min-width: 768px) 240px, 22vw"
                className="size-full object-cover object-top"
              />
            </PhoneFrame>
          ))}
        </div>
      </div>
    );
  }

  const content =
    item.kind === "image" ? (
      <ZoomableImage
        src={item.src}
        alt={item.caption}
        width={item.width}
        height={item.height}
        sizes="(min-width: 1152px) 1040px, 92vw"
        className="block w-full"
      />
    ) : (
      <div style={{ aspectRatio: item.aspect }}>
        <InViewVideo src={item.src} poster={item.poster} />
      </div>
    );

  if (item.frame === "browser") {
    return (
      <div className="@container rounded-[1.75rem] bg-ink p-[4%]">
        <BrowserFrame url={item.url}>{content}</BrowserFrame>
      </div>
    );
  }

  const portrait =
    item.kind === "video" && item.aspect.split("/").map(Number).reduce((w, h) => w / h) < 1;

  return (
    <div className={portrait ? "flex justify-center rounded-[1.75rem] bg-ink p-[6%]" : ""}>
      <div
        className={
          portrait
            ? "w-full max-w-sm overflow-hidden rounded-2xl ring-1 ring-white/10"
            : "overflow-hidden rounded-[1.75rem] ring-1 ring-ink/5"
        }
      >
        {content}
      </div>
    </div>
  );
}
