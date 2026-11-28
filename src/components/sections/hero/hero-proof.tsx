import { SiDotnet, SiNextdotjs, SiNodedotjs, SiReact } from "react-icons/si";

import { siteConfig } from "@/config/site";

const stack = [
  { name: "React", icon: SiReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: ".NET", icon: SiDotnet },
  { name: "Node.js", icon: SiNodedotjs },
];

/** Social proof: core stack as an avatar row plus a real production number. */
export function HeroProof() {
  return (
    <div className="flex items-center gap-4">
      <ul className="flex -space-x-2.5" aria-label="Stack principal">
        {stack.map(({ name, icon: Icon }) => (
          <li
            key={name}
            title={name}
            className="grid size-10 place-items-center rounded-full bg-ink text-white ring-[3px] ring-paper"
          >
            <Icon className="size-4" aria-hidden />
            <span className="sr-only">{name}</span>
          </li>
        ))}
      </ul>
      <p className="max-w-56 text-[0.8rem] leading-snug text-ink/60">
        <strong className="font-semibold text-ink">{siteConfig.proof.highlight}</strong>{" "}
        {siteConfig.proof.text}
      </p>
    </div>
  );
}
