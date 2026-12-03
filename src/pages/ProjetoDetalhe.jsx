import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiArrowLeft,
  FiArrowRight,
  FiCheckCircle,
  FiExternalLink,
  FiGithub,
  FiMaximize2,
} from "react-icons/fi";
import DeferredParticlesBg from "../components/ui/DeferredParticlesBg";
import Lightbox from "../components/ui/Lightbox";
import { projetos } from "../data/projects";
import { TECHS } from "../data/techs";
import { usePageMeta } from "../hooks/usePageMeta";
import { useTilt } from "../hooks/useSpotlight";
import NotFound from "./NotFound";
import "../components/projects/project-modal.css";
import "../styles/pages/case-study.css";

const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

function Secao({ titulo, children, numero }) {
  return (
    <motion.section
      className="cs-section"
      variants={reveal}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
    >
      <span className="cs-section-num" aria-hidden="true">
        {numero}
      </span>
      <h2>{titulo}</h2>
      {children}
    </motion.section>
  );
}

function VizinhoCard({ projeto, direcao }) {
  const tilt = useTilt(6);
  return (
    <motion.div style={tilt.style} {...tilt.handlers} className="cs-neighbor-wrap">
      <Link to={`/projects/${projeto.id}`} className={`cs-neighbor is-${direcao}`}>
        <img src={projeto.image} alt="" loading="lazy" decoding="async" />
        <span className="cs-neighbor-label">
          {direcao === "prev" ? <FiArrowLeft aria-hidden="true" /> : null}
          {direcao === "prev" ? "Projeto anterior" : "Próximo projeto"}
          {direcao === "next" ? <FiArrowRight aria-hidden="true" /> : null}
        </span>
        <strong>{projeto.titulo}</strong>
      </Link>
    </motion.div>
  );
}

export default function ProjetoDetalhe() {
  const { id } = useParams();
  const indice = projetos.findIndex((projeto) => projeto.id === id);
  const projeto = projetos[indice];
  const [aberta, setAberta] = useState(null);

  usePageMeta(projeto?.titulo ?? "Projeto não encontrado", projeto?.descricao);

  if (!projeto) return <NotFound />;

  const imagens = [projeto.image, ...(projeto.gallery || [])];
  const anterior = projetos[(indice - 1 + projetos.length) % projetos.length];
  const proximo = projetos[(indice + 1) % projetos.length];
  const caso = projeto.caso;
  let numero = 0;
  const proximoNumero = () => String(++numero).padStart(2, "0");

  return (
    <main className="cs-page">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <DeferredParticlesBg />
      </div>

      <div className="cs-container">
        <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}>
          <Link to="/projects" className="cs-back">
            <FiArrowLeft aria-hidden="true" /> Todos os projetos
          </Link>
        </motion.div>

        <motion.header
          className="cs-header"
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.1 } } }}
        >
          <motion.div variants={reveal} className="pm-meta">
            <span className="pm-category">{projeto.categoria}</span>
            {projeto.status && (
              <span className="project-status" data-status={projeto.status}>
                {projeto.status}
              </span>
            )}
          </motion.div>
          <motion.h1 variants={reveal}>{projeto.titulo}</motion.h1>
          <motion.p variants={reveal} className="cs-lead">
            {projeto.descricao}
          </motion.p>

          <motion.div variants={reveal} className="cs-actions">
            {projeto.link && (
              <a href={projeto.link} target="_blank" rel="noreferrer" className="pm-link is-primary btn-shine">
                <FiExternalLink aria-hidden="true" /> Ver site
              </a>
            )}
            {(projeto.links || []).map((item) => (
              <a key={item.url} href={item.url} target="_blank" rel="noreferrer" className="pm-link">
                <FiExternalLink aria-hidden="true" /> {item.label}
              </a>
            ))}
            {projeto.repo && (
              <a href={projeto.repo} target="_blank" rel="noreferrer" className="pm-link">
                <FiGithub aria-hidden="true" /> Código no GitHub
              </a>
            )}
            {!projeto.link && !projeto.repo && !projeto.links?.length && (
              <span className="cs-private">Código privado · posso apresentar o sistema em uma conversa</span>
            )}
          </motion.div>

          <motion.ul variants={reveal} className="pm-techs cs-techs" aria-label="Tecnologias">
            {projeto.techs.map((techId) => {
              const tech = TECHS[techId];
              if (!tech) return null;
              const Icon = tech.icon;
              return (
                <li key={techId}>
                  <Icon aria-hidden="true" style={{ color: tech.color }} />
                  {tech.name}
                </li>
              );
            })}
          </motion.ul>
        </motion.header>

        <motion.button
          type="button"
          className="cs-hero-image"
          onClick={() => setAberta(0)}
          initial={{ opacity: 0, y: 40, rotateX: 10 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          aria-label="Ampliar a imagem principal"
        >
          <img src={projeto.image} alt={`Tela principal de ${projeto.titulo}`} />
          <span className="cs-zoom">
            <FiMaximize2 aria-hidden="true" /> Ampliar
          </span>
        </motion.button>

        {imagens.length > 1 && (
          <div className="cs-gallery">
            {imagens.slice(1).map((src, i) => (
              <motion.button
                key={src}
                type="button"
                onClick={() => setAberta(i + 1)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.45 }}
                whileHover={{ y: -4 }}
                aria-label={`Ampliar tela ${i + 2}`}
              >
                <img src={src} alt="" loading="lazy" decoding="async" />
              </motion.button>
            ))}
          </div>
        )}

        <div className="cs-body">
          {caso && (
            <>
              <Secao titulo="O desafio" numero={proximoNumero()}>
                <p>{caso.desafio}</p>
              </Secao>
              <Secao titulo="A solução" numero={proximoNumero()}>
                <p>{caso.solucao}</p>
              </Secao>
            </>
          )}

          {projeto.destaques?.length > 0 && (
            <Secao titulo="Funcionalidades" numero={proximoNumero()}>
              <ul className="cs-list">
                {projeto.destaques.map((texto) => (
                  <li key={texto}>
                    <FiCheckCircle aria-hidden="true" />
                    {texto}
                  </li>
                ))}
              </ul>
            </Secao>
          )}

          {caso?.tecnico?.length > 0 && (
            <Secao titulo="Decisões técnicas" numero={proximoNumero()}>
              <ul className="cs-list is-tech">
                {caso.tecnico.map((texto) => (
                  <li key={texto}>{texto}</li>
                ))}
              </ul>
            </Secao>
          )}

          {caso?.papel && (
            <Secao titulo="Meu papel" numero={proximoNumero()}>
              <p>{caso.papel}</p>
            </Secao>
          )}
        </div>

        <motion.aside
          className="cs-cta"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <h2>
              Precisa de algo <span className="text-gradient">parecido</span>?
            </h2>
            <p>Posso explicar as decisões deste projeto ou montar uma solução para o seu caso.</p>
          </div>
          <div className="cs-cta-actions">
            <Link to="/contact" className="pm-link is-primary btn-shine">
              Falar comigo
            </Link>
            <Link to="/curriculo" className="pm-link">
              Ver currículo
            </Link>
          </div>
        </motion.aside>

        <nav className="cs-neighbors" aria-label="Outros projetos">
          <VizinhoCard projeto={anterior} direcao="prev" />
          <VizinhoCard projeto={proximo} direcao="next" />
        </nav>
      </div>

      <Lightbox
        images={imagens}
        index={aberta}
        onChange={setAberta}
        onClose={() => setAberta(null)}
        title={projeto.titulo}
      />
    </main>
  );
}
