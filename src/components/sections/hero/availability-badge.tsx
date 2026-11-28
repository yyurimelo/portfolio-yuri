import { siteConfig } from "@/config/site";

export function AvailabilityBadge() {
  return (
    <p className="inline-flex items-center gap-2.5 rounded-full bg-white py-2.5 pl-3 pr-5 text-sm font-medium text-ink shadow-[0_10px_30px_-12px_rgb(10_20_60/0.35)] ring-1 ring-ink/5">
      <span className="relative grid size-3.5 place-items-center" aria-hidden>
        <span className="absolute inset-0 animate-ping rounded-full bg-brand/50 motion-reduce:animate-none" />
        <span className="size-2.5 rounded-full bg-brand ring-4 ring-brand/20" />
      </span>
      {siteConfig.availability}
    </p>
  );
}
