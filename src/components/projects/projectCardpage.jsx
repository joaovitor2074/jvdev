import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { FiMaximize2 } from "react-icons/fi";
import { TECHS } from "../../data/techs";
import { useTilt } from "../../hooks/useSpotlight";

const ProjectCard = ({ project, onOpen }) => {
  const shouldReduceMotion = useReducedMotion();
  const tilt = useTilt(6);
  const {
    titulo: title,
    categoria: category,
    descricao: description,
    image,
    gallery = [],
    techs: technologies = [],
    link: url,
    repo,
    status,
  } = project;
  const galleryPreview = gallery.slice(0, 3);
  const extraImages = gallery.length - galleryPreview.length;
  const totalImages = gallery.length + 1;

  return (
    <motion.article
      className="project-page-card"
      style={tilt.style}
      {...tilt.handlers}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 44 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      whileHover={shouldReduceMotion ? undefined : { y: -6 }}
    >
      <div className="project-page-preview">
        <img
          src={image}
          alt={`Prévia do projeto ${title}`}
          loading="lazy"
          decoding="async"
          sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
        />

        <div className="project-page-overlay">
          <div className="project-page-actions">
            <button type="button" className="project-page-action" onClick={() => onOpen(0)}>
              <FiMaximize2 aria-hidden="true" /> Ver detalhes
            </button>
            {url && (
              <a href={url} target="_blank" rel="noreferrer" className="project-page-action is-secondary">
                Ver site
              </a>
            )}
            {repo && (
              <a href={repo} target="_blank" rel="noreferrer" className="project-page-action is-secondary">
                Código
              </a>
            )}
          </div>
        </div>

        {totalImages > 1 && (
          <span className="project-page-count" aria-hidden="true">
            {totalImages} telas
          </span>
        )}
      </div>

      {galleryPreview.length > 0 && (
        <div className="project-gallery-strip" aria-label={`Outras telas de ${title}`}>
          {galleryPreview.map((galleryImage, index) => (
            <button
              key={galleryImage}
              type="button"
              onClick={() => onOpen(index + 1)}
              aria-label={`Abrir tela ${index + 2} de ${title}`}
            >
              <img src={galleryImage} alt="" loading="lazy" decoding="async" />
              {index === galleryPreview.length - 1 && extraImages > 0 && (
                <span className="project-gallery-more">+{extraImages}</span>
              )}
            </button>
          ))}
        </div>
      )}

      <div className="project-page-content">
        <div className="project-page-meta">
          {category && <span>{category}</span>}
          {status && (
            <span className="project-status" data-status={status}>
              {status}
            </span>
          )}
        </div>
        <h3>
          <Link to={`/projects/${project.id}`} className="project-page-title">
            {title}
          </Link>
        </h3>
        <p>{description}</p>

        <div className="project-page-techs" aria-label="Tecnologias utilizadas">
          {technologies.map((techId, index) => {
            const tech = TECHS[techId];
            if (!tech) return null;
            const Icon = tech.icon;

            return (
              <motion.span
                key={`${tech.id}-${index}`}
                title={tech.name}
                style={{ color: tech.color }}
                whileHover={shouldReduceMotion ? undefined : { scale: 1.18 }}
              >
                <Icon aria-hidden="true" />
                <span className="sr-only">{tech.name}</span>
              </motion.span>
            );
          })}
        </div>
      </div>
    </motion.article>
  );
};

export default ProjectCard;
