"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";

import type { Project } from "@/config/projects";
import { cn } from "@/lib/utils";

import { covers } from "./covers";

type ProjectCardProps = {
  project: Project;
  active: boolean;
  /** Return false to cancel navigation (e.g. the press was actually a drag). */
  shouldNavigate: () => boolean;
  onFocus?: (event: React.FocusEvent<HTMLElement>) => void;
  onHoverChange?: (hovered: boolean) => void;
};

const hoverSpring = { stiffness: 160, damping: 18, mass: 0.5 };

/**
 * Cover plus caption, linking to the project page. On hover the cover lifts
 * and tilts toward the pointer, all on springs so it never snaps.
 */
export function ProjectCard({
  project,
  active,
  shouldNavigate,
  onFocus,
  onHoverChange,
}: ProjectCardProps) {
  const Cover = covers[project.slug];
  const reduceMotion = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const hover = useMotionValue(0);

  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-5, 5]), hoverSpring);
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [4, -4]), hoverSpring);
  const lift = useSpring(useTransform(hover, [0, 1], [0, -10]), hoverSpring);
  const scale = useSpring(useTransform(hover, [0, 1], [1, 1.02]), hoverSpring);

  const handleMove = (event: React.PointerEvent<HTMLElement>) => {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const handleEnter = () => {
    hover.set(reduceMotion ? 0 : 1);
    onHoverChange?.(true);
  };

  const handleLeave = () => {
    hover.set(0);
    pointerX.set(0);
    pointerY.set(0);
    onHoverChange?.(false);
  };

  return (
    <Link
      href={`/projetos/${project.slug}`}
      draggable={false}
      onClick={(event) => !shouldNavigate() && event.preventDefault()}
      onFocus={onFocus}
      onPointerMove={handleMove}
      onPointerEnter={handleEnter}
      onPointerLeave={handleLeave}
      aria-label={`Ver projeto ${project.title}`}
      className="group block select-none outline-none [perspective:1200px]"
    >
      <motion.div
        style={{ rotateX, rotateY, y: lift, scale }}
        className={cn(
          "overflow-hidden rounded-[1.4rem] shadow-[0_30px_60px_-30px_rgb(10_20_60/0.45)] ring-1 ring-ink/5 transition-shadow duration-700",
          "group-hover:shadow-[0_45px_80px_-30px_rgb(10_20_60/0.55)]",
          "group-focus-visible:ring-4 group-focus-visible:ring-brand/50",
        )}
      >
        <Cover active={active} />
      </motion.div>

      <div className="mt-5 flex items-center justify-between gap-4 px-1">
        <div className="min-w-0">
          <h3 className="text-lg font-semibold leading-tight text-ink">{project.title}</h3>
          <p className="mt-1 truncate text-sm leading-tight text-ink/50">{project.role}</p>
        </div>
        <span
          className={cn(
            "inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full px-3.5 text-xs font-medium leading-none transition-colors duration-500",
            active ? "bg-ink text-white" : "bg-ink/5 text-ink/60",
          )}
        >
          {project.period}
          <ArrowUpRight
            aria-hidden
            className={cn(
              "size-3.5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
              active && "rotate-45",
            )}
          />
        </span>
      </div>
    </Link>
  );
}
