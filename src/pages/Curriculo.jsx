import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  FiAward,
  FiBookOpen,
  FiBriefcase,
  FiCheck,
  FiCopy,
  FiDownload,
  FiGithub,
  FiGlobe,
  FiLinkedin,
  FiMail,
  FiMapPin,
} from "react-icons/fi";
import DeferredParticlesBg from "../components/ui/DeferredParticlesBg";
import { COMPETENCIAS, EXPERIENCIAS, FORMACAO, IDIOMAS, PERFIL } from "../data/perfil";
import { projetos } from "../data/projects";
import { usePageMeta } from "../hooks/usePageMeta";
import "../styles/pages/curriculo.css";

const DESTAQUES = ["imperio-mercado", "realize-odonto", "servix", "aqarh", "acesso-ifma", "codigo-tcc"]
  .map((id) => projetos.find((projeto) => projeto.id === id))
  .filter(Boolean);

const reveal = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
};

function Bloco({ icone, titulo, children, className = "" }) {
  const Icone = icone;
  return (
    <motion.section
      className={`cv-block ${className}`}
      variants={reveal}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-40px" }}
    >
      <h2>
        <Icone aria-hidden="true" /> {titulo}
      </h2>
      {children}
    </motion.section>
  );
}

function Linha() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <ol className="cv-timeline" ref={ref}>
      <motion.span className="cv-timeline-line" style={{ scaleY }} aria-hidden="true" />
      {EXPERIENCIAS.map((exp, index) => (
        <motion.li
          key={exp.cargo + exp.empresa}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: index * 0.08 }}
        >
          <span className="cv-dot" aria-hidden="true" />
          <div className="cv-exp-head">
            <h3>
              {exp.cargo} <span>· {exp.empresa}</span>
            </h3>
            <small>{[exp.periodo, exp.local].filter(Boolean).join(" · ")}</small>
          </div>
          <ul>
            {exp.itens.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </motion.li>
      ))}
    </ol>
  );
}

export default function Curriculo() {
  usePageMeta(
    "Currículo",
    "Currículo de João Vitor Salazar Vieira: desenvolvedor Full Stack com Node.js, TypeScript, React, PostgreSQL e Flutter, freelancer desde 2023 e bolsista de IC Júnior do CNPq."
  );
  const [copiado, setCopiado] = useState(false);

  const copiarEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERFIL.email);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      window.location.href = `mailto:${PERFIL.email}`;
    }
  };

  return (
    <main className="cv-page">
      <div className="fixed inset-0 z-0 pointer-events-none no-print">
        <DeferredParticlesBg />
      </div>

      <div className="cv-container">
        <motion.header
          className="cv-header"
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.08 } } }}
        >
          <motion.span variants={reveal} className="cv-open no-print">
            <span className="cv-open-dot" aria-hidden="true" /> Aberto a oportunidades
          </motion.span>
          <motion.h1 variants={reveal}>{PERFIL.nome}</motion.h1>
          <motion.p variants={reveal} className="cv-role">
            {PERFIL.cargo} <span>· {PERFIL.foco}</span>
          </motion.p>

          <motion.ul variants={reveal} className="cv-contacts">
            <li>
              <FiMapPin aria-hidden="true" /> {PERFIL.local}
            </li>
            <li>
              <FiMail aria-hidden="true" /> <a href={`mailto:${PERFIL.email}`}>{PERFIL.email}</a>
            </li>
            <li>
              <FiLinkedin aria-hidden="true" />{" "}
              <a href={PERFIL.links.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <FiGithub aria-hidden="true" />{" "}
              <a href={PERFIL.links.github} target="_blank" rel="noreferrer">
                github.com/joaovitor2074
              </a>
            </li>
            <li>
              <FiGlobe aria-hidden="true" />{" "}
              <a href={PERFIL.site} target="_blank" rel="noreferrer">
                jvdev-portfolio.vercel.app
              </a>
            </li>
          </motion.ul>

          <motion.div variants={reveal} className="cv-actions no-print">
            <button type="button" className="pm-link is-primary btn-shine" onClick={() => window.print()}>
              <FiDownload aria-hidden="true" /> Baixar em PDF
            </button>
            <button type="button" className="pm-link" onClick={copiarEmail}>
              {copiado ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
              {copiado ? "E-mail copiado!" : "Copiar e-mail"}
            </button>
            <Link to="/contact" className="pm-link">
              <FiMail aria-hidden="true" /> Falar comigo
            </Link>
          </motion.div>

          <motion.ul variants={reveal} className="cv-availability no-print" aria-label="Disponibilidade">
            {PERFIL.disponibilidade.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </motion.ul>
        </motion.header>

        <div className="cv-grid">
          <div className="cv-main">
            <Bloco icone={FiAward} titulo="Perfil profissional">
              {PERFIL.resumo.map((paragrafo) => (
                <p key={paragrafo}>{paragrafo}</p>
              ))}
            </Bloco>

            <Bloco icone={FiBriefcase} titulo="Experiência">
              <Linha />
            </Bloco>

            <Bloco icone={FiGlobe} titulo="Projetos em destaque">
              <ul className="cv-projects">
                {DESTAQUES.map((projeto) => (
                  <li key={projeto.id}>
                    <Link to={`/projects/${projeto.id}`}>
                      <strong>{projeto.titulo}</strong>
                    </Link>
                    <p>{projeto.descricao}</p>
                    {projeto.link && <span className="cv-print-only">{projeto.link}</span>}
                  </li>
                ))}
              </ul>
            </Bloco>
          </div>

          <aside className="cv-side">
            <Bloco icone={FiBookOpen} titulo="Formação">
              <ul className="cv-edu">
                {FORMACAO.map((item) => (
                  <li key={item.curso}>
                    <strong>{item.curso}</strong>
                    <span>{item.instituicao}</span>
                    <small>{item.situacao}</small>
                  </li>
                ))}
                <li>
                  <strong>Bolsista de Iniciação Científica Júnior</strong>
                  <span>CNPq</span>
                  <small>
                    <a href={PERFIL.links.lattes} target="_blank" rel="noreferrer">
                      Currículo Lattes
                    </a>
                  </small>
                </li>
              </ul>
            </Bloco>

            <Bloco icone={FiAward} titulo="Competências">
              <div className="cv-skills">
                {COMPETENCIAS.map((grupo) => (
                  <div key={grupo.area}>
                    <h3>{grupo.area}</h3>
                    <ul>
                      {grupo.itens.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Bloco>

            <Bloco icone={FiGlobe} titulo="Idiomas">
              <ul className="cv-langs">
                {IDIOMAS.map((item) => (
                  <li key={item.idioma}>
                    <strong>{item.idioma}</strong> {item.nivel}
                  </li>
                ))}
              </ul>
            </Bloco>
          </aside>
        </div>
      </div>
    </main>
  );
}
