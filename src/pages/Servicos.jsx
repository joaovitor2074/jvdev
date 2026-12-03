import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  FiChevronDown,
  FiCpu,
  FiGlobe,
  FiLayers,
  FiMessageCircle,
  FiMonitor,
  FiShoppingBag,
  FiSmartphone,
} from "react-icons/fi";
import DeferredParticlesBg from "../components/ui/DeferredParticlesBg";
import { projetos } from "../data/projects";
import { useSpotlight } from "../hooks/useSpotlight";
import { usePageMeta } from "../hooks/usePageMeta";
import "../styles/pages/case-study.css";
import "../styles/pages/servicos.css";

const SERVICOS = [
  {
    Icone: FiMonitor,
    titulo: "Sistemas sob medida",
    texto: "PDV, gestão de estoque, financeiro, agenda e painéis administrativos feitos para a rotina do seu negócio, com perfis de acesso e relatórios.",
    exemplos: ["imperio-mercado", "realize-odonto"],
  },
  {
    Icone: FiLayers,
    titulo: "SaaS e aplicações web",
    texto: "Plataformas com login, várias empresas na mesma instalação, permissões, pagamentos e demonstração navegável para vender o produto.",
    exemplos: ["servix"],
  },
  {
    Icone: FiGlobe,
    titulo: "Sites e landing pages",
    texto: "Sites institucionais rápidos, com animações, SEO e contato direto pelo WhatsApp, prontos para divulgar a sua marca.",
    exemplos: ["lider-contabilidade", "labea", "hotel-demos"],
  },
  {
    Icone: FiShoppingBag,
    titulo: "Cardápios digitais",
    texto: "Cardápio por QR Code ou link, com carrinho, personalização do pedido e envio organizado pelo WhatsApp.",
    exemplos: ["pizzaria-chilena", "churrascaria-nacional"],
  },
  {
    Icone: FiCpu,
    titulo: "Automações, dados e IoT",
    texto: "Coleta automática de dados (web scraping), integrações entre sistemas e projetos com hardware como leitores RFID, ESP32 e Arduino.",
    exemplos: ["aqarh", "acesso-ifma"],
  },
  {
    Icone: FiSmartphone,
    titulo: "Apps mobile",
    texto: "Aplicativos em Flutter para Android e iOS, com autenticação, banco de dados em nuvem e integração com APIs.",
    exemplos: ["codigo-tcc"],
  },
];

const ETAPAS = [
  { titulo: "Conversa", texto: "Entendo o problema, quem vai usar e o que precisa ficar pronto primeiro." },
  { titulo: "Proposta", texto: "Escopo, prazo e valor por escrito, com as telas principais desenhadas antes do código." },
  { titulo: "Desenvolvimento", texto: "Entregas em partes, com versões para você testar e dar retorno durante o projeto." },
  { titulo: "Publicação e suporte", texto: "Coloco no ar, ensino a usar e acompanho os primeiros dias de uso." },
];

const PERGUNTAS = [
  {
    p: "Você atende fora de Codó-MA?",
    r: "Sim. Trabalho de forma remota com clientes de qualquer cidade, com conversas por chamada de vídeo e WhatsApp.",
  },
  {
    p: "Quanto custa um projeto?",
    r: "Depende do escopo. Depois de uma conversa sobre o que você precisa, envio uma proposta com escopo, prazo e valor.",
  },
  {
    p: "Quais tecnologias você usa?",
    r: "Principalmente TypeScript, React, Node.js e PostgreSQL. Para sites com muita animação uso GSAP e Three.js, e para apps mobile, Flutter.",
  },
  {
    p: "E depois que o sistema estiver pronto?",
    r: "O sistema fica publicado em serviços como Vercel e Railway ou no servidor do cliente. Combino junto com a proposta como serão as atualizações e o suporte.",
  },
];

const porId = (id) => projetos.find((projeto) => projeto.id === id);

function ServicoCard({ servico, index }) {
  const spotlight = useSpotlight();
  const Icone = servico.Icone;

  return (
    <motion.article
      className="sv-card"
      {...spotlight}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      <span className="sv-icon">
        <Icone aria-hidden="true" />
      </span>
      <h3>{servico.titulo}</h3>
      <p>{servico.texto}</p>
      <div className="sv-examples">
        <span>Exemplos:</span>
        {servico.exemplos.map(porId).filter(Boolean).map((projeto) => (
          <Link key={projeto.id} to={`/projects/${projeto.id}`}>
            {projeto.titulo.split(" - ")[0]}
          </Link>
        ))}
      </div>
    </motion.article>
  );
}

function Pergunta({ item, aberta, onToggle }) {
  return (
    <li className={`sv-faq-item ${aberta ? "is-open" : ""}`}>
      <button type="button" onClick={onToggle} aria-expanded={aberta}>
        {item.p}
        <FiChevronDown aria-hidden="true" />
      </button>
      <AnimatePresence initial={false}>
        {aberta && (
          <motion.p
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {item.r}
          </motion.p>
        )}
      </AnimatePresence>
    </li>
  );
}

export default function Servicos() {
  usePageMeta(
    "Serviços",
    "Sistemas sob medida, SaaS, sites, cardápios digitais, automações e apps mobile. Desenvolvimento de ponta a ponta com React, Node.js e PostgreSQL."
  );
  const [aberta, setAberta] = useState(0);

  return (
    <main className="sv-page">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <DeferredParticlesBg />
      </div>

      <div className="sv-container">
        <motion.header
          className="sv-hero"
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.1 } } }}
        >
          <motion.span
            className="section-kicker"
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
          >
            Serviços para empresas e negócios locais
          </motion.span>
          <motion.h1 variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.7 } } }}>
            Do balcão ao navegador: <span className="text-gradient">tecnologia feita para o seu negócio</span>
          </motion.h1>
          <motion.p variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}>
            Desenvolvo sistemas, sites e automações de ponta a ponta, do banco de dados à publicação.
            Veja abaixo o que faço, com exemplos reais de cada tipo de projeto.
          </motion.p>
          <motion.div
            className="sv-hero-actions"
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
          >
            <Link to="/contact" className="pm-link is-primary btn-shine">
              <FiMessageCircle aria-hidden="true" /> Pedir uma proposta
            </Link>
            <Link to="/projects" className="pm-link">
              Ver todos os projetos
            </Link>
          </motion.div>
        </motion.header>

        <section className="sv-grid" aria-label="Serviços">
          {SERVICOS.map((servico, index) => (
            <ServicoCard key={servico.titulo} servico={servico} index={index} />
          ))}
        </section>

        <section className="sv-process">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Como funciona
          </motion.h2>
          <ol>
            {ETAPAS.map((etapa, index) => (
              <motion.li
                key={etapa.titulo}
                initial={{ opacity: 0, y: 30, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: index * 0.12, duration: 0.5 }}
              >
                <span className="sv-step">{index + 1}</span>
                <h3>{etapa.titulo}</h3>
                <p>{etapa.texto}</p>
              </motion.li>
            ))}
          </ol>
        </section>

        <section className="sv-faq">
          <h2>Perguntas frequentes</h2>
          <ul>
            {PERGUNTAS.map((item, index) => (
              <Pergunta
                key={item.p}
                item={item}
                aberta={aberta === index}
                onToggle={() => setAberta(aberta === index ? null : index)}
              />
            ))}
          </ul>
        </section>

        <motion.aside
          className="cs-cta sv-cta"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <h2>
              Tem uma ideia? <span className="text-gradient">Vamos tirar do papel.</span>
            </h2>
            <p>Conte o que você precisa e eu respondo com os próximos passos.</p>
          </div>
          <div className="cs-cta-actions">
            <Link to="/contact" className="pm-link is-primary btn-shine">
              Falar comigo
            </Link>
          </div>
        </motion.aside>
      </div>
    </main>
  );
}
