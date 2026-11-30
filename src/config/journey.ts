export type JourneyStep = {
  role: string;
  place: string;
  from: string;
  to: string;
  kind: "work" | "study";
};

/** Career and education, newest first. Dates match the résumé. */
export const journey: JourneyStep[] = [
  { role: "Desenvolvedor Full Stack", place: "Flock", from: "2026", to: "Hoje", kind: "work" },
  { role: "Analista Full Stack", place: "3Code", from: "2025", to: "2026", kind: "work" },
  { role: "Desenvolvedor Front-end", place: "iPrazos", from: "2025", to: "2026", kind: "work" },
  { role: "Estagiário Full Stack", place: "3Code", from: "2025", to: "2025", kind: "work" },
  { role: "Análise e Desenvolvimento de Sistemas", place: "UniAnchieta", from: "2025", to: "Hoje", kind: "study" },
  { role: "Técnico em Informática", place: "CEFET/RJ", from: "2022", to: "2025", kind: "study" },
];

export const journeyStart = "2022";
