export type Testimonial = {
  /** Verbatim excerpt from the LinkedIn recommendation. */
  quote: string;
  name: string;
  role: string;
  /** Illustrated avatar (not a photo of the person). */
  avatar: string;
};

/** Recommendations received on LinkedIn (excerpts kept word for word). */
export const testimonials: Testimonial[] = [
  {
    quote:
      "Yuri é esforçado, inteligente e criativo, destacando-se pela capacidade de gerar ideias e colocá-las em prática. Sua postura proativa e suas iniciativas trazem melhorias reais, impactando diretamente o time e os resultados.",
    name: "Abner Arruda",
    role: "Infrastructure and Security Analyst",
    avatar: "/testimonials/abner.svg",
  },
  {
    quote:
      "É um profissional articulado, capaz de atuar com maestria tanto em atividades coletivas, sendo um companheiro de trabalho fiel e prezando pelo espírito de equipe, quanto individuais, demonstrando sua proatividade e autonomia.",
    name: "Nicolas Rezende",
    role: "Graduando em Engenharia Ambiental",
    avatar: "/testimonials/nicolas.svg",
  },
];
