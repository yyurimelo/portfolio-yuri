import { cn } from "@/lib/utils";

type PhoneFrameProps = {
  className?: string;
  children: React.ReactNode;
};

/** Modern phone silhouette with a thin bezel and a dynamic island. */
export function PhoneFrame({ className, children }: PhoneFrameProps) {
  return (
    <div
      className={cn(
        "aspect-[9/19.5] rounded-[3.4cqw] bg-[#0c0c0c] p-[0.55cqw] shadow-[0_3cqw_6cqw_-1cqw_rgb(0_0_0/0.6)] ring-1 ring-white/15",
        className,
      )}
    >
      <div className="relative size-full overflow-hidden rounded-[2.9cqw] bg-black">
        {children}
        <span
          aria-hidden
          className="absolute left-1/2 top-[1.6%] h-[3.2%] w-[30%] -translate-x-1/2 rounded-full bg-black"
        />
      </div>
    </div>
  );
}
