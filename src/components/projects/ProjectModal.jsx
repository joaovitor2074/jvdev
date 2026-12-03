import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowRight, FiChevronLeft, FiChevronRight, FiExternalLink, FiGithub, FiX } from "react-icons/fi";
import { TECHS } from "../../data/techs";
import "./project-modal.css";

/**
 * Detalhes de um projeto: galeria grande, destaques, tecnologias e links.
 * `project` nulo fecha o modal. `startIndex` escolhe a imagem inicial.
 */
export default function ProjectModal({ project, startIndex = 0, onClose }) {
  return (
    <AnimatePresence>
      {project && (
        <ModalContent
          key={project.id}
          project={project}
          startIndex={startIndex}
          onClose={onClose}
        />
      )}
    </AnimatePresence>
  );
}

function ModalContent({ project, startIndex, onClose }) {
  const shouldReduceMotion = useReducedMotion();
  const images = [project.image, ...(project.gallery || [])];
  const [active, setActive] = useState(Math.min(startIndex, images.length - 1));
  const closeRef = useRef(null);
  const thumbsRef = useRef(null);

  const go = useCallback(
    (step) => setActive((current) => (current + step + images.length) % images.length),
    [images.length]
  );

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") go(1);
      if (event.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      previousFocus?.focus?.();
    };
  }, [go, onClose]);

  useEffect(() => {
    thumbsRef.current
      ?.querySelector(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
  }, [active]);

  const extraLinks = project.links || [];
  const hasLinks = Boolean(project.link || project.repo || extraLinks.length);

  return (
    <motion.div
      className="pm-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <motion.div
        className="pm-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pm-title"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 28, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={shouldReduceMotion ? undefined : { opacity: 0, y: 20, scale: 0.98 }}
        transition={{ duration: 0.28, ease: "easeOut" }}
      >
        <button ref={closeRef} type="button" className="pm-close" onClick={onClose} aria-label="Fechar detalhes">
          <FiX aria-hidden="true" />
        </button>

        <div className="pm-stage">
          <AnimatePresence mode="wait" initial={false}>
            <motion.img
              key={active}
              src={images[active]}
              alt={`${project.titulo}: tela ${active + 1} de ${images.length}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            />
          </AnimatePresence>

          {images.length > 1 && (
            <>
              <button type="button" className="pm-nav is-prev" onClick={() => go(-1)} aria-label="Imagem anterior">
                <FiChevronLeft aria-hidden="true" />
              </button>
              <button type="button" className="pm-nav is-next" onClick={() => go(1)} aria-label="Próxima imagem">
                <FiChevronRight aria-hidden="true" />
              </button>
              <span className="pm-counter">
                {active + 1} / {images.length}
              </span>
            </>
          )}
        </div>

        {images.length > 1 && (
          <div className="pm-thumbs" ref={thumbsRef}>
            {images.map((src, index) => (
              <button
                key={src}
                type="button"
                data-index={index}
                className={index === active ? "is-active" : ""}
                onClick={() => setActive(index)}
                aria-label={`Ver tela ${index + 1}`}
                aria-current={index === active}
              >
                <img src={src} alt="" loading="lazy" decoding="async" />
              </button>
            ))}
          </div>
        )}

        <div className="pm-body">
          <div className="pm-main">
            <div className="pm-meta">
              {project.categoria && <span className="pm-category">{project.categoria}</span>}
              {project.status && (
                <span className="project-status" data-status={project.status}>
                  {project.status}
                </span>
              )}
            </div>
            <h2 id="pm-title">{project.titulo}</h2>
            <p className="pm-description">{project.descricao}</p>

            {project.destaques?.length > 0 && (
              <ul className="pm-highlights">
                {project.destaques.map((texto) => (
                  <li key={texto}>{texto}</li>
                ))}
              </ul>
            )}
          </div>

          <aside className="pm-side">
            <h3>Tecnologias</h3>
            <ul className="pm-techs">
              {project.techs.map((techId) => {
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
            </ul>

            <Link to={`/projects/${project.id}`} className="pm-link is-primary pm-case-link btn-shine" onClick={onClose}>
              {project.caso ? "Ler o estudo de caso" : "Abrir página do projeto"} <FiArrowRight aria-hidden="true" />
            </Link>

            <h3>Links</h3>
            {hasLinks ? (
              <div className="pm-links">
                {project.link && (
                  <a href={project.link} target="_blank" rel="noreferrer" className="pm-link">
                    <FiExternalLink aria-hidden="true" /> Ver site
                  </a>
                )}
                {extraLinks.map((item) => (
                  <a key={item.url} href={item.url} target="_blank" rel="noreferrer" className="pm-link">
                    <FiExternalLink aria-hidden="true" /> {item.label}
                  </a>
                ))}
                {project.repo && (
                  <a href={project.repo} target="_blank" rel="noreferrer" className="pm-link">
                    <FiGithub aria-hidden="true" /> Código no GitHub
                  </a>
                )}
              </div>
            ) : (
              <p className="pm-private">
                Código privado. Posso apresentar o sistema funcionando em uma conversa.
              </p>
            )}
          </aside>
        </div>
      </motion.div>
    </motion.div>
  );
}
