import { motion } from "framer-motion";
import { FiArrowRight, FiFileText, FiMail } from "react-icons/fi";
import Button from "../ui/Button";
import TypeRotator from "../ui/TypeRotator";
import AnimatedNumber from "../ui/AnimatedNumber";
import HeroVisual from "./HeroVisual";
import { projetos } from "../../data/projects";

import banner from "../../assets/images/banner-optimized.jpg";
import "../../styles/index.css";
import "../../styles/sections/hero.css";

const FRASES = [
  "sistemas web sob medida",
  "PDVs com balança e impressora",
  "SaaS e painéis administrativos",
  "sites com animações e 3D",
  "integrações com IoT e RFID",
];

const NUMEROS = [
  { valor: projetos.length, rotulo: "projetos" },
  { valor: projetos.filter((p) => p.tipo === "sistema").length, rotulo: "sistemas" },
  { valor: projetos.filter((p) => p.link || p.links?.length).length, rotulo: "no ar" },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 36, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Hero() {
  return (
    <section id="home" className="relative w-full flex items-center text-white overflow-hidden">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <motion.div variants={container} initial="hidden" animate="show" className="space-y-6 hero-text">
          <motion.span variants={item} className="hero-badge">
            <span className="hero-badge-dot" aria-hidden="true" />
            Aberto a oportunidades · Full Stack · Bolsista CNPq
          </motion.span>

          <motion.h1 variants={item} className="text-4xl md:text-6xl font-bold leading-tight">
            Olá, eu sou <span className="hero-name">João Vitor</span>
          </motion.h1>

          <motion.p variants={item} className="hero-typed">
            Eu crio <TypeRotator words={FRASES} />
          </motion.p>

          <motion.p variants={item} className="text-gray-400 max-w-xl leading-relaxed">
            Do banco de dados à interface: sistemas web e desktop para clientes
            reais, SaaS, sites institucionais e automações com TypeScript,
            React, Node.js e PostgreSQL.
          </motion.p>

          <motion.div variants={item} className="hero-actions">
            <motion.a href="/projects" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}>
              <Button variant="primary" className="btn_pro btn-shine">
                Ver projetos <FiArrowRight aria-hidden="true" className="btn-arrow" />
              </Button>
            </motion.a>

            <motion.a href="/curriculo" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}>
              <Button variant="secondary" className="btn-con">
                <FiFileText aria-hidden="true" /> Currículo
              </Button>
            </motion.a>

            <motion.a href="/contact" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}>
              <Button variant="secondary" className="btn-con">
                <FiMail aria-hidden="true" /> Contato
              </Button>
            </motion.a>
          </motion.div>

          <motion.dl variants={item} className="hero-stats">
            {NUMEROS.map((numero) => (
              <div key={numero.rotulo}>
                <dt>{numero.rotulo}</dt>
                <dd>
                  <AnimatedNumber value={numero.valor} />
                </dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <HeroVisual image={banner} />
      </div>

      <motion.a
        href="#about"
        className="hero-scroll"
        aria-label="Rolar para a seção Sobre mim"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.6 }}
      >
        <span className="hero-scroll-mouse" aria-hidden="true">
          <span />
        </span>
      </motion.a>
    </section>
  );
}
