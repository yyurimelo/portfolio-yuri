import type { IconType } from "react-icons";
import {
  SiDocker,
  SiDotnet,
  SiExpo,
  SiFigma,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

import { PauseOffscreenSection } from "@/components/motion/pause-offscreen";

const stack: { name: string; icon: IconType }[] = [
  { name: "TypeScript", icon: SiTypescript },
  { name: "React", icon: SiReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "NestJS", icon: SiNestjs },
  { name: ".NET", icon: SiDotnet },
  { name: "Expo", icon: SiExpo },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "Tailwind", icon: SiTailwindcss },
  { name: "Docker", icon: SiDocker },
  { name: "Figma", icon: SiFigma },
];

/** Infinite, edge-faded logo strip. Pure CSS; pauses on hover and off screen. */
export function StackMarquee() {
  return (
    <PauseOffscreenSection aria-label="Tecnologias" className="relative bg-paper py-10">
      <div className="group flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1}
            className="flex shrink-0 animate-marquee items-center gap-14 pr-14 group-hover:[animation-play-state:paused] motion-reduce:animate-none"
          >
            {stack.map(({ name, icon: Icon }) => (
              <li
                key={name}
                className="flex items-center gap-2.5 text-lg font-medium text-ink/35 transition-colors duration-300 hover:text-ink"
              >
                <Icon className="size-5" aria-hidden />
                {name}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </PauseOffscreenSection>
  );
}
