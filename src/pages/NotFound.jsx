import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { usePageMeta } from "../hooks/usePageMeta";
import TypeRotator from "../components/ui/TypeRotator";

const DIGITOS = ["4", "0", "4"];

export default function NotFound() {
  usePageMeta("Página não encontrada");

  return (
    <main className="nf-page">
      <div className="nf-digits" aria-hidden="true">
        {DIGITOS.map((digito, index) => (
          <motion.span
            key={index}
            initial={{ opacity: 0, y: 60, rotateX: 90 }}
            animate={{ opacity: 1, y: [0, -14, 0], rotateX: 0 }}
            transition={{
              opacity: { delay: index * 0.12, duration: 0.5 },
              rotateX: { delay: index * 0.12, duration: 0.7, ease: [0.16, 1, 0.3, 1] },
              y: { delay: 0.8 + index * 0.25, duration: 2.6, repeat: Infinity, ease: "easeInOut" },
            }}
          >
            {digito}
          </motion.span>
        ))}
      </div>

      <h1>Essa página não existe</h1>
      <p className="nf-terminal">
        <span>jv@dev:~$</span>{" "}
        <TypeRotator words={["git checkout pagina-certa", "cd /projects", "npm run voltar-ao-inicio"]} />
      </p>

      <div className="nf-actions">
        <Link to="/" className="pm-link is-primary btn-shine">
          Voltar ao início
        </Link>
        <Link to="/projects" className="pm-link">
          Ver projetos
        </Link>
      </div>
    </main>
  );
}
