import { FadeIn } from "@/components/motion/fade-in";
import type { Project } from "@/config/projects";

/** What was built, as a numbered list, plus the stack. */
export function ProjectDetails({ project }: { project: Project }) {
  return (
    <section className="border-y border-ink/8 bg-white/50">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 md:grid-cols-[1fr_1.6fr] md:py-28">
        <FadeIn inView y={16}>
          <h2 className="font-serif text-[clamp(2.5rem,5vw,4rem)] italic leading-none text-ink">
            O que eu fiz
          </h2>
          <div className="mt-8">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/45">Stack</h3>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full bg-ink/5 px-3 py-1.5 text-xs font-medium text-ink/80"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>

        <ol className="divide-y divide-ink/8">
          {project.highlights.map((highlight, index) => (
            <FadeIn
              key={highlight}
              inView
              delay={index * 0.08}
              y={14}
              className="flex gap-6 py-5 first:pt-0"
            >
              <span className="pt-0.5 text-sm tabular-nums text-ink/35">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="text-lg leading-relaxed text-ink/85">{highlight}</p>
            </FadeIn>
          ))}
        </ol>
      </div>
    </section>
  );
}
