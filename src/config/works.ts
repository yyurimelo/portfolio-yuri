import type { CoverKey } from "./projects";

export type WorkShot = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export type SelectedWork = {
  /** Links to the project's case page. */
  slug: CoverKey;
  title: string;
  tags: string[];
  /** Tall capture of the landing, shown large on the left. */
  main: WorkShot;
  /** Long scrolled capture beside it (inner page or app screens). */
  side: WorkShot;
};

/** Hand-picked projects shown as large two-column compositions of real screens. */
export const selectedWorks: SelectedWork[] = [
  {
    slug: "flock",
    title: "Flock",
    tags: ["Produto", "IA"],
    main: {
      src: "/projects/flock/works-landing-2x.webp",
      width: 1640,
      height: 2000,
      alt: "Landing do Flock",
    },
    side: {
      src: "/projects/flock/works-wrapped-2x.webp",
      width: 860,
      height: 3150,
      alt: "Wrapped do Flock: álbum XV Ana Flor organizado por momentos",
    },
  },
  {
    slug: "nova",
    title: "NOVA",
    tags: ["Multiplataforma", "Landing"],
    main: {
      src: "/projects/nova/works-landing-tall.webp",
      width: 1100,
      height: 1375,
      alt: "Landing do NOVA: hero e seção de produto",
    },
    side: {
      src: "/projects/nova/works-app-tall.webp",
      width: 760,
      height: 1710,
      alt: "App NOVA: início, filmes, detalhes e TV ao vivo",
    },
  },
];
