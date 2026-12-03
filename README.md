# JVDEV — Portfólio de João Vitor

Portfólio profissional de **João Vitor**, desenvolvedor Web Full Stack e bolsista CNPq.

[Ver portfólio online](https://jvdev-portfolio.vercel.app) · [LinkedIn](https://www.linkedin.com/in/joao-vitor-salazar-vieira-9387aa344)

## Sobre o projeto

Aplicação responsiva criada para apresentar minha experiência, tecnologias e projetos de forma visual e objetiva.

O portfólio destaca soluções reais em SaaS, sistemas institucionais, automações, painéis administrativos, cardápios digitais e integrações com APIs.

## Funcionalidades

- Apresentação profissional e resumo de experiência
- Catálogo de projetos com filtros, galerias e estudo de caso por projeto (`/projects/:id`)
- Currículo online com versão para salvar em PDF (`/curriculo`)
- Página de serviços para clientes (`/servicos`) e página 404
- SEO: título por página, prévia de compartilhamento (Open Graph), dados estruturados, sitemap e robots
- Seção de tecnologias e competências
- Elementos 3D interativos
- Animações e transições de interface
- Formulário de contato
- Layout responsivo para desktop e dispositivos móveis
- Otimizações de imagens e carregamento de efeitos visuais

## Tecnologias

- React
- Vite
- JavaScript
- React Router
- Tailwind CSS
- Framer Motion
- Three.js e React Three Fiber
- tsParticles
- EmailJS
- Vercel

## Projetos em destaque

- **Império Mercado:** PDV e gestão para mercearia, com balança, impressora de cupom e app desktop (Electron)
- **REALIZE:** sistema de gestão odontológica com agenda, prontuário, financeiro e odontograma 3D
- **IFMA Acesso:** controle de acesso ao refeitório com leitor RFID, ESP32 e Arduino
- **Servix:** SaaS para gestão de clientes, orçamentos, ordens de serviço e financeiro
- **AQARH (antigo GIEPI):** plataforma científica com scraping da Plataforma Lattes e painel administrativo
- **Sites e landing pages:** Líder Contabilidade, LABEA, demos de hotéis e prévias para negócios locais
- **Cardápios digitais:** experiências comerciais para delivery, QR Code e WhatsApp

A página de projetos tem filtros por tipo e uma janela de detalhes com galeria de telas, destaques, tecnologias e links.
Os dados de cada projeto ficam em `src/data/projects.js` e os prints em `src/assets/images/projetos/`.

## Como executar

```bash
npm install
npm run dev
```

Para validar a qualidade do código e gerar a versão de produção:

```bash
npm run lint
npm run build
```

## Estrutura

```text
src/
├── components/   # componentes visuais e seções
├── data/         # projetos e tecnologias
├── pages/        # páginas da aplicação
├── services/     # integrações
└── styles/       # estilos globais e por página
```

---

Desenvolvido por [João Vitor](https://github.com/joaovitor2074).
