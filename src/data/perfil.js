// Dados pessoais e profissionais usados no currículo, nos serviços e no SEO.
// Fonte: currículo (ago/2026) e Currículo Lattes.

export const PERFIL = {
  nome: "João Vitor Salazar Vieira",
  nomeCurto: "João Vitor",
  cargo: "Desenvolvedor Full Stack",
  foco: "Back-end, sistemas web e automações",
  local: "Codó, MA · remoto",
  email: "jv.dev2074@gmail.com",
  site: "https://jvdev-portfolio.vercel.app",
  links: {
    github: "https://github.com/joaovitor2074",
    linkedin: "https://www.linkedin.com/in/joao-vitor-salazar-vieira-9387aa344",
    lattes: "http://lattes.cnpq.br/2952305431264785",
  },
  disponibilidade: ["Vagas de estágio e júnior", "Projetos freelance", "Remoto ou Codó-MA"],
  resumo: [
    "Desenvolvedor com experiência em JavaScript, TypeScript, Node.js, Express, APIs REST e bancos de dados relacionais, além de React no front-end e desenvolvimento mobile com Flutter.",
    "Desenvolvo sistemas web e desktop para clientes reais: PDV integrado a balança e impressora, gestão de clínica odontológica, SaaS para assistências técnicas e plataformas para grupos de pesquisa do IFMA. Cuido do projeto de ponta a ponta, do banco de dados à publicação.",
    "Tenho foco em soluções organizadas, seguras e fáceis de manter, com Git, boas práticas de versionamento e deploy em Vercel, Railway e Docker.",
  ],
};

export const EXPERIENCIAS = [
  {
    cargo: "Desenvolvedor de Software",
    empresa: "Freelancer",
    periodo: "2023 – atual",
    local: "Remoto",
    itens: [
      "Sistemas sob medida para clientes: PDV e gestão para mercearia (Império Mercado) e gestão odontológica (REALIZE).",
      "Sites, landing pages, cardápios digitais e sistemas administrativos com JavaScript, TypeScript, React, Node.js e bancos SQL/NoSQL.",
      "Aplicações mobile com Flutter para Android e iOS, com APIs, autenticação e operações CRUD.",
      "Publicação e manutenção com Git, GitHub, Vercel, Railway e Docker, do início do projeto até a entrega e o suporte.",
    ],
  },
  {
    cargo: "Bolsista de Iniciação Científica Júnior",
    empresa: "CNPq · IFMA Campus Codó",
    periodo: "",
    local: "Codó, MA",
    itens: [
      "Desenvolvimento da plataforma do grupo de pesquisa AQARH (antigo GIEPI), com coleta de dados da Plataforma Lattes, área administrativa e publicação controlada.",
      "Integração de dados acadêmicos com web scraping, APIs REST e atualização em tempo real com Server-Sent Events.",
    ],
  },
  {
    cargo: "Atendente",
    empresa: "CPC Informática",
    periodo: "2022 – 2023",
    local: "Codó, MA",
    itens: [
      "Atendimento direto ao cliente, identificando necessidades e apoiando serviços de informática.",
      "Organização de ordens de serviço e acompanhamento dos atendimentos.",
      "Comunicação, resolução de problemas e suporte técnico no contato com clientes.",
    ],
  },
];

export const FORMACAO = [
  {
    curso: "Ensino Médio Integrado ao Técnico em Informática",
    instituicao: "IFMA – Campus Codó",
    situacao: "Cursando · conclusão prevista em 2027",
  },
  { curso: "Redes de Computadores", instituicao: "IFMA – Campus Codó", situacao: "Concluído" },
  { curso: "Informática Básica ao Avançado", instituicao: "IEMA Codó", situacao: "Concluído" },
  { curso: "Curso de Inglês", instituicao: "Manhattan English School", situacao: "1 ano" },
];

export const IDIOMAS = [
  { idioma: "Português", nivel: "Nativo" },
  { idioma: "Inglês", nivel: "Intermediário" },
];

export const COMPETENCIAS = [
  { area: "Back-end", itens: ["Node.js", "Express", "NestJS", "Python", "APIs REST", "JWT e autenticação", "Server-Sent Events"] },
  { area: "Bancos de dados", itens: ["PostgreSQL", "MySQL", "MongoDB", "Prisma", "Drizzle ORM", "SQL"] },
  { area: "Front-end", itens: ["React", "TypeScript", "JavaScript", "Next.js", "Tailwind CSS", "Framer Motion", "GSAP", "Three.js"] },
  { area: "Mobile e desktop", itens: ["Flutter", "Dart", "Firebase", "Electron"] },
  { area: "IoT", itens: ["Arduino", "ESP32", "Leitor RFID"] },
  { area: "Ferramentas", itens: ["Git e GitHub", "Docker", "Linux", "Vite", "Vercel", "Railway", "WordPress", "Web scraping"] },
];
