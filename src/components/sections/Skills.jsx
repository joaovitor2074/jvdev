import { motion, useReducedMotion } from "framer-motion";
import {
  SiArduino,
  SiDart,
  SiFirebase,
  SiFlutter,
  SiMongodb,
  SiPython,
  SiRailway,
  SiBlender,
  SiDocker,
  SiDrizzle,
  SiElectron,
  SiEspressif,
  SiExpress,
  SiFramer,
  SiGit,
  SiGithub,
  SiGreensock,
  SiLinux,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiPuppeteer,
  SiReact,
  SiTailwindcss,
  SiThreedotjs,
  SiTypescript,
  SiVercel,
  SiVite,
  SiWordpress,
} from "react-icons/si";
import { useSpotlight } from "../../hooks/useSpotlight";
import "../../styles/sections/skills.css";

const GRUPOS = [
  {
    titulo: "Front-end",
    resumo: "Interfaces rápidas, responsivas e animadas",
    itens: [
      { nome: "React", Icon: SiReact, cor: "#61DAFB" },
      { nome: "TypeScript", Icon: SiTypescript, cor: "#3178C6" },
      { nome: "Next.js", Icon: SiNextdotjs, cor: "#F8FAFC" },
      { nome: "Vite", Icon: SiVite, cor: "#A855F7" },
      { nome: "Tailwind CSS", Icon: SiTailwindcss, cor: "#38BDF8" },
      { nome: "Framer Motion", Icon: SiFramer, cor: "#F472B6" },
      { nome: "GSAP", Icon: SiGreensock, cor: "#88CE02" },
      { nome: "Three.js / R3F", Icon: SiThreedotjs, cor: "#F8FAFC" },
      { nome: "WordPress", Icon: SiWordpress, cor: "#3B82F6" },
    ],
  },
  {
    titulo: "Back-end e dados",
    resumo: "APIs, regras de negócio e bancos relacionais",
    itens: [
      { nome: "Node.js", Icon: SiNodedotjs, cor: "#5FA04E" },
      { nome: "Express", Icon: SiExpress, cor: "#CBD5E1" },
      { nome: "NestJS", Icon: SiNestjs, cor: "#E0234E" },
      { nome: "Python", Icon: SiPython, cor: "#3776AB" },
      { nome: "PostgreSQL", Icon: SiPostgresql, cor: "#4169E1" },
      { nome: "MySQL", Icon: SiMysql, cor: "#F29111" },
      { nome: "MongoDB", Icon: SiMongodb, cor: "#47A248" },
      { nome: "Prisma", Icon: SiPrisma, cor: "#DDE7F0" },
      { nome: "Drizzle ORM", Icon: SiDrizzle, cor: "#C5F74F" },
    ],
  },
  {
    titulo: "Mobile, desktop e IoT",
    resumo: "Do celular ao balcão e ao hardware",
    itens: [
      { nome: "Flutter", Icon: SiFlutter, cor: "#47C5FB" },
      { nome: "Dart", Icon: SiDart, cor: "#0175C2" },
      { nome: "Firebase", Icon: SiFirebase, cor: "#FFCA28" },
      { nome: "Electron", Icon: SiElectron, cor: "#9FEAF9" },
      { nome: "Arduino", Icon: SiArduino, cor: "#00979D" },
      { nome: "ESP32", Icon: SiEspressif, cor: "#E7352C" },
    ],
  },
  {
    titulo: "Ferramentas",
    resumo: "Versionamento, deploy e automação",
    itens: [
      { nome: "Git", Icon: SiGit, cor: "#F05032" },
      { nome: "GitHub", Icon: SiGithub, cor: "#F8FAFC" },
      { nome: "Docker", Icon: SiDocker, cor: "#2496ED" },
      { nome: "Linux", Icon: SiLinux, cor: "#FCC624" },
      { nome: "Puppeteer", Icon: SiPuppeteer, cor: "#40B5A4" },
      { nome: "Vercel", Icon: SiVercel, cor: "#F8FAFC" },
      { nome: "Railway", Icon: SiRailway, cor: "#E5E7EB" },
      { nome: "Blender", Icon: SiBlender, cor: "#F5792A" },
    ],
  },
];

const TODOS = GRUPOS.flatMap((grupo) => grupo.itens);
const METADE = Math.ceil(TODOS.length / 2);
const FAIXAS = [TODOS.slice(0, METADE), TODOS.slice(METADE)];

function Faixa({ itens, reverso }) {
  // a lista é duplicada para o loop não ter emenda
  const loop = [...itens, ...itens];
  return (
    <div className={`skills-marquee ${reverso ? "is-reverse" : ""}`}>
      <ul className="skills-marquee-track">
        {loop.map((tech, index) => {
          const Logo = tech.Icon;
          return (
            <li key={`${tech.nome}-${index}`} aria-hidden={index >= itens.length}>
              <Logo style={{ color: tech.cor }} aria-hidden="true" />
              {tech.nome}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function GrupoCard({ grupo, index }) {
  const reduce = useReducedMotion();
  const spotlight = useSpotlight();

  return (
    <motion.article
      className="skills-card"
      {...spotlight}
      initial={reduce ? false : { opacity: 0, y: 40, rotateX: 12 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <span className="skills-card-index" aria-hidden="true">
        0{index + 1}
      </span>
      <h3>{grupo.titulo}</h3>
      <p>{grupo.resumo}</p>

      <ul className="skills-chips">
        {grupo.itens.map((tech, i) => {
          const { nome, cor } = tech;
          const Logo = tech.Icon;
          return (
            <motion.li
              key={nome}
              style={{ "--chip-color": cor }}
              initial={reduce ? false : { opacity: 0, scale: 0.6 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.25 + index * 0.1 + i * 0.05,
                type: "spring",
                stiffness: 260,
                damping: 18,
              }}
              whileHover={reduce ? undefined : { y: -4, scale: 1.06 }}
            >
              <Logo aria-hidden="true" style={{ color: cor }} />
              {nome}
            </motion.li>
          );
        })}
      </ul>
    </motion.article>
  );
}

export default function Skills() {
  return (
    <section className="skills-section">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          className="text-center mb-10 sm:mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-kicker mx-auto">Stack técnica</span>
          <h2 className="text-white text-3xl md:text-5xl font-bold mt-3">
            Tecnologias que <span className="text-gradient">uso no dia a dia</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Ferramentas que uso em sistemas reais, apps desktop, integrações com hardware, sites animados e
            aplicações em produção.
          </p>
        </motion.div>
      </div>

      <div className="skills-marquees" aria-label="Tecnologias">
        <Faixa itens={FAIXAS[0]} />
        <Faixa itens={FAIXAS[1]} reverso />
      </div>

      <div className="skills-grid max-w-6xl mx-auto px-4 sm:px-6">
        {GRUPOS.map((grupo, index) => (
          <GrupoCard key={grupo.titulo} grupo={grupo} index={index} />
        ))}
      </div>
    </section>
  );
}
