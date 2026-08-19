export type ProjectStatus = "published" | "preparing";

export type Project = {
  slug: string;
  title: string;
  summary: string;
  year: number;
  category: string;
  cover: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  technologies: readonly string[];
  role: string;
  featured: boolean;
  status: ProjectStatus;
  caseStudy?: {
    context: string;
    challenge: string;
    approach: readonly {
      title: string;
      description: string;
    }[];
    technical: string;
    outcomes: readonly string[];
    gallery: readonly {
      src: string;
      alt: string;
      width: number;
      height: number;
    }[];
  };
};

export const projects: readonly Project[] = [
  {
    slug: "aynoria-presenca-digital",
    title: "Aynoria — presença digital",
    summary:
      "Estrutura editorial, direção visual e engenharia para apresentar um estúdio de produtos digitais com clareza, identidade e espaço para evoluir.",
    year: 2026,
    category: "Estratégia, UX/UI e desenvolvimento web",
    cover: {
      src: "/images/aynoria-presenca-digital-cover.svg",
      alt: "Composição editorial da presença digital da Aynoria, com tipografia em preto e detalhes dourados sobre fundo claro.",
      width: 1600,
      height: 1000,
    },
    technologies: ["Next.js", "TypeScript", "CSS", "SEO técnico"],
    role: "Estratégia, direção visual, UX/UI e engenharia",
    featured: true,
    status: "published",
    caseStudy: {
      context:
        "A Aynoria precisava apresentar uma atuação ampla — sites, sistemas e produtos digitais — sem assumir a linguagem de uma software house genérica ou de uma agência orientada apenas à estética.",
      challenge:
        "Transformar cuidado, pensamento de produto e capacidade técnica em uma experiência clara. A estrutura precisava explicar o que o estúdio faz, criar confiança sem provas inventadas e permanecer rápida, acessível e preparada para receber novos estudos de caso.",
      approach: [
        {
          title: "Posicionamento antes da interface",
          description:
            "A arquitetura de conteúdo parte do problema que a Aynoria resolve e organiza serviços como capacidades, evitando uma grade comercial de soluções desconectadas.",
        },
        {
          title: "Tipografia como direção visual",
          description:
            "Escala, contraste e espaço negativo constroem presença sem depender de efeitos decorativos. As quebras são controladas e recalibradas em cada faixa de viewport.",
        },
        {
          title: "Movimento progressivo",
          description:
            "Parallax e revelações entram como profundidade narrativa. O conteúdo permanece no HTML e a experiência continua íntegra com movimento reduzido ou JavaScript indisponível.",
        },
      ],
      technical:
        "A implementação usa Next.js com App Router, TypeScript e CSS orientado por tokens. Metadata, canonical, sitemap, robots e dados estruturados fazem parte da arquitetura; imagens têm dimensões conhecidas e o motion prioriza transform, opacity e cleanup explícito.",
      outcomes: [
        "Uma base editorial que deixa serviços, processo e posicionamento compreensíveis desde a primeira visita.",
        "Rotas indexáveis e metadata específica, preparadas para crescer com conteúdo real.",
        "Sistema visual responsivo e reutilizável, sem dependências de animação adicionadas ao bundle.",
      ],
      gallery: [
        {
          src: "/images/aynoria-arquitetura-conteudo.svg",
          alt: "Diagrama da arquitetura de conteúdo da Aynoria, conectando posicionamento, serviços, projetos e contato.",
          width: 1600,
          height: 1000,
        },
        {
          src: "/images/aynoria-sistema-responsivo.svg",
          alt: "Composição mostrando a adaptação da identidade da Aynoria entre telas desktop, tablet e mobile.",
          width: 1600,
          height: 1000,
        },
      ],
    },
  },
  {
    slug: "proximo-estudo",
    title: "Próximo estudo em preparação",
    summary:
      "Novos projetos entram nesta seleção somente quando houver contexto real, decisões relevantes e uma história que valha ser compartilhada.",
    year: 2026,
    category: "Em preparação",
    cover: {
      src: "/images/aynoria-proximo-estudo-cover.svg",
      alt: "",
      width: 1600,
      height: 1000,
    },
    technologies: [],
    role: "",
    featured: false,
    status: "preparing",
  },
] as const;

export const featuredProjects = projects.filter((project) => project.featured || project.status === "preparing");

export const publishedProjects = projects.filter(
  (project): project is Project & { caseStudy: NonNullable<Project["caseStudy"]> } =>
    project.status === "published" && Boolean(project.caseStudy),
);

export function getPublishedProject(slug: string) {
  return publishedProjects.find((project) => project.slug === slug);
}
