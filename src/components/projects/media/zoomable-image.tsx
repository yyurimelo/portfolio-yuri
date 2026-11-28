"use client";

import Image from "next/image";
import { Dialog } from "@base-ui/react/dialog";
import { Maximize2, X } from "lucide-react";

type ZoomableImageProps = {
  src: string;
  width: number;
  height: number;
  alt: string;
  sizes: string;
  className?: string;
};

/**
 * An image that opens full screen on click (Esc, backdrop or the close
 * button dismisses it). The expanded view is as large as the viewport allows
 * while keeping the image's own proportions.
 */
export function ZoomableImage({ src, width, height, alt, sizes, className }: ZoomableImageProps) {
  const ratio = width / height;

  return (
    <Dialog.Root>
      <Dialog.Trigger
        aria-label={`Ampliar imagem: ${alt}`}
        className="group relative block size-full cursor-zoom-in outline-none focus-visible:ring-4 focus-visible:ring-brand/50"
      >
        <Image src={src} alt={alt} width={width} height={height} sizes={sizes} className={className} />
        <span
          aria-hidden
          className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-black/55 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          <Maximize2 className="size-4" />
        </span>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-ink/85 backdrop-blur-sm transition-opacity duration-300 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
        <Dialog.Popup
          className="fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 outline-none transition-[opacity,scale] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[starting-style]:scale-95 data-[starting-style]:opacity-0"
          style={{ width: `min(94vw, calc(88svh * ${ratio}))` }}
        >
          <Dialog.Title className="sr-only">{alt}</Dialog.Title>
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            sizes="94vw"
            className="h-auto w-full rounded-xl shadow-2xl"
          />
          <Dialog.Close
            aria-label="Fechar"
            className="absolute -right-2 -top-12 grid size-10 cursor-pointer place-items-center rounded-full bg-white text-ink shadow-lg outline-none transition-transform hover:scale-105 focus-visible:ring-4 focus-visible:ring-brand/50 sm:-right-4 sm:-top-4"
          >
            <X className="size-4" />
          </Dialog.Close>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
