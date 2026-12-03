// Imagens antigas (cards já existentes)
import imgAlessandra from "../components/projects/img/alessandra-optimized.jpg";
import jvMovies from "../components/projects/img/jvmovies-optimized.jpg";
import quiz from "../components/projects/img/quiz-optimized.jpg";
import delta from "../components/projects/img/deltasolucao-optimized.jpg";
import churrascariaNacional from "../components/projects/img/churrascaria-nacional-optimized.jpg";
import pizzariaChilena from "../components/projects/img/pizzaria-chilena-optimized.jpg";
import primaveraSabor from "../components/projects/img/primavera-sabor-optimized.jpg";
import alphaDelta from "../components/projects/img/alphadelta-optimized.jpg";

import codigoTccHome from "../assets/images/projetos/codigo-tcc7.jpeg";
import codigoTccChat from "../assets/images/projetos/codigo-tcc.jpeg";
import codigoTccContexto from "../assets/images/projetos/codigo-tcc1.jpeg";
import codigoTccPlano from "../assets/images/projetos/codigo-tcc2.jpeg";
import codigoTccHistorico from "../assets/images/projetos/codigo-tcc4.jpeg";
import codigoTccPerfil from "../assets/images/projetos/codigo-tcc5.jpeg";
import codigoTccResultado from "../assets/images/projetos/codigo-tcc6.jpeg";

import aqarhAdminDashboard from "../assets/images/projetos/painel-administrativo.png";
import aqarhAdminProjetos from "../assets/images/projetos/painel-administrativo-projetos.png";
import aqarhAdminEmail from "../assets/images/projetos/painel-administrativo-email.png";
import aqarhAdminConfig from "../assets/images/projetos/painel-administrativo-conf.png";

// Prints novos (dezembro/2026)
import imperioPdv from "../assets/images/projetos/imperio-pdv.jpg";
import imperioPainel from "../assets/images/projetos/imperio-painel.jpg";
import imperioRelatorios from "../assets/images/projetos/imperio-relatorios.jpg";
import imperioPrecos from "../assets/images/projetos/imperio-precos.jpg";
import imperioPagamento from "../assets/images/projetos/imperio-pagamento.jpg";

import realizeDashboard from "../assets/images/projetos/realize-dashboard.jpg";
import realizeOdontograma from "../assets/images/projetos/realize-odontograma-3d.jpg";
import realizeAgenda from "../assets/images/projetos/realize-agenda.jpg";
import realizePaciente from "../assets/images/projetos/realize-paciente.jpg";
import realizeOrcamentos from "../assets/images/projetos/realize-orcamentos.jpg";
import realizeRelatorios from "../assets/images/projetos/realize-relatorios.jpg";
import realizeSite from "../assets/images/projetos/realize-site.jpg";

import servixHome from "../assets/images/projetos/servix-home.jpg";
import servixDemo from "../assets/images/projetos/servix-demo.jpg";
import servixRecursos from "../assets/images/projetos/servix-recursos.jpg";

import acessoIfma from "../assets/images/projetos/acesso-ifma-dashboard.jpg";

import aqarhHome from "../assets/images/projetos/aqarh-home.jpg";
import aqarhAtuacao from "../assets/images/projetos/aqarh-atuacao.jpg";

import liderHero from "../assets/images/projetos/lider-hero.jpg";
import liderSobre from "../assets/images/projetos/lider-sobre.jpg";
import liderServicos from "../assets/images/projetos/lider-servicos.jpg";

import labeaHero from "../assets/images/projetos/labea-hero.jpg";
import labeaLinhas from "../assets/images/projetos/labea-linhas.jpg";
import labeaNumeros from "../assets/images/projetos/labea-numeros.jpg";

import hotelSanPedro from "../assets/images/projetos/hotel-san-pedro.jpg";
import hotelAlecrim from "../assets/images/projetos/hotel-alecrim.jpg";
import hotelPeritoro from "../assets/images/projetos/hotel-peritoro.jpg";
import hotelDville from "../assets/images/projetos/hotel-dville.jpg";
import hotelIndex from "../assets/images/projetos/hotel-index.jpg";

import adrianoHero from "../assets/images/projetos/adriano-hero.jpg";
import adrianoSobre from "../assets/images/projetos/adriano-sobre.jpg";
import micheleHero from "../assets/images/projetos/michele-hero.jpg";
import micheleMetodo from "../assets/images/projetos/michele-metodo.jpg";
import geofreyHero from "../assets/images/projetos/geofrey-hero.jpg";
import geofreyTratamentos from "../assets/images/projetos/geofrey-tratamentos.jpg";
import dbsmartHero from "../assets/images/projetos/dbsmart-hero.jpg";
import dbsmartServicos from "../assets/images/projetos/dbsmart-servicos.jpg";
import totacellHero from "../assets/images/projetos/totacell-hero.jpg";
import totacellProdutos from "../assets/images/projetos/totacell-produtos.jpg";

import alphaDeltaSolucoes from "../assets/images/projetos/alphadelta-solucoes.jpg";
import securityDashboard from "../assets/images/projetos/security-dashboard.jpg";

/**
 * tipo: filtro da página de projetos (ver TIPOS_PROJETO)
 * status: selo curto exibido no card
 * destaques: lista exibida nos detalhes do projeto
 * links: demonstrações extras além de `link`
 * destaque: aparece na home
 */
export const TIPOS_PROJETO = [
  { id: "todos", label: "Todos" },
  { id: "sistema", label: "Sistemas e SaaS" },
  { id: "site", label: "Sites e landing pages" },
  { id: "cardapio", label: "Cardápios digitais" },
  { id: "estudo", label: "Estudos" },
];

export const projetos = [
  {
    id: "imperio-mercado",
    titulo: "Império Mercado - PDV e Gestão para Mercearia",
    categoria: "PDV, estoque e desktop",
    tipo: "sistema",
    status: "Cliente real",
    descricao:
      "Sistema de frente de caixa e gestão para frutaria, mercearia e açougue: vendas no PDV com atalhos de teclado, balança e impressora de cupom, além de estoque, preços, compras, fiado, entregas e relatórios. Roda no navegador e como app desktop para Windows.",
    destaques: [
      "PDV operado pelo teclado (F1 a F10): venda em espera, desconto com PIN, pagamento dividido, devolução e troca",
      "Integração com balança pela porta serial e cupom em impressora térmica de 58 ou 80 mm",
      "Estoque com validade, perdas e contagem; compras, contas a pagar e fluxo de caixa",
      "Clientes e fiado, entregas de pedidos do WhatsApp e divulgação da tabela de preços",
      "Perfis de dono, caixa e recepcionista com permissões e PIN de autorização",
      "App desktop em Electron que se atualiza sozinho quando o caixa está parado",
    ],
    caso: {
      desafio: "Uma frutaria, mercearia e açougue precisava sair do caixa manual: vender rápido no balcão com produtos pesados na balança, imprimir cupom, controlar estoque e validade, vender fiado e organizar as entregas que chegam pelo WhatsApp.",
      solucao: "Um sistema web com API própria e um app desktop para Windows. O PDV é operado só pelo teclado, lê o peso direto da balança pela porta serial e imprime o cupom em impressora térmica. A gestão cobre produtos, preços, estoque, compras, contas a pagar, fluxo de caixa e relatórios, com perfis de acesso e PIN do dono para descontos e cancelamentos.",
      papel: "Desenvolvimento de ponta a ponta: levantamento de requisitos com o cliente, modelagem do banco, API, telas, app desktop, publicação e atualizações.",
      tecnico: [
        "API em Node.js + Express com Drizzle ORM e PostgreSQL; telas em React + Vite + Tailwind",
        "App desktop em Electron que abre o sistema do servidor e se atualiza sozinho quando o caixa está parado",
        "Testes de API por fase, cada um rodando em um banco de teste recriado do zero",
        "Cupom ajustado para papel de 58 e 80 mm e leitura da balança pela porta serial",
      ],
    },
    techs: ["ts", "react", "vite", "tailwind", "node", "express", "drizzle", "postgres", "electron", "docker"],
    link: "",
    repo: "",
    image: imperioPdv,
    gallery: [imperioPainel, imperioRelatorios, imperioPrecos, imperioPagamento],
    destaque: true,
  },
  {
    id: "realize-odonto",
    titulo: "REALIZE - Sistema de Gestão Odontológica",
    categoria: "Saúde e gestão clínica",
    tipo: "sistema",
    status: "Cliente real",
    descricao:
      "Plataforma de gestão para clínica odontológica com agenda, pacientes, prontuário, odontograma 2D e 3D, planos de tratamento, orçamentos, financeiro, estoque, documentos em PDF, portal do paciente e site institucional integrado.",
    destaques: [
      "Odontograma interativo em 2D e 3D (React Three Fiber) e periodontograma",
      "Agenda por profissional, prontuário, anamnese, exames e planos de tratamento",
      "Orçamentos, caixa, contas a receber e a pagar, comissões e metas",
      "PDFs de orçamento, receituário, atestado e recibo com a assinatura da clínica ou do dentista",
      "Portal do paciente, notificações e comunicação por WhatsApp",
      "Perfis e permissões, bloqueio por tentativas de login e trilha de auditoria",
    ],
    caso: {
      desafio: "Uma clínica odontológica precisava reunir agenda, prontuário, tratamentos, orçamentos e financeiro em um só sistema, com acesso controlado por perfil e documentos prontos para imprimir.",
      solucao: "Uma plataforma completa com agenda por profissional, prontuário e anamnese, odontograma 2D e 3D, planos de tratamento, orçamentos, caixa, contas a receber e a pagar, estoque, documentos em PDF, portal do paciente e auditoria, com identidade visual White & Gold.",
      papel: "Desenvolvimento de ponta a ponta do MVP: modelagem, API, interface, documentos em PDF e preparação para produção.",
      tecnico: [
        "Front-end em React + TypeScript com TanStack Query, React Router e Recharts",
        "Odontograma 3D com Three.js (React Three Fiber)",
        "API em Express + TypeScript com validação Zod, JWT + bcrypt, Helmet e rate limit",
        "PostgreSQL com Drizzle ORM e migrations versionadas; Drizzle foi escolhido no lugar do Prisma por não depender de binários e permitir testar a API ponta a ponta",
        "PDFs de orçamento, plano, recibo, prontuário, receituário e atestado com PDFKit",
      ],
    },
    techs: ["ts", "react", "vite", "tailwind", "three", "node", "express", "drizzle", "postgres", "docker"],
    link: "",
    repo: "",
    image: realizeDashboard,
    gallery: [realizeOdontograma, realizeAgenda, realizePaciente, realizeOrcamentos, realizeRelatorios, realizeSite],
    destaque: true,
  },
  {
    id: "servix",
    titulo: "Servix - Plataforma para Assistências e Serviços",
    categoria: "SaaS operacional",
    tipo: "sistema",
    status: "Online",
    descricao:
      "SaaS full stack multiempresa para gestão de clientes, orçamentos, ordens de serviço, estoque, garantias, financeiro e comunicação por WhatsApp, com API própria e ambiente de demonstração navegável.",
    destaques: [
      "Clientes, orçamentos, ordens de serviço, garantias e estoque em um só lugar",
      "Kanban de serviços, pagamentos e visão do cliente",
      "Comunicação por WhatsApp e módulo de prospecção",
      "Demonstração guiada do produto direto no site",
      "Também é a vitrine do serviço de criação de sites para negócios locais",
    ],
    caso: {
      desafio: "Assistências técnicas e prestadores de serviço costumam controlar clientes, orçamentos e ordens de serviço em papel ou planilhas soltas, sem saber o status de cada atendimento nem o que falta receber.",
      solucao: "Um SaaS multiempresa que organiza a rotina do atendimento ao pagamento: clientes, orçamentos, ordens de serviço, estoque, garantias, financeiro e comunicação por WhatsApp, com uma demonstração navegável no próprio site.",
      papel: "Produto próprio: idealização, desenvolvimento full stack, publicação e divulgação.",
      tecnico: [
        "React + TypeScript no front-end e Node.js + Express na API",
        "PostgreSQL com Prisma; autenticação com JWT e controle de permissões",
        "Arquitetura preparada para várias empresas na mesma instalação",
        "Deploy do front-end na Vercel e da API no Railway",
      ],
    },
    techs: ["ts", "react", "vite", "node", "express", "postgres", "prisma", "github", "vercel", "railway"],
    link: "https://servix-beta.vercel.app",
    repo: "https://github.com/joaovitor2074/servix",
    image: servixHome,
    gallery: [servixDemo, servixRecursos],
    destaque: true,
  },
  {
    id: "acesso-ifma",
    titulo: "IFMA Acesso - Controle de Acesso ao Refeitório",
    categoria: "IoT e sistema institucional",
    tipo: "sistema",
    status: "Online",
    descricao:
      "Sistema de controle de acesso ao refeitório do IFMA Campus Codó com leitura de cartões RFID. O painel acompanha em tempo real o backend, o banco e os dispositivos (ESP32, Arduino Mega e leitor RFID) e gerencia alunos, turmas, horários e relatórios.",
    destaques: [
      "Leitura de cartões RFID com ESP32 e Arduino Mega",
      "Painel com status ao vivo de backend, banco de dados e dispositivos",
      "Cadastro de alunos, turmas, servidores, horários e períodos letivos",
      "Relatórios de acessos e configuração dos dispositivos",
      "API em NestJS com PostgreSQL",
    ],
    caso: {
      desafio: "O refeitório do IFMA Campus Codó precisava controlar quem entra a cada refeição, considerando turmas, horários e períodos letivos.",
      solucao: "Leitores RFID ligados a ESP32 e Arduino Mega registram cada acesso e conversam com uma API. Um painel web acompanha em tempo real o estado do backend, do banco e dos dispositivos, e gerencia alunos, turmas, servidores e relatórios.",
      papel: "Desenvolvimento da API, do painel web e da integração com o hardware.",
      tecnico: [
        "API em NestJS com módulos de alunos, turmas, horários, períodos letivos, dispositivos e acessos",
        "PostgreSQL e Docker Compose no ambiente da API",
        "Painel em React + Vite publicado na Vercel",
      ],
    },
    techs: ["react", "vite", "js", "ts", "nest", "postgres", "docker", "arduino", "esp32", "vercel"],
    link: "https://acess-ifma-codo.vercel.app",
    repo: "",
    image: acessoIfma,
    destaque: true,
  },
  {
    id: "aqarh",
    titulo: "AQARH - Plataforma de Divulgação Científica",
    categoria: "Pesquisa e dados",
    tipo: "sistema",
    status: "Online",
    descricao:
      "Sistema web do grupo de pesquisa AQARH (IFMA Campus Codó, antigo GIEPI) que coleta dados da Plataforma Lattes por scraping, organiza a produção científica em banco próprio e publica só o que foi validado por um administrador.",
    destaques: [
      "Coleta automatizada de dados acadêmicos da Plataforma Lattes",
      "Publicação controlada: só aparece o que o administrador aprova",
      "Linhas de pesquisa, projetos, publicações e equipe em um site institucional",
      "Painel administrativo com comunicados, e-mails e configurações",
    ],
    caso: {
      desafio: "As produções e linhas de pesquisa do grupo só apareciam nos currículos Lattes de cada pesquisador, sem um canal institucional público e sem padrão de atualização.",
      solucao: "Uma plataforma que coleta automaticamente os dados acadêmicos do grupo na Plataforma Lattes, organiza tudo em banco próprio e publica apenas o que um administrador validou, com site institucional e painel administrativo.",
      papel: "Desenvolvimento full stack como bolsista de Iniciação Científica Júnior do CNPq.",
      tecnico: [
        "Web scraping da Plataforma Lattes com Puppeteer e Playwright",
        "Atualização em tempo real com Server-Sent Events (SSE)",
        "API REST em Node.js + Express com MySQL",
        "Front-end em React + Tailwind na Vercel e API no Railway",
      ],
    },
    techs: ["js", "react", "tailwind", "node", "express", "mysql", "github", "vercel", "railway"],
    link: "https://aqarh.vercel.app",
    repo: "https://github.com/joaovitor2074/aqarh",
    image: aqarhHome,
    gallery: [aqarhAtuacao],
    destaque: true,
  },
  {
    id: "aqarh-admin",
    titulo: "AQARH - Painel Administrativo",
    categoria: "Gestão institucional",
    tipo: "sistema",
    status: "Online",
    descricao:
      "Painel interno do AQARH com indicadores de membros, linhas de pesquisa, comunicados, operação de dados e rotinas de atualização por scraping.",
    destaques: [
      "Indicadores de membros, projetos e publicações",
      "Disparo de comunicados por e-mail",
      "Rotinas de atualização dos dados do Lattes",
    ],
    techs: ["js", "react", "tailwind", "node", "express", "mysql", "git", "github", "vercel"],
    link: "https://aqarh.vercel.app/admin/dashboard",
    repo: "https://github.com/joaovitor2074/aqarh",
    image: aqarhAdminDashboard,
    gallery: [aqarhAdminProjetos, aqarhAdminEmail, aqarhAdminConfig],
  },
  {
    id: "codigo-tcc",
    titulo: "Código TCC - App para Trabalhos Acadêmicos",
    categoria: "App mobile",
    tipo: "sistema",
    status: "Em desenvolvimento",
    descricao:
      "Aplicativo mobile para ajudar estudantes a organizar e desenvolver trabalhos acadêmicos, com autenticação, gerenciamento de projetos, chat de orientação, perfil e sistema de planos com limites de uso.",
    destaques: [
      "Login com Firebase Authentication e dados no Firestore",
      "Gerenciamento de projetos e chat guiado por tema, curso, prazo e etapa do trabalho",
      "Plano de trabalho e histórico de orientações",
      "Perfil do estudante e sistema de planos com limites de utilização",
      "API REST em Node.js integrada ao app",
    ],
    caso: {
      desafio: "Estudantes chegam ao TCC sem saber por onde começar: escolher o tema, organizar as etapas e manter o ritmo até a entrega.",
      solucao: "Um app mobile que acompanha o estudante com projetos, um chat guiado pelo contexto do trabalho (tema, curso, prazo e etapa), plano de trabalho e histórico de orientações.",
      papel: "Desenvolvimento do app em Flutter e da integração com Firebase e com a API.",
      tecnico: [
        "Flutter + Dart para Android e iOS",
        "Firebase Authentication e Cloud Firestore",
        "API REST em Node.js",
        "Sistema de planos com limites de utilização",
      ],
    },
    techs: ["flutter", "dart", "firebase", "node", "git", "github"],
    link: "",
    repo: "",
    image: codigoTccHome,
    gallery: [
      codigoTccChat,
      codigoTccContexto,
      codigoTccPlano,
      codigoTccHistorico,
      codigoTccPerfil,
      codigoTccResultado,
    ],
  },
  {
    id: "delta-solucao",
    titulo: "DeltaSolução - Sistema de Gestão para Pequenas Empresas",
    categoria: "Sistema empresarial",
    tipo: "sistema",
    status: "Online",
    descricao:
      "Sistema de gestão empresarial para pequenas empresas, com foco em presença digital, controle administrativo, gerenciamento de clientes e automações de processos internos.",
    techs: ["react", "node", "express", "mysql", "git", "github", "vercel"],
    link: "https://deltasolucao.com.br/",
    repo: "",
    image: delta,
  },
  {
    id: "lider-contabilidade",
    titulo: "Líder Contabilidade - Site Institucional",
    categoria: "Site com animações",
    tipo: "site",
    status: "Online",
    descricao:
      "Site one page em branco e dourado para escritório de contabilidade, com intro animada, rolagem horizontal, parallax e textos que acendem com a rolagem. O contato abre o WhatsApp com mensagem pronta.",
    destaques: [
      "Animações com GSAP e ScrollTrigger e rolagem suave com Lenis",
      "Seções de serviços, diferenciais, como funciona e dúvidas",
      "Botões de contato com mensagem pronta para WhatsApp ou Instagram",
      "HTML, CSS e JavaScript puros, sem etapa de build",
    ],
    caso: {
      desafio: "Um escritório de contabilidade queria um site que transmitisse confiança e se destacasse da concorrência, com contato fácil pelo WhatsApp.",
      solucao: "Um site one page em branco e dourado, com intro animada, rolagem horizontal, parallax e textos que acendem com a rolagem, todos os botões de contato levando ao WhatsApp com mensagem pronta.",
      papel: "Design e desenvolvimento do site e publicação na Vercel.",
      tecnico: [
        "GSAP + ScrollTrigger para as animações e Lenis para a rolagem suave",
        "HTML, CSS e JavaScript puros, sem etapa de build",
        "Configuração de contato em um só lugar, com fallback para o Instagram",
      ],
    },
    techs: ["html", "css", "js", "gsap", "vercel", "github"],
    link: "https://lider-contabilidade.vercel.app",
    repo: "https://github.com/joaovitor2074/lider-contabilidade",
    image: liderHero,
    gallery: [liderSobre, liderServicos],
    destaque: true,
  },
  {
    id: "labea",
    titulo: "LABEA - Grupo de Pesquisa em Meio Ambiente do IFMA",
    categoria: "Site institucional",
    tipo: "site",
    status: "Demonstração",
    descricao:
      "Landing page para dar visibilidade a um grupo de pesquisa ambiental: linhas de pesquisa, projetos no mapa do Maranhão, viagens técnicas, produção científica, dados abertos, equipe e agenda.",
    destaques: [
      "Mapa do Maranhão com projetos e viagens (malha do IBGE)",
      "Filtros, busca e modal por projeto com link próprio para compartilhar",
      "Gráfico de produção científica e catálogo de dados abertos",
      "SEO com Open Graph e JSON-LD; todo o conteúdo editável em um arquivo",
    ],
    caso: {
      desafio: "Um grupo de pesquisa ambiental precisava mostrar linhas de pesquisa, projetos de campo e produção científica de forma acessível ao público.",
      solucao: "Uma landing page com mapa do Maranhão mostrando projetos e viagens técnicas, filtros, busca, modal por projeto com link próprio, gráfico de produção científica e dados abertos.",
      papel: "Design e desenvolvimento da página demonstrativa.",
      tecnico: [
        "Contorno do Maranhão a partir da malha estadual do IBGE",
        "Todo o conteúdo em um único arquivo de dados, fácil de atualizar",
        "SEO com Open Graph e JSON-LD; cabeçalhos de segurança e cache na Vercel",
      ],
    },
    techs: ["html", "css", "js", "vercel"],
    link: "https://labea-nine.vercel.app",
    repo: "",
    image: labeaHero,
    gallery: [labeaLinhas, labeaNumeros],
  },
  {
    id: "hotel-demos",
    titulo: "Hotel Demos - Sites para Hotéis do Maranhão",
    categoria: "Hotelaria",
    tipo: "site",
    status: "Demonstração",
    descricao:
      "Quatro demonstrações de sites para hotéis, cada uma com identidade visual própria (moderna, clássica, urbana e tradicional), galeria de ambientes, acomodações e chamada para reserva.",
    destaques: [
      "Hotel Alecrim, Hotel San Pedro, Hotel Peritoró e Hotel D'Ville",
      "Rotas por demonstração em uma única aplicação",
      "Galerias de ambientes e acomodações e chamada para reserva",
    ],
    techs: ["ts", "react", "vite", "tailwind", "vercel"],
    link: "https://hotel-demos-eosin.vercel.app",
    links: [
      { label: "Hotel Alecrim", url: "https://hotel-demos-eosin.vercel.app/demonstracao/hotel-alecrim" },
      { label: "Hotel San Pedro", url: "https://hotel-demos-eosin.vercel.app/demonstracao/hotel-san-pedro" },
      { label: "Hotel Peritoró", url: "https://hotel-demos-eosin.vercel.app/demonstracao/hotel-peritoro" },
      { label: "Hotel D'Ville", url: "https://hotel-demos-eosin.vercel.app/demonstracao/hotel-dville" },
    ],
    repo: "",
    image: hotelSanPedro,
    gallery: [hotelAlecrim, hotelPeritoro, hotelDville, hotelIndex],
  },
  {
    id: "adriano-fotografia",
    titulo: "Adriano Faria - Fotografia de Corrida",
    categoria: "Portfólio de fotógrafo",
    tipo: "site",
    status: "Online",
    descricao:
      "Site editorial para fotógrafo esportivo de João Pessoa, com portfólio de corridas, apresentação, serviços e contato direto.",
    techs: ["ts", "next", "react", "tailwind", "vercel"],
    link: "https://adriano-fotografia.vercel.app",
    repo: "",
    image: adrianoHero,
    gallery: [adrianoSobre],
  },
  {
    id: "michele-nutri",
    titulo: "Michele Miranda - Nutricionista",
    categoria: "Saúde",
    tipo: "site",
    status: "Prévia para cliente",
    descricao:
      "Prévia de site para nutricionista, com visual editorial, apresentação do método, objetivos atendidos, conteúdos e agendamento de conversa.",
    techs: ["ts", "next", "react", "tailwind", "vercel"],
    link: "https://michele-miranda-nutri-preview.vercel.app",
    repo: "",
    image: micheleHero,
    gallery: [micheleMetodo],
  },
  {
    id: "geofrey-fisio",
    titulo: "Géofrey Galvão - Fisioterapeuta",
    categoria: "Saúde",
    tipo: "site",
    status: "Prévia para cliente",
    descricao:
      "Prévia de site para fisioterapeuta em Codó-MA, com tratamentos, apresentação profissional e agendamento de avaliação pelo WhatsApp.",
    techs: ["ts", "next", "react", "tailwind", "vercel"],
    link: "https://geofrey-fisio-preview.vercel.app",
    repo: "",
    image: geofreyHero,
    gallery: [geofreyTratamentos],
  },
  {
    id: "dbsmart",
    titulo: "DB Smart - Assistência e Celulares",
    categoria: "Comércio local",
    tipo: "site",
    status: "Prévia para cliente",
    descricao:
      "Prévia de site para loja de celulares e assistência técnica em Joinville, com serviços, aparelhos, dúvidas frequentes, localização e atendimento pelo WhatsApp.",
    techs: ["ts", "next", "react", "tailwind", "vercel"],
    link: "https://dbsmartcell-preview.vercel.app",
    repo: "",
    image: dbsmartHero,
    gallery: [dbsmartServicos],
  },
  {
    id: "totacell",
    titulo: "Tota Cell - Peças e Equipamentos para Celular",
    categoria: "Atacado",
    tipo: "site",
    status: "Prévia para cliente",
    descricao:
      "Prévia conceitual de site para distribuidora de peças e equipamentos para técnicos e lojistas em João Pessoa, com catálogo por categoria e consulta de estoque.",
    techs: ["ts", "next", "react", "tailwind", "vercel"],
    link: "https://totacell-joao-pessoa-preview.vercel.app",
    repo: "",
    image: totacellHero,
    gallery: [totacellProdutos],
  },
  {
    id: "alpha-delta",
    titulo: "AlphaDelta - Site Institucional",
    categoria: "Site profissional",
    tipo: "site",
    status: "Online",
    descricao:
      "Site institucional de empresa de sistemas e integração com IA, com identidade visual própria, apresentação de soluções e pedido de orçamento.",
    techs: ["php", "html", "css", "git", "github", "vercel"],
    link: "https://alphadelta.vercel.app",
    repo: "https://github.com/joaovitor2074/alphadelta",
    image: alphaDelta,
    gallery: [alphaDeltaSolucoes],
  },
  {
    id: "alessandra-psicologia",
    titulo: "Site Institucional - Psicóloga Alessandra",
    categoria: "Site profissional",
    tipo: "site",
    status: "Online",
    descricao:
      "Site institucional para divulgação profissional, com foco em performance, SEO, identidade visual e contato direto para agendamentos.",
    techs: ["wordpress", "html", "css"],
    link: "https://alessandramacedo.com",
    repo: "",
    image: imgAlessandra,
  },
  {
    id: "pizzaria-chilena",
    titulo: "Pizzaria Chilena - Cardápio Digital",
    categoria: "Delivery e WhatsApp",
    tipo: "cardapio",
    status: "Projeto comercial",
    descricao:
      "Cardápio digital para pizzaria, com busca de sabores, promoções, carrinho persistente, personalização de pizza, checkout e envio do pedido organizado pelo WhatsApp.",
    techs: ["react", "vite", "js", "css", "git", "github", "vercel"],
    link: "",
    repo: "https://github.com/joaovitor2074/pizzaria-chilenmae",
    image: pizzariaChilena,
  },
  {
    id: "churrascaria-nacional",
    titulo: "Churrascaria Nacional - Cardápio Digital",
    categoria: "QR Code e delivery",
    tipo: "cardapio",
    status: "Projeto comercial",
    descricao:
      "Cardápio digital para churrascaria com modo delivery, QR Code por mesa, carrinho, acompanhamento de status e pedido formatado para atendimento via WhatsApp.",
    techs: ["react", "vite", "js", "css", "git", "github", "vercel"],
    link: "",
    repo: "https://github.com/joaovitor2074/churrascaria-nacional",
    image: churrascariaNacional,
  },
  {
    id: "primavera-sabor",
    titulo: "Primavera Sabor Codó - Cardápio por QR Code",
    categoria: "Cardápio comercial",
    tipo: "cardapio",
    status: "Projeto comercial",
    descricao:
      "Cardápio digital por QR Code para restaurante e lanchonete, reunindo pizzas, esfirras, espetinhos e fluxo de pedido pelo WhatsApp em uma experiência responsiva.",
    techs: ["react", "vite", "js", "css", "git", "github", "vercel"],
    link: "",
    repo: "https://github.com/joaovitor2074/prospeccao",
    image: primaveraSabor,
  },
  {
    id: "security-dashboard",
    titulo: "Security Dashboard - Monitoramento de Requisições",
    categoria: "Segurança da informação",
    tipo: "estudo",
    status: "Projeto de estudo",
    descricao:
      "Dashboard full stack educacional para análise de requisições: contagem de acessos, IPs únicos e bloqueados e gráfico de IPs permitidos e bloqueados.",
    techs: ["ts", "react", "vite", "node", "express", "github"],
    link: "",
    repo: "https://github.com/joaovitor2074/security_dashboard",
    image: securityDashboard,
  },
  {
    id: "quiz-programacao",
    titulo: "Quiz de Programação",
    categoria: "Projeto de estudo",
    tipo: "estudo",
    status: "Projeto de estudo",
    descricao:
      "Aplicação web com perguntas sobre programação, lógica e fundamentos da área, criada para praticar interatividade, estado de interface e experiência de usuário.",
    techs: ["react", "tailwind", "git", "github", "js", "html", "css"],
    link: "https://joaovitor2074.github.io/quiz/",
    repo: "https://github.com/joaovitor2074/quiz",
    image: quiz,
  },
  {
    id: "jv-movies",
    titulo: "JVMovies - Catálogo de Filmes",
    categoria: "Consumo de API",
    tipo: "estudo",
    status: "Projeto de estudo",
    descricao:
      "Projeto focado no consumo de APIs externas, exibindo informações de filmes de forma dinâmica com listagem, busca e visualização de detalhes.",
    techs: ["react", "tailwind", "git", "github", "js"],
    link: "https://joaovitor2074.github.io/jvMovies/",
    repo: "https://github.com/joaovitor2074/jvMovies",
    image: jvMovies,
  },
];

export const projetosDestaque = projetos.filter((projeto) => projeto.destaque);
