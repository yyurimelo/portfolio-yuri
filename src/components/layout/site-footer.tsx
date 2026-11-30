"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

import { ContactDialog } from "@/components/contact/contact-dialog";
import { FadeIn } from "@/components/motion/fade-in";
import { Magnetic } from "@/components/motion/magnetic";
import { SplitReveal } from "@/components/motion/split-reveal";
import { siteConfig } from "@/config/site";
import { EASE_OUT } from "@/lib/motion";

const links = [
  { label: "Início", href: "/#inicio" },
  { label: "Sobre", href: "/#sobre" },
  { label: "Projetos", href: "/#projetos" },
  { label: "Processo", href: "/#processo" },
  { label: "Trabalhos", href: "/#trabalhos" },
];

/**
 * Closing call to action under a band of hero blue, a slim nav row, and the
 * name set huge in the serif, bleeding off the bottom edge.
 */
export function SiteFooter() {
  return (
    <footer id="contato" className="relative overflow-hidden bg-paper">
      {/* Full-bleed band of hero blue: edge to edge, fading out around the headline. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[17rem] md:h-[19.5rem]"
        style={{
          background:
            "linear-gradient(180deg, var(--color-brand-soft) 0%, color-mix(in oklab, var(--color-brand-soft) 75%, var(--color-brand-mist)) 38%, var(--color-brand-mist) 68%, var(--color-paper) 100%)",
        }}
      />

      <div className="relative mx-auto flex max-w-4xl flex-col items-center px-5 pt-20 text-center md:pt-28">
        <h2 className="text-ink">
          <SplitReveal
            text="Vamos tirar sua ideia do papel"
            className="block text-[clamp(2.4rem,6vw,5rem)] font-medium leading-[1] tracking-[-0.035em]"
          />
        </h2>
        <FadeIn inView delay={0.2} y={12}>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-snug text-ink/70">
            Aberto a novas oportunidades, parcerias e projetos desafiadores. Me conta o que você
            quer construir.
          </p>
        </FadeIn>
        <FadeIn inView delay={0.35} y={12} className="mt-10">
          <Magnetic strength={0.25}>
            <ContactDialog>
              <button
                type="button"
                className="group inline-flex h-12 cursor-pointer items-center gap-2.5 rounded-full bg-ink px-6 text-sm font-medium text-white shadow-[0_16px_36px_-16px_rgb(10_20_60/0.6)] outline-none transition-colors duration-300 hover:bg-brand focus-visible:ring-4 focus-visible:ring-brand/40"
              >
                <ArrowRight
                  aria-hidden
                  className="size-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-45"
                />
                Entrar em contato
              </button>
            </ContactDialog>
          </Magnetic>
        </FadeIn>
      </div>

      <div className="relative mx-auto mt-24 flex max-w-screen-2xl flex-col gap-6 px-5 sm:px-8 md:mt-32 md:flex-row md:items-center md:justify-between">
        <nav aria-label="Rodapé">
          <ul className="flex flex-wrap gap-x-7 gap-y-2 text-[1.05rem] text-ink">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-brand">
                  {link.label}
                </Link>
              </li>
            ))}
            {siteConfig.socials.map((social) => (
              <li key={social.href}>
                <a href={social.href} target="_blank" rel="noreferrer" className="text-ink/55 transition-colors hover:text-brand">
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="text-sm text-ink/55">
          © {process.env.NEXT_PUBLIC_BUILD_YEAR} {siteConfig.name}. Todos os direitos reservados.
        </p>
      </div>

      {/* The name fills the width; the bottom of the letters is cut by the page edge. */}
      <div aria-hidden className="relative mt-6 h-[20vw] select-none overflow-hidden md:mt-10">
        <motion.p
          className="whitespace-nowrap text-center font-serif text-[27.5vw] italic leading-[0.85] tracking-[-0.04em] text-ink"
          initial={{ y: "35%" }}
          whileInView={{ y: "0%" }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: EASE_OUT }}
        >
          {siteConfig.name}
        </motion.p>
      </div>
    </footer>
  );
}
