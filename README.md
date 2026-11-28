# Yuri Melo — Portfólio

Portfólio pessoal de Yuri Melo, desenvolvedor full-stack.

## Stack

- Next.js 16 (App Router, Cache Components) + React 19 + TypeScript
- Tailwind CSS 4 + shadcn/ui (Base UI)
- Motion para animações e Lenis para scroll suave

## Rodando

```bash
pnpm install
pnpm dev
```

## Estrutura

```
src/
  app/                  rotas (home e /projetos/[slug])
  config/               conteúdo: dados do site e dos projetos
  components/
    motion/             primitivas de animação reutilizáveis
    layout/             header e menu
    sections/           seções da home (hero, projetos, stack)
    projects/           carrossel, capas, molduras e página de projeto
  hooks/  lib/          utilitários e curvas de animação
public/projects/        imagens e vídeos de cada projeto
```

Textos e projetos são editados em `src/config`.
