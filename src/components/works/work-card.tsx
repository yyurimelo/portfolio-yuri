import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import type { SelectedWork, WorkShot } from "@/config/works";
import { cn } from "@/lib/utils";

type WorkCardProps = { work: SelectedWork };

/**
 * Soft frame with two real captures side by side: the landing large on the
 * left and a long scrolled page on the right. On hover the frame lifts and
 * the long page glides down, as if being scrolled.
 */
export function WorkCard({ work }: WorkCardProps) {
  return (
    <Link
      href={`/projetos/${work.slug}`}
      aria-label={`Ver projeto ${work.title}`}
      className="group block outline-none"
    >
      <div className="rounded-[2.25rem] bg-white/70 p-3 shadow-[0_40px_80px_-50px_rgb(10_20_60/0.45)] ring-1 ring-ink/6 transition-[translate,scale,box-shadow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2 group-hover:scale-[1.015] group-active:scale-[0.985] group-active:duration-200 group-hover:shadow-[0_55px_95px_-45px_rgb(10_20_60/0.55)] group-focus-visible:ring-4 group-focus-visible:ring-brand/50 sm:p-4">
        <div className="grid aspect-[4/3] grid-cols-[1.55fr_1fr] gap-3 overflow-hidden rounded-[1.5rem] bg-[#eef0f5] p-3 sm:gap-4 sm:p-4">
          <Shot shot={work.main} sizes="(min-width: 1280px) 30vw, 60vw" />
          <Shot shot={work.side} sizes="(min-width: 1280px) 20vw, 40vw" scrolls />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 px-1">
        <h3 className="flex items-center gap-2 text-2xl font-medium tracking-[-0.02em] text-ink sm:text-[2rem]">
          {work.title}
          <ArrowUpRight
            aria-hidden
            className="size-5 -translate-x-1 text-ink/40 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100"
          />
        </h3>
        <ul className="flex flex-wrap gap-2">
          {work.tags.map((tag) => (
            <li key={tag} className="rounded-full bg-[#eceef3] px-5 py-2.5 text-[0.95rem] text-ink/65">
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}

type ShotProps = { shot: WorkShot; sizes: string; scrolls?: boolean };

const EASE = "ease-[cubic-bezier(0.16,1,0.3,1)]";

/**
 * A framed capture. Static shots zoom in slightly on hover; scrolling shots
 * glide from top to bottom, moved with transforms (compositor only). The
 * frame is a size container so `100cqh` is its own height.
 */
function Shot({ shot, sizes, scrolls = false }: ShotProps) {
  return (
    <div className="relative overflow-hidden rounded-xl bg-black shadow-[0_12px_30px_-18px_rgb(10_20_60/0.45)] [container-type:size]">
      {scrolls ? (
        <Image
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          sizes={sizes}
          className={cn(
            "absolute inset-x-0 top-0 h-auto w-full will-change-transform",
            "motion-safe:transition-[translate] motion-safe:duration-[5s] motion-safe:ease-in-out",
            "group-hover:translate-y-[calc(-100%+100cqh)]",
          )}
        />
      ) : (
        <Image
          src={shot.src}
          alt={shot.alt}
          fill
          sizes={sizes}
          className={cn("object-cover object-top motion-safe:transition-[scale] motion-safe:duration-[1.2s] group-hover:scale-[1.05]", EASE)}
        />
      )}
    </div>
  );
}
