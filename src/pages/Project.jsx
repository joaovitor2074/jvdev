import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import DeferredParticlesBg from "../components/ui/DeferredParticlesBg";
import Button from "../components/ui/Button";
import ProjectCard from "../components/projects/projectCardpage";
import ProjectModal from "../components/projects/ProjectModal";
import { projetos, TIPOS_PROJETO } from "../data/projects";

import "../styles/pages/project.css";

import { usePageMeta } from "../hooks/usePageMeta";
const contarPorTipo = (tipo) => projetos.filter((projeto) => projeto.tipo === tipo).length;

const NUMEROS = [
  { valor: projetos.length, rotulo: "projetos no portfólio" },
  { valor: contarPorTipo("sistema"), rotulo: "sistemas e SaaS" },
  { valor: contarPorTipo("site"), rotulo: "sites e landing pages" },
  {
    valor: projetos.filter((projeto) => projeto.link || projeto.links?.length).length,
    rotulo: "publicados online",
  },
];

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

export default function Projects() {
  usePageMeta("Projetos", `${projetos.length} projetos: PDV com balança e impressora, sistema odontológico com odontograma 3D, SaaS, controle de acesso com RFID, sites e cardápios digitais.`);
  const [filtro, setFiltro] = useState("todos");
  const [aberto, setAberto] = useState(null);

  const visiveis = useMemo(
    () => (filtro === "todos" ? projetos : projetos.filter((projeto) => projeto.tipo === filtro)),
    [filtro]
  );

  return (
    <main id="project" className="relative min-h-screen text-zinc-100 px-4 sm:px-6 md:px-12 py-16 sm:py-20">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <DeferredParticlesBg />
      </div>

      <motion.section
        className="relative z-10 max-w-5xl mx-auto mb-14 sm:mb-20"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        <motion.span variants={item} className="section-kicker">
          Clientes reais, GitHub e Vercel
        </motion.span>

        <motion.h1
          variants={item}
          className="text-4xl md:text-5xl font-bold mt-3 mb-6"
        >
          Projetos
        </motion.h1>

        <motion.p
          variants={item}
          className="text-base sm:text-lg text-zinc-300 max-w-3xl leading-relaxed"
        >
          Sistemas e sites que desenvolvi para clientes, instituições e
          estudos: PDV com balança e impressora, gestão odontológica com
          odontograma 3D, controle de acesso com RFID, SaaS, plataformas
          científicas, landing pages, cardápios digitais e projetos de estudo.
          Clique em um projeto para ver as telas e os detalhes.
        </motion.p>

        <motion.div variants={item} className="project-stats">
          {NUMEROS.map((numero) => (
            <div key={numero.rotulo}>
              <strong>{numero.valor}</strong>
              <span>{numero.rotulo}</span>
            </div>
          ))}
        </motion.div>
      </motion.section>

      <div className="relative z-10 max-w-6xl mx-auto mb-8">
        <div className="project-filters" role="group" aria-label="Filtrar projetos por tipo">
          {TIPOS_PROJETO.map((tipo) => {
            const total = tipo.id === "todos" ? projetos.length : contarPorTipo(tipo.id);
            return (
              <button
                key={tipo.id}
                type="button"
                aria-pressed={filtro === tipo.id}
                onClick={() => setFiltro(tipo.id)}
              >
                {tipo.label}
                <small>{total}</small>
              </button>
            );
          })}
        </div>
      </div>

      <motion.section
        layout
        className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6 mb-20"
      >
        <AnimatePresence mode="popLayout">
          {visiveis.map((projeto) => (
            <motion.div
              key={projeto.id}
              layout
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25 }}
            >
              <ProjectCard
                project={projeto}
                onOpen={(index) => setAberto({ projeto, index })}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.section>

      <ProjectModal
        project={aberto?.projeto ?? null}
        startIndex={aberto?.index ?? 0}
        onClose={() => setAberto(null)}
      />

      <motion.section
        className="relative z-10 max-w-5xl mx-auto mb-20 px-5 sm:px-6 py-8 project-info-band"
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        viewport={{ once: true }}
      >
        <h2 className="text-2xl font-semibold mb-4">
          Como esses projetos são desenvolvidos
        </h2>

        <p className="text-zinc-300 leading-relaxed max-w-3xl">
          Cada entrega parte do entendimento do problema, passa pela modelagem
          dos dados e segue para a implementação com atenção a arquitetura,
          responsividade, performance e manutenção. Nos projetos recentes,
          trabalhei com frente de caixa integrada a balança e impressora
          térmica, app desktop com atualização automática, prontuário e
          odontograma 3D, leitura de cartões RFID com ESP32 e Arduino,
          scraping de dados acadêmicos, permissões por perfil, auditoria,
          documentos em PDF e pedidos via WhatsApp.
        </p>
      </motion.section>

      <motion.section
        className="relative z-10 max-w-5xl mx-auto project-info-band px-5 sm:px-6 py-10 text-center"
        initial={{ opacity: 0, y: 48 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <h3 className="text-2xl md:text-3xl font-semibold mb-4">
          Quer ver mais detalhes técnicos?
        </h3>

        <p className="text-zinc-400 max-w-2xl mx-auto mb-8">
          Posso explicar decisões de arquitetura, desafios técnicos e soluções
          aplicadas em cada projeto.
        </p>

        <a href="mailto:jv.dev2074@gmail.com?subject=Conversa%20sobre%20projetos&body=Ol%C3%A1%20Jo%C3%A3o%2C%0A%0AGostaria%20de%20conversar%20sobre%20seus%20projetos%2C%20arquitetura%20e%20processos.%0A%0AFico%20no%20aguardo.">
          <Button variant="primary" className="px-8 py-3 text-base cta-project">
            Entrar em contato
          </Button>
        </a>
      </motion.section>
    </main>
  );
}
