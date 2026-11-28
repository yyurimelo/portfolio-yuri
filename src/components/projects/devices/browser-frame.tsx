import { cn } from "@/lib/utils";

type BrowserFrameProps = {
  url?: string;
  tone?: "dark" | "light";
  className?: string;
  children: React.ReactNode;
};

/** Minimal desktop window: traffic lights, address pill, content below. */
export function BrowserFrame({ url, tone = "dark", className, children }: BrowserFrameProps) {
  const dark = tone === "dark";

  return (
    <div
      className={cn(
        "overflow-hidden rounded-[1.6cqw] shadow-[0_3cqw_6cqw_-1cqw_rgb(0_0_0/0.55)] ring-1",
        dark ? "bg-[#121212] ring-white/10" : "bg-white ring-black/10",
        className,
      )}
    >
      <div
        className={cn(
          "flex h-[4.2cqw] items-center gap-[0.8cqw] px-[1.6cqw]",
          dark ? "bg-[#1a1a1a]" : "bg-[#f1f2f4]",
        )}
      >
        {["#ff5f57", "#febc2e", "#28c840"].map((color) => (
          <span key={color} className="size-[1.1cqw] rounded-full" style={{ background: color }} />
        ))}
        {url && (
          <span
            className={cn(
              "mx-auto truncate rounded-full px-[2cqw] py-[0.35cqw] text-[1.3cqw] leading-none",
              dark ? "bg-white/6 text-white/50" : "bg-black/5 text-black/45",
            )}
          >
            {url}
          </span>
        )}
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}
