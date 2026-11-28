export type CoverKey = "flock" | "nova" | "agile" | "paulo" | "iprazos" | "lyra" | "flow" | "mobi";

export type ProjectLink = { label: string; href: string };

export type ProjectMedia =
  | {
      kind: "video";
      src: string;
      poster: string;
      /** CSS aspect-ratio, so the player keeps its box before metadata loads. */
      aspect: string;
      caption: string;
      frame: "browser" | "plain";
      url?: string;
    }
  | {
      kind: "image";
      src: string;
      width: number;
      height: number;
      caption: string;
      frame: "browser" | "plain";
      url?: string;
    }
  | {
      kind: "phones";
      screens: string[];
      caption: string;
    };

export type Project = {
  slug: CoverKey;
  title: string;
  period: string;
  role: string;
  summary: string;
  highlights: string[];
  stack: string[];
  links: ProjectLink[];
  media: ProjectMedia[];
};

const linkedin = (slug: string) => `https://www.linkedin.com/posts/${slug}`;

export const projects: Project[] = [
  {
    slug: "flock",
    title: "Flock",
    period: "2026 — atual",
    role: "Full-stack · Produto em produção",
    summary:
      "Plataforma de memórias de eventos. Convidados enviam fotos e vídeos por um QR code, sem baixar app, e o anfitrião recebe um Wrapped curado por IA no fim da festa.",
    highlights: [
      "Faço parte do time que constrói o produto, com foco no Wrapped, no painel do anfitrião, na landing e no painel administrativo.",
      "Cada mídia passa por uma fila de classificação com IA que identifica o momento da festa e descarta conteúdo impróprio.",
      "Replay em formato de stories, fotolivro exportado em PDF e modo para projetar na festa.",
      "Pagamento via Pix com webhooks, storage no Cloudflare R2 e CI/CD com testes E2E em Playwright.",
      "Mais de 1.000 eventos criados na plataforma.",
    ],
    stack: ["Next.js", "TypeScript", "Expo", "Convex", "GSAP", "Motion", "Cloudflare R2", "Playwright", "Sentry"],
    links: [
      { label: "Ver site", href: "https://www.flock.cam/" },
      { label: "Wrapped de exemplo", href: "https://www.flock.cam/wrapped/xv-da-ana-flor" },
    ],
    media: [
      {
        kind: "video",
        frame: "browser",
        url: "flock.cam",
        src: "/projects/flock/landing.mp4",
        poster: "/projects/flock/landing-poster.webp",
        aspect: "16 / 10",
        caption: "Landing: do QR code na mesa ao álbum da festa inteira.",
      },
      {
        kind: "video",
        frame: "browser",
        url: "flock.cam/wrapped",
        src: "/projects/flock/wrapped.mp4",
        poster: "/projects/flock/wrapped-poster.webp",
        aspect: "16 / 10",
        caption: "Wrapped: a noite contada pelos olhos de quem estava lá.",
      },
    ],
  },
  {
    slug: "nova",
    title: "NOVA",
    period: "2026",
    role: "Full-stack · Produto autoral",
    summary:
      "Player de streaming com experiência premium para Windows e TVs Samsung e LG, com a mesma interface no PC e no controle remoto, e uma landing própria para apresentar e distribuir o app.",
    highlights: [
      "App desktop em Tauri (Rust) e interface React compartilhada com as TVs (Samsung Tizen e LG webOS).",
      "Monorepo por responsabilidade: domínio, provedores, player, navegação e design system em pacotes separados.",
      "Player com backends plugáveis (nativo, hls.js, mpegts.js) e recuperação com tentativas finitas, sem loops.",
      "Navegação por controle remoto com foco espacial: a mesma composição funciona na TV e no PC.",
      "Senha guardada no cofre do sistema e catálogo com cache stale-while-revalidate e busca indexada num Web Worker.",
      "Landing em Next.js com zoom interativo nos dispositivos e guia de instalação por plataforma.",
    ],
    stack: ["Tauri", "Rust", "React", "TypeScript", "Vite", "hls.js", "Next.js 16", "IndexedDB"],
    links: [],
    media: [
      {
        kind: "video",
        frame: "browser",
        url: "nova",
        src: "/projects/nova/intro.mp4",
        poster: "/projects/nova/intro-poster.webp",
        aspect: "16 / 10",
        caption: "Landing: o horizonte surgindo no hero, a seção de produto e o zoom interativo no notebook e na TV.",
      },
      {
        kind: "image",
        frame: "browser",
        url: "nova",
        src: "/projects/nova/devices.webp",
        width: 1920,
        height: 1200,
        caption: "A mesma interface no notebook e na TV; cada dispositivo abre em zoom ao clicar.",
      },
      {
        kind: "image",
        frame: "browser",
        url: "nova/plataformas",
        src: "/projects/nova/downloads.webp",
        width: 1920,
        height: 1200,
        caption: "Página de download com o passo a passo para Windows, Samsung e LG.",
      },
    ],
  },
  {
    slug: "agile",
    title: "Agile",
    period: "2025 — 2026",
    role: "Full-stack · 3Code",
    summary:
      "Plataforma de gestão da 3Code: sistema de tickets com SLA e histórico em tempo real, quadros Kanban e dashboards de KPIs, além da landing page e da documentação do produto.",
    highlights: [
      "Front-end em React e Vite com back-end em C#/.NET.",
      "Integração com a API automatizada via Swagger e Orval, gerando tipagens e hooks.",
      "Tickets com índices no banco, paginação nas APIs e cache com TanStack Query.",
      "Landing page em Next.js e documentação completa do produto com Mintlify e MDX.",
    ],
    stack: ["React", "TypeScript", "C#", ".NET", "React Query", "Orval", "Next.js", "Mintlify"],
    links: [],
    media: [
      {
        kind: "video",
        frame: "browser",
        url: "agile · 3code",
        src: "/projects/agile/landing.mp4",
        poster: "/projects/agile/landing-poster.webp",
        aspect: "16 / 9",
        caption: "Landing page do Agile.",
      },
      {
        kind: "video",
        frame: "plain",
        src: "/projects/agile/promo.mp4",
        poster: "/projects/agile/promo-poster.webp",
        aspect: "480 / 597",
        caption: "Teaser de lançamento mostrando o sistema de tickets.",
      },
    ],
  },
  {
    slug: "paulo",
    title: "paulodsgn",
    period: "2026",
    role: "Front-end · Design de Paulo",
    summary:
      "Portfólio do designer Paulo. Ele desenhou tudo no Figma e eu transformei em código, cuidando de cada transição para o site ter o mesmo acabamento do layout.",
    highlights: [
      "Parceria designer e dev: o layout veio do Figma do Paulo, a implementação é minha.",
      "Intro animada com a marca e transição em onda, na cor de cada projeto, ao abrir um case.",
      "Páginas de case com slider de antes e depois e carrossel de resultados.",
      "Do Figma ao código com Claude Code e o MCP do Figma, lendo o design direto do arquivo, com componentes organizados por seção e tokens de design centralizados.",
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind 4", "Figma", "Claude Code", "Figma MCP"],
    links: [{ label: "Ver site", href: "https://www.paulodsgn.com.br/" }],
    media: [
      {
        kind: "video",
        frame: "browser",
        url: "paulodsgn.com.br",
        src: "/projects/paulo/showcase.mp4",
        poster: "/projects/paulo/showcase-poster.webp",
        aspect: "16 / 10",
        caption: "Intro da marca, hero e lista de cases.",
      },
    ],
  },
  {
    slug: "iprazos",
    title: "iPrazos",
    period: "2025 — 2026",
    role: "Front-end · Site institucional",
    summary:
      "Site oficial do iPrazos, hub de soluções jurídicas focado em automação de prazos processuais, pensado para apresentar cada produto e captar leads.",
    highlights: [
      "Next.js com Server Actions para a integração server-side com a API.",
      "Captação de leads com formulários validados por React Hook Form e Zod.",
      "Componentes reutilizáveis com Tailwind e shadcn/ui, responsivo em qualquer tela.",
      "Design construído em parceria, do protótipo no Figma ao código.",
    ],
    stack: ["Next.js", "Server Actions", "React Hook Form", "Zod", "Tailwind", "shadcn/ui"],
    links: [
      {
        label: "Post no LinkedIn",
        href: linkedin("yyurimelo_nextjs-tailwind-frontend-activity-7388587623952502784-0Vo2"),
      },
    ],
    media: [
      {
        kind: "video",
        frame: "browser",
        url: "iprazos.adv.br",
        src: "/projects/iprazos/site.mp4",
        poster: "/projects/iprazos/site-poster.webp",
        aspect: "16 / 9",
        caption: "Navegação pelo site na versão entregue.",
      },
    ],
  },
  {
    slug: "lyra",
    title: "Lyra Chat",
    period: "2025",
    role: "Full-stack · Projeto autoral",
    summary:
      "Chat em tempo real entre amigos, construído do zero e colocado em produção: login com Google, notificações e mensagens instantâneas com SignalR.",
    highlights: [
      "Meu primeiro full-stack em C# do zero, do back-end ao deploy.",
      "Back-end em .NET 8 com DDD, Entity Framework Core e PostgreSQL.",
      "Mensagens e notificações em tempo real com SignalR.",
      "Front com TanStack Query (incluindo infinite query), TanStack Router e i18n.",
    ],
    stack: ["React", "TypeScript", "TanStack", "C#", ".NET 8", "SignalR", "PostgreSQL", "Supabase"],
    links: [
      { label: "GitHub", href: "https://github.com/yyurimelo/LyraWeb" },
      {
        label: "Post no LinkedIn",
        href: linkedin("yyurimelo_full-stack-dotnet-react-activity-7419048473020424192-anjg"),
      },
    ],
    media: [
      {
        kind: "image",
        frame: "browser",
        url: "lyra · Yuri",
        src: "/projects/lyra/conversation-yuri.webp",
        width: 1920,
        height: 1200,
        caption: "Conversa do lado do Yuri: cada usuário escolhe a cor primária da interface.",
      },
      {
        kind: "image",
        frame: "browser",
        url: "lyra · Camila",
        src: "/projects/lyra/conversation-camila.webp",
        width: 1920,
        height: 1200,
        caption: "A mesma conversa do outro lado, entregue em tempo real pelo SignalR.",
      },
      {
        kind: "image",
        frame: "browser",
        url: "lyra · notificações",
        src: "/projects/lyra/notifications-panel.webp",
        width: 1920,
        height: 1200,
        caption: "Notificações de mensagens e solicitações de amizade.",
      },
      {
        kind: "image",
        frame: "browser",
        url: "lyra · configurações",
        src: "/projects/lyra/profile-settings.webp",
        width: 1920,
        height: 1200,
        caption: "Perfil com login Google e personalização de cores.",
      },
      {
        kind: "video",
        frame: "plain",
        src: "/projects/lyra/chat.mp4",
        poster: "/projects/lyra/chat-poster.webp",
        aspect: "1920 / 900",
        caption: "Gravação original: duas contas conversando lado a lado.",
      },
    ],
  },
  {
    slug: "flow",
    title: "Flow",
    period: "2026",
    role: "Full-stack · Projeto autoral",
    summary:
      "Sistema de notificações em tempo real com pipeline assíncrono de verdade: HTTP → RabbitMQ → Redis Pub/Sub → Socket.IO → cliente.",
    highlights: [
      "Construído para estudar sistemas distribuídos na prática, não só na teoria.",
      "A API publica na fila do RabbitMQ; um worker em container separado processa e emite via Redis Pub/Sub.",
      "O servidor WebSocket distribui os eventos e o front aplica direto no cache do TanStack Query.",
      "Tudo orquestrado em Docker, com MongoDB e Prisma.",
    ],
    stack: ["React 19", "TypeScript", "Node.js", "RabbitMQ", "Redis", "Socket.IO", "MongoDB", "Docker"],
    links: [
      { label: "GitHub", href: "https://github.com/yyurimelo/flow" },
      {
        label: "Post no LinkedIn",
        href: linkedin("yyurimelo_nodejs-typescript-express-ugcPost-7470469320708358145-1VnD"),
      },
    ],
    media: [
      {
        kind: "video",
        frame: "plain",
        src: "/projects/flow/preview.mp4",
        poster: "/projects/flow/preview-poster.webp",
        aspect: "1280 / 602",
        caption: "Admin envia, o destinatário recebe na hora: duas sessões lado a lado.",
      },
      {
        kind: "image",
        frame: "plain",
        src: "/projects/flow/architecture.webp",
        width: 1280,
        height: 640,
        caption:
          "Arquitetura: a API só publica na fila; o worker processa e emite no Redis, e o WebSocket entrega a todos os clientes conectados.",
      },
      {
        kind: "image",
        frame: "browser",
        url: "flow · histórico",
        src: "/projects/flow/inbox.webp",
        width: 1920,
        height: 1200,
        caption: "Caixa de entrada com o sino aberto: não lidas marcadas por peso e ponto.",
      },
      {
        kind: "image",
        frame: "browser",
        url: "flow · criar notificação",
        src: "/projects/flow/create.webp",
        width: 1920,
        height: 1200,
        caption: "Editor rico com prévia ao vivo de como a notificação vai chegar.",
      },
      {
        kind: "image",
        frame: "browser",
        url: "flow · gerenciamento",
        src: "/projects/flow/management.webp",
        width: 1920,
        height: 1200,
        caption: "Gerenciamento do admin, com os comunicados para todos os usuários.",
      },
    ],
  },
  {
    slug: "mobi",
    title: "MOBI",
    period: "2023",
    role: "Mobile · CEFET/RJ",
    summary:
      "App mobile para estudantes do CEFET/RJ registrarem seus itinerários e trechos de deslocamento, com geolocalização e back-end em Spring Boot.",
    highlights: [
      "App em React Native e Expo, testado em Android.",
      "Geolocalização via OpenStreetMap para capturar latitude e longitude.",
      "API RESTful em Java Spring Boot.",
      "1º lugar na SEPEX e apresentado em eventos como a FECTI.",
    ],
    stack: ["React Native", "Expo", "Java", "Spring Boot", "OpenStreetMap"],
    links: [
      {
        label: "Post no LinkedIn",
        href: linkedin("yyurimelo_quero-compartilhar-com-voc%C3%AAs-um-dos-meus-activity-7354866599155187712-spBa"),
      },
    ],
    media: [
      {
        kind: "phones",
        screens: [
          "/projects/mobi/login.webp",
          "/projects/mobi/dashboard.webp",
          "/projects/mobi/router.webp",
          "/projects/mobi/form.webp",
        ],
        caption: "Login, painel, itinerários e cadastro de trechos.",
      },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

/** The project after `slug`, wrapping around, for the "next project" link. */
export function getNextProject(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
