import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { FiMaximize2 } from "react-icons/fi";
import { TECHS } from "../../data/techs";
import { useTilt } from "../../hooks/useSpotlight";

const ProjectCard = ({ project, onOpen }) => {
  const shouldReduceMotion = useReducedMotion();
  const tilt = useTilt(7);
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
  const totalImages = gallery.length + 1;

  return (
    <motion.article
      className="project-card"
      style={tilt.style}
      {...tilt.handlers}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 40, scale: 0.98 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      whileHover={shouldReduceMotion ? undefined : { y: -6 }}
    >
      <div className="project-preview">
        <img
          src={image}
          alt={`Prévia do projeto ${title}`}
          className="project-image"
          loading="lazy"
          decoding="async"
          sizes="(min-width: 1120px) 30vw, (min-width: 720px) 45vw, 100vw"
        />

        <div className="project-overlay">
          <div className="project-actions">
            <button type="button" className="project-btn" onClick={onOpen}>
              <FiMaximize2 aria-hidden="true" /> Ver detalhes
            </button>
            {url && (
              <a href={url} target="_blank" rel="noreferrer" className="project-btn project-btn-secondary">
                Ver site
              </a>
            )}
            {repo && (
              <a href={repo} target="_blank" rel="noreferrer" className="project-btn project-btn-secondary">
                Código
              </a>
            )}
          </div>
        </div>

        {totalImages > 1 && (
          <span className="project-count" aria-hidden="true">
            {totalImages} telas
          </span>
        )}
      </div>

      <div className="project-content">
        <div className="project-meta">
          {category && <span className="project-category">{category}</span>}
          {status && (
            <span className="project-status" data-status={status}>
              {status}
            </span>
          )}
        </div>
        <h3>
          <Link to={`/projects/${project.id}`} className="project-title-link">
            {title}
          </Link>
        </h3>
        <p>{description}</p>

        <div className="project-techs" aria-label="Tecnologias utilizadas">
          {technologies.map((techId, index) => {
            const tech = TECHS[techId];
            if (!tech) return null;
            const Icon = tech.icon;

            return (
              <motion.span
                key={`${tech.id}-${index}`}
                title={tech.name}
                className="tech-badge"
                style={{ color: tech.color }}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.04 }}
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
