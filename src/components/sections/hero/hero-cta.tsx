"use client";

import { ArrowRight } from "lucide-react";

import { ContactDialog } from "@/components/contact/contact-dialog";
import { Magnetic } from "@/components/motion/magnetic";

/** Primary call to action. A fill sweeps in from the left on hover. */
export function HeroCta() {
  return (
    <Magnetic strength={0.25}>
      <ContactDialog>
        <button
          type="button"
          className="group relative inline-flex h-14 cursor-pointer items-center gap-3 overflow-hidden rounded-full bg-ink pl-2 pr-7 text-sm font-medium text-white shadow-[0_18px_40px_-16px_rgb(10_20_60/0.6)] outline-none focus-visible:ring-4 focus-visible:ring-brand/40"
        >
          <span
            aria-hidden
            className="absolute inset-0 origin-left scale-x-0 rounded-full bg-brand transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
          />
          <span className="relative grid size-10 place-items-center rounded-full bg-white/10 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-45">
            <ArrowRight className="size-4" aria-hidden />
          </span>
          <span className="relative">Vamos conversar</span>
        </button>
      </ContactDialog>
    </Magnetic>
  );
}
