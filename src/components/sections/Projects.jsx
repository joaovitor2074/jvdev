import { useState } from "react";
import { motion } from "framer-motion";
import ProjectCard from "../projects/ProjectCard";
import ProjectModal from "../projects/ProjectModal";
import Button from "../ui/Button";
import { projetos, projetosDestaque } from "../../data/projects";
import "../projects/projects.css";

const Projects = () => {
  const [aberto, setAberto] = useState(null);

  return (
    <section id="projects" className="projects">
      <motion.div
        className="projects-header"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span className="section-kicker">Clientes reais e projetos recentes</span>
        <h2>Projetos em destaque</h2>
        <p>
          PDV para mercearia, sistema odontológico com odontograma 3D, controle
          de acesso com RFID, SaaS, plataforma científica e sites com
          animações. Clique em um projeto para ver as telas.
        </p>
      </motion.div>

      <div className="projects-grid">
        {projetosDestaque.map((projeto) => (
          <ProjectCard
            key={projeto.id}
            project={projeto}
            onOpen={() => setAberto(projeto)}
          />
        ))}
      </div>

      <motion.div
        whileHover={{ scale: 1.015 }}
        whileTap={{ scale: 0.95 }}
        className="divBtn"
      >
        <a href="/projects">
          <Button variant="primary" className="cursor-pointer mt-12">
            Ver todos os {projetos.length} projetos
          </Button>
        </a>
      </motion.div>

      <ProjectModal project={aberto} onClose={() => setAberto(null)} />
    </section>
  );
};

export default Projects;
