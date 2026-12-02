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
    techs: ["ts", "react", "vite", "node", "express", "postgres", "prisma", "git", "github", "vercel"],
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
    techs: ["js", "react", "tailwind", "node", "express", "mysql", "git", "github", "vercel"],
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
    titulo: "Código TCC - Assistente para Trabalhos Acadêmicos",
    categoria: "Aplicação acadêmica",
    tipo: "sistema",
    status: "Em desenvolvimento",
    descricao:
      "Aplicação em formato de chat para apoiar estudantes na organização do TCC, com fluxo de conversa, histórico de orientações e respostas contextualizadas para tema, curso, prazo e etapa do trabalho.",
    destaques: [
      "Conversa guiada por tema, curso, prazo e etapa do trabalho",
      "Plano de trabalho e histórico de orientações",
      "Perfil do estudante e resultado consolidado",
    ],
    techs: ["react", "tailwind", "js", "node", "mysql", "git", "github"],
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
