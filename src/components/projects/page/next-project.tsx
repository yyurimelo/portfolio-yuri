"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import type { Project } from "@/config/projects";

import { covers } from "../covers";

/** Big closing link to the following project; its cover wakes up on hover. */
export function NextProject({ project }: { project: Project }) {
  const [hovered, setHovered] = useState(false);
  const Cover = covers[project.slug];

  return (
    <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
      <Link
        href={`/projetos/${project.slug}`}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        className="group grid items-center gap-10 outline-none md:grid-cols-[1fr_1.2fr]"
      >
        <div>
          <p className="text-sm font-medium text-ink/50">Próximo projeto</p>
          <p className="mt-3 flex items-center gap-4 font-serif text-[clamp(3.5rem,8vw,7rem)] italic leading-none text-ink">
            {project.title}
            <ArrowRight
              aria-hidden
              className="size-[0.45em] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3"
            />
          </p>
          <p className="mt-4 max-w-md text-ink/60">{project.role}</p>
        </div>

        <div className="overflow-hidden rounded-[1.5rem] shadow-[0_40px_80px_-40px_rgb(10_20_60/0.5)] ring-1 ring-ink/5 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2 group-focus-visible:ring-4 group-focus-visible:ring-brand/50">
          <Cover active={hovered} />
        </div>
      </Link>
    </section>
  );
}
