import { lazy, Suspense, useEffect, useState } from "react";
import { motion } from "framer-motion";
import Button from "../ui/Button";
import "../../styles/sections/AboutSection.css";

const ModelTest = lazy(() => import("./ModelTest"));

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.1,
    },
  },
};

const itemLeft = {
  hidden: { opacity: 0, x: -60, filter: "blur(8px)" },
  show: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: { duration: 0.75, ease: "easeOut" },
  },
};

const itemRight = {
  hidden: { opacity: 0, x: 60, scale: 0.96, filter: "blur(8px)" },
  show: {
    opacity: 1,
    x: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const glowPulse = {
  animate: {
    opacity: [0.22, 0.4, 0.22],
    scale: [1, 1.05, 1],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < breakpoint);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [breakpoint]);

  return isMobile;
}

export default function AboutSection() {
  const isMobile = useIsMobile();

  return (
    <section
      id="about"
      className="relative min-h-screen overflow-hidden bg-transparent"
      style={{ isolation: "isolate" }}
    >
      {!isMobile && (
        <motion.div
          variants={glowPulse}
          animate="animate"
          className="absolute -top-40 -left-32 w-[420px] h-[420px] rounded-full bg-blue-500/20 blur-[120px] z-0"
        />
      )}

      <motion.div
        className="relative z-10"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
      >
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center text-white">
          <motion.div variants={itemLeft} className="space-y-6">
            <span className="section-kicker">Sobre mim</span>
            <h2 className="text-4xl md:text-5xl font-bold">
              Experiência em <span className="text-blue-500">sistemas reais</span>
            </h2>

            <p className="text-gray-300 leading-relaxed">
              Sou João Vitor, desenvolvedor Full Stack e bolsista CNPq. Trabalho
              no desenvolvimento de aplicações web para uso real, com foco em
              sistemas institucionais, SaaS, automações, painéis administrativos
              e organização de dados.
            </p>

            <p className="text-gray-400 leading-relaxed">
              Nos projetos mais recentes, desenvolvi o PDV e a gestão do Império
              Mercado (com balança, impressora de cupom e app desktop) e o
              REALIZE, sistema odontológico com agenda, prontuário, financeiro e
              odontograma 3D. Também desenvolvi o controle de acesso com RFID do
              refeitório do IFMA e evoluí o Servix e a plataforma AQARH.
            </p>

            <p className="text-gray-400 leading-relaxed">
              Além dos sistemas, crio sites institucionais, landing pages e
              cardápios digitais para negócios locais, com interfaces
              responsivas, animações e contato direto pelo WhatsApp.
            </p>

            <motion.div whileHover={{ scale: 1.015 }} whileTap={{ scale: 0.95 }}>
              <a href="/contact">
                <Button variant="primary" className="btn_pro">Vamos conversar</Button>
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            variants={itemRight}
            className="relative w-full max-w-[600px] h-[260px] sm:h-[360px] md:h-[420px] lg:h-[480px] mx-auto"
          >
            {!isMobile && (
              <motion.div
                variants={glowPulse}
                animate="animate"
                className="absolute inset-0 rounded-full bg-blue-500/16 blur-3xl"
              />
            )}

            {isMobile ? (
              <div className="about-mobile-panel">
                <span>Full Stack</span>
                <strong>Sistemas, SaaS e automações</strong>
                <small>Império Mercado • REALIZE • IFMA Acesso • Servix • AQARH</small>
              </div>
            ) : (
              <motion.div
                className="relative z-40 w-full h-full flex items-center justify-center"
                animate={{
                  x: ["0%", "0%", "110%", "110%", "-24%", "0%"],
                  opacity: [1, 1, 1, 0, 0, 1],
                  scale: [1, 1, 1, 0.94, 0.94, 1],
                }}
                transition={{
                  duration: 16,
                  times: [0, 0.42, 0.5, 0.52, 0.65, 1],
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Suspense fallback={<div className="about-model-loading" />}>
                  <ModelTest />
                </Suspense>
              </motion.div>
            )}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
