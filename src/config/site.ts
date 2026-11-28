export const siteConfig = {
  name: "Yuri Melo",
  firstName: "Yuri",
  title: "Yuri Melo | Full-stack Developer",
  description:
    "Desenvolvedor full-stack focado em engenharia de software e IA. Construo produtos digitais rápidos, escaláveis e inteligentes, da arquitetura ao último pixel.",
  locale: "pt-BR",
  location: "Rio de Janeiro, Brasil",
  tagline: "Full-stack · Engenharia de Software & IA",
  roles: ["Full-stack Developer", "Software Engineer", "AI Builder"],
  intro:
    "apaixonado por construir produtos digitais rápidos e inteligentes, da arquitetura ao último pixel, que entregam valor real.",
  availability: "Disponível para projetos",
  proof: {
    highlight: "+1.000 eventos",
    text: "já rodaram em produção com código meu no Flock, além de sistemas web e mobile.",
  },
  contact: {
    email: "yuri.devsy@gmail.com",
    phoneLabel: "+55 (21) 97667-6575",
    whatsapp:
      "https://wa.me/5521976676575?text=Ol%C3%A1%20Yuri%2C%20encontrei%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar.",
  },
  socials: [
    { label: "LinkedIn", handle: "yyurimelo", href: "https://www.linkedin.com/in/yyurimelo/" },
    { label: "GitHub", handle: "yyurimelo", href: "https://github.com/yyurimelo" },
    { label: "Instagram", handle: "@yyurimelo", href: "https://www.instagram.com/yyurimelo/" },
  ],
  resume: [
    { label: "Currículo (PT)", href: "/cv/yuri-melo-fullstack-pt.pdf" },
    { label: "Resume (EN)", href: "/cv/yuri-melo-fullstack-en.pdf" },
  ],
  navigation: [
    { label: "Início", href: "/#inicio" },
    { label: "Sobre", href: "/#sobre" },
    { label: "Projetos", href: "/#projetos" },
    { label: "Contato", href: "/#contato" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
