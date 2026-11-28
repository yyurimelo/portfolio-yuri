import { Inter, Newsreader } from "next/font/google";
import { Bell, Info, Send } from "lucide-react";

import { FadeIn } from "@/components/motion/fade-in";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-flow-sans" });
const newsreader = Newsreader({
  subsets: ["latin"],
  style: "italic",
  weight: "400",
  variable: "--font-flow-display",
});

/** Tokens from the Flow codebase (globals.css, dark theme is the default). */
const colors = [
  { name: "Laranja Flow", token: "--primary", value: "#FF6D1F", text: "text-white" },
  { name: "Grafite quente", token: "--background", value: "#0B0908", text: "text-white", ring: true },
  { name: "Superfície", token: "--muted", value: "#262626", text: "text-white" },
  { name: "Texto", token: "--foreground", value: "#FAFAFA", text: "text-[#0B0908]" },
  { name: "Texto suave", token: "--muted-foreground", value: "#A1A1A1", text: "text-[#0B0908]" },
  { name: "Destrutivo", token: "--destructive", value: "#FF6467", text: "text-[#0B0908]" },
];

/** Inter weight scale from the Flow frontend guide: hierarchy by contrast. */
const weights = [
  { name: "Extralight", value: 200, use: "metadados e eyebrows" },
  { name: "Light", value: 300, use: "texto secundário e labels" },
  { name: "Regular", value: 400, use: "corpo e navegação" },
  { name: "Medium", value: 500, use: "botões e estados ativos" },
  { name: "Semibold", value: 600, use: "títulos de página e cards" },
  { name: "Bold", value: 700, use: "só no hero" },
];

const radii = [
  { name: "sm", px: 6 },
  { name: "md", px: 8 },
  { name: "lg", px: 10 },
  { name: "xl", px: 14 },
  { name: "2xl", px: 18 },
];

/** From the Flow frontend guide. */
const rules = [
  "Cores só por tokens CSS (bg-background, text-primary…), nunca hardcoded.",
  "shadcn/ui é composto, nunca editado.",
  "Dark por padrão, light suportado. Mobile-first.",
];

/** From Flow's PRODUCT.md. */
const principles = [
  { title: "Uma ação clara por tela", text: "Toda tela tem um CTA principal. A navegação nunca compete com o conteúdo." },
  { title: "Energia no acento, não no ruído", text: "O laranja marca interação, estado e foco. Preto, branco e cinzas carregam o resto." },
  { title: "Respiro acima de densidade", text: "Padding generoso para notificações lidas num relance, sem cara de ferramenta corporativa." },
  { title: "Legibilidade instantânea", text: "Título, tipo e estado de leitura entendidos em menos de um segundo. Cor nunca é o único sinal." },
];

const label = "text-[11px] font-medium uppercase tracking-[0.16em] text-white/40";

/**
 * Flow's design system, presented in Flow's own world: its dark surface, its
 * orange, its type pair, and live replicas of its core components.
 */
export function FlowDesignSystem() {
  return (
    <section
      aria-labelledby="flow-ds-title"
      className={cn(inter.variable, newsreader.variable, "mx-auto max-w-6xl px-5 pb-20 sm:px-8 md:pb-28")}
    >
      <div className="overflow-hidden rounded-[1.75rem] bg-[#0B0908] p-5 font-[family-name:var(--font-flow-sans)] text-white sm:p-10 md:p-14">
        <FadeIn inView y={16} className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={label}>Flow · Design system</p>
            {/* Flow's own rule: Inter for everything, Newsreader only for the logotype. */}
            <h2
              id="flow-ds-title"
              className="mt-3 text-[clamp(2.5rem,5.5vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.03em]"
            >
              Energético, limpo, <span className="text-[#FF6D1F]">direto.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm font-light leading-relaxed text-white/55">
            O laranja é a personalidade: sinaliza atividade e urgência sem gritar. O resto da
            interface dá um passo atrás para o conteúdo aparecer.
          </p>
        </FadeIn>

        <FadeIn inView delay={0.05} className="mt-12">
          <h3 className={label}>Cores</h3>
          <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {colors.map((color) => (
              <li
                key={color.token}
                className={cn(
                  "flex aspect-[5/4] flex-col justify-end rounded-2xl p-4 sm:aspect-[4/5]",
                  color.text,
                  color.ring && "ring-1 ring-inset ring-white/12",
                )}
                style={{ background: color.value }}
              >
                <span className="text-sm font-medium">{color.name}</span>
                <span className="mt-1 font-mono text-[11px] opacity-60">{color.value}</span>
                <span className="font-mono text-[11px] opacity-40">{color.token}</span>
              </li>
            ))}
          </ul>
        </FadeIn>

        <div className="mt-12 grid grid-cols-1 gap-3 lg:grid-cols-2 [&>*]:min-w-0">
          <FadeIn inView className="flex flex-col rounded-2xl bg-white/[0.04] p-6 ring-1 ring-inset ring-white/8">
            <h3 className={label}>Logotipo · Newsreader Italic</h3>
            <p className="my-auto py-8 font-[family-name:var(--font-flow-display)] text-7xl italic leading-none text-[#FF6D1F] sm:text-8xl">
              Flow
            </p>
            <p className="text-sm font-light text-white/55">
              Sempre <code className="break-words font-mono text-xs text-white/75">font-display italic text-primary</code>.
              Usada só no nome da marca, nunca em outro texto.
            </p>
          </FadeIn>
          <FadeIn inView delay={0.08} className="rounded-2xl bg-white/[0.04] p-6 ring-1 ring-inset ring-white/8">
            <h3 className={label}>Interface · Inter Variable</h3>
            <ul className="mt-5 divide-y divide-white/8">
              {weights.map((weight) => (
                <li key={weight.value} className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <span className="text-xl" style={{ fontWeight: weight.value }}>
                    {weight.name}
                  </span>
                  <span className="text-xs font-light text-white/45 sm:text-right">
                    <span className="font-mono text-white/30">{weight.value}</span> · {weight.use}
                  </span>
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-[1.3fr_1fr] [&>*]:min-w-0">
          <FadeIn inView className="rounded-2xl bg-white/[0.04] p-6 ring-1 ring-inset ring-white/8">
            <h3 className={label}>Componentes</h3>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex h-9 items-center gap-2 rounded-[10px] bg-[#FF6D1F] px-4 text-sm font-medium">
                <Send className="size-3.5" aria-hidden />
                Enviar notificação
              </span>
              <span className="inline-flex h-9 items-center rounded-[10px] px-4 text-sm ring-1 ring-inset ring-white/15">
                Salvar rascunho
              </span>
              <span className="inline-flex h-6 items-center rounded-full bg-[#FF6D1F]/12 px-2.5 text-xs font-medium text-[#FF6D1F]">
                Não lida
              </span>
            </div>

            <div className="relative mt-6 flex gap-3 rounded-[14px] bg-[#171514] p-4 ring-1 ring-inset ring-white/8">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#FF6D1F]/10 text-[#FF6D1F]">
                <Bell className="size-3.5" aria-hidden />
              </span>
              <div className="min-w-0 pr-4">
                <p className="text-sm font-semibold leading-snug">Olá John, essa é pra você!</p>
                <p className="mt-0.5 truncate text-xs font-light text-white/50">
                  Fiquei sabendo que você está usando o Flow. Tenho uma tarefa simples pra você.
                </p>
                <p className="mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 whitespace-nowrap text-[11px] font-light text-white/40">
                  <span>Yuri Melo</span> <span className="text-white/20">·</span> <span>há 2 min</span>
                  <span className="text-white/20">·</span>
                  <span className="flex items-center gap-0.5 text-[#FF6D1F]/70">
                    <Info className="size-2.5" aria-hidden />
                    Informação
                  </span>
                </p>
              </div>
              <span className="absolute right-4 top-[18px] size-1.5 rounded-full bg-[#FF6D1F]" />
            </div>

            <div className="mt-2 flex gap-3 rounded-[14px] p-4 ring-1 ring-inset ring-white/5">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white/5 text-white/40">
                <Bell className="size-3.5" aria-hidden />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-light text-white/60">Deploy de sexta confirmado</p>
                <p className="mt-0.5 truncate text-xs font-extralight text-white/35">
                  Lida: peso mais leve e sem ponto. Cor nunca é o único sinal.
                </p>
              </div>
            </div>
          </FadeIn>

          <FadeIn inView delay={0.08} className="rounded-2xl bg-white/[0.04] p-6 ring-1 ring-inset ring-white/8">
            <h3 className={label}>Raio · base 0.625rem</h3>
            <ul className="mt-6 flex flex-wrap items-end gap-3">
              {radii.map((radius) => (
                <li key={radius.name} className="flex flex-col items-center gap-2">
                  <span
                    className="block size-12 border-l-2 border-t-2 border-[#FF6D1F]"
                    style={{ borderTopLeftRadius: radius.px * 1.6 }}
                  />
                  <span className="font-mono text-[11px] text-white/45">{radius.name}</span>
                </li>
              ))}
            </ul>

            <h3 className={cn(label, "mt-8")}>Regras de código</h3>
            <ul className="mt-3 space-y-2 text-sm font-light text-white/60">
              {rules.map((rule) => (
                <li key={rule} className="flex gap-2">
                  <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-[#FF6D1F]" />
                  {rule}
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>

        <FadeIn inView className="mt-12">
          <h3 className={label}>Princípios</h3>
          <ol className="mt-4 grid gap-x-10 gap-y-6 md:grid-cols-2">
            {principles.map((principle, index) => (
              <li key={principle.title} className="flex gap-4 border-t border-white/10 pt-5">
                <span className="font-mono text-xs text-[#FF6D1F]">0{index + 1}</span>
                <div>
                  <p className="font-medium">{principle.title}</p>
                  <p className="mt-1 text-sm font-light leading-relaxed text-white/55">{principle.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </FadeIn>
      </div>
    </section>
  );
}
