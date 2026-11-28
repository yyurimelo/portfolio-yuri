"use client";

import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { EASE_OUT } from "@/lib/motion";

type MenuToggleProps = {
  open: boolean;
  onToggle: () => void;
  controls: string;
  ref?: React.Ref<HTMLButtonElement>;
};

/** Circular menu button. Icons swap with a short rotate + fade. */
export function MenuToggle({ open, onToggle, controls, ref }: MenuToggleProps) {
  const Icon = open ? X : Menu;

  return (
    <button
      ref={ref}
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      aria-controls={controls}
      aria-label={open ? "Fechar menu" : "Abrir menu"}
      className={cn(
        "relative grid size-12 cursor-pointer place-items-center rounded-full border transition-colors duration-500",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
        open
          ? "border-white/15 bg-white/10 text-white"
          : "border-ink/10 bg-white/70 text-ink backdrop-blur-md hover:bg-white",
      )}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={open ? "close" : "open"}
          className="col-start-1 row-start-1"
          initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 90, scale: 0.6 }}
          transition={{ duration: 0.35, ease: EASE_OUT }}
        >
          <Icon className="size-5" strokeWidth={1.75} aria-hidden />
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
