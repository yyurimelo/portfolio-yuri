"use client";

import { AnimatePresence, motion, type MotionValue } from "motion/react";

import { EASE_OUT } from "@/lib/motion";

type DragCursorProps = {
  visible: boolean;
  label: "Arraste" | "Ver projeto";
  dragging: boolean;
  x: MotionValue<number>;
  y: MotionValue<number>;
};

/** Glass pill that trails the pointer over the carousel; its label morphs in place. */
export function DragCursor({ visible, label, dragging, x, y }: DragCursorProps) {
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none absolute left-0 top-0 z-20"
      style={{ x, y }}
    >
      <AnimatePresence>
        {visible && (
          <motion.div
            layout
            className="flex -translate-x-1/2 -translate-y-1/2 items-center overflow-hidden whitespace-nowrap rounded-full bg-white/90 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ink shadow-[0_10px_30px_-10px_rgb(10_20_60/0.4)] ring-1 ring-white"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: dragging ? 0.88 : 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
          >
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={label}
                className="flex items-center gap-2"
                initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)", transitionEnd: { filter: "none" } }}
                exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                transition={{ duration: 0.35, ease: EASE_OUT }}
              >
                {label === "Arraste" ? (
                  <>
                    <span>←</span>
                    Arraste
                    <span>→</span>
                  </>
                ) : (
                  <>
                    Ver projeto
                    <span>↗</span>
                  </>
                )}
              </motion.span>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
