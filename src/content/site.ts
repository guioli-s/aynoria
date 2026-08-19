export const site = {
  name: "Aynoria",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  navigation: [
    { label: "Início", href: "/" },
    { label: "Projetos", href: "/projetos" },
    { label: "Serviços", href: "/servicos" },
    { label: "Sobre", href: "/sobre" },
    { label: "Contato", href: "/contato" },
  ],
  hero: {
    title: "Ideias ganham forma quando tecnologia encontra direção.",
    description:
      "Criamos sites, sistemas e produtos digitais sob medida, unindo estratégia, UX/UI e engenharia para transformar necessidades reais em experiências que funcionam.",
  },
  manifesto: {
    title: "Tecnologia deve resolver, não impressionar.",
    body:
      "Antes de escrever código, entendemos o problema. Antes de desenhar telas, pensamos em quem vai utilizá-las. A partir daí, estruturamos caminhos claros, interfaces cuidadosas e bases técnicas preparadas para evoluir.",
  },
  capabilities: [
    {
      title: "Produtos digitais",
      description:
        "Da ideia ao lançamento, estruturamos plataformas digitais, MVPs e produtos SaaS capazes de validar, operar e crescer.",
    },
    {
      title: "Sistemas sob medida",
      description:
        "Transformamos processos específicos em sistemas web, ferramentas internas e fluxos operacionais claros.",
    },
    {
      title: "Experiências web",
      description:
        "Criamos sites profissionais, landing pages e interfaces que comunicam identidade, autoridade e valor.",
    },
    {
      title: "Integrações e automações",
      description:
        "Conectamos APIs, dados e operações para reduzir trabalho manual, ruído e ferramentas desconectadas.",
    },
  ],
  process: [
    {
      title: "Descoberta",
      description: "Contexto, objetivos, restrições e riscos antes de definir escopo.",
    },
    {
      title: "Definição",
      description: "Prioridades, arquitetura, critérios de sucesso e caminho de entrega.",
    },
    {
      title: "Construção",
      description: "Design, desenvolvimento, integrações e validação em ciclos curtos.",
    },
    {
      title: "Evolução",
      description: "Acompanhamento, melhoria contínua e novas oportunidades a partir do uso real.",
    },
  ],
  about:
    "Aynoria combina proximidade, critério técnico e pensamento de produto para transformar ideias e operações em experiências digitais sólidas, elegantes e funcionais.",
  principles: [
    {
      title: "Clareza antes da complexidade",
      description:
        "Decisões de produto e tecnologia precisam ser compreensíveis. O trabalho começa organizando o problema, as prioridades e os critérios de sucesso.",
    },
    {
      title: "Design como parte da engenharia",
      description:
        "Interface, acessibilidade e arquitetura são discutidas juntas porque a qualidade percebida depende de como o produto funciona e de como ele é utilizado.",
    },
    {
      title: "Base preparada para evoluir",
      description:
        "Cada escolha considera manutenção, contexto e próximos passos, sem adicionar complexidade antes que ela seja necessária.",
    },
  ],
  contact: {
    message:
      "Se existe uma ideia, processo ou produto que precisa ganhar forma, o primeiro passo é uma conversa clara sobre contexto, objetivos e possibilidades.",
    email: "contato@aynoria.com",
    availability:
      "A disponibilidade e o formato de trabalho são confirmados depois de entender escopo, momento e prioridades do projeto.",
  },
  social: [
    {
      label: "GitHub",
      href: "https://github.com/guioli-s",
    },
  ],
} as const;
