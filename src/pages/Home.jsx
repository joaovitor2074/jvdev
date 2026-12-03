import Hero from "../components/sections/Hero";
import React from "react";
import About from "../components/sections/About";
import Projects from "../components/sections/Projects";
import Contact from "../components/sections/Contact";
import Skills from "../components/sections/Skills";
import DeferredParticlesBg from "../components/ui/DeferredParticlesBg";
import styles from "../styles/pages/home.module.css";

import { usePageMeta } from "../hooks/usePageMeta";
export default function Home() {
  usePageMeta(
    undefined,
    "Portfólio de João Vitor Salazar Vieira, desenvolvedor Full Stack: PDV com balança e impressora, sistema odontológico com odontograma 3D, SaaS, controle de acesso com RFID e sites com React, TypeScript, Node.js e PostgreSQL."
  );
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#020617]">
      <div className={styles.homeBg} />

      <div className="fixed inset-0 z-0 pointer-events-none">
        <DeferredParticlesBg />
      </div>

      <div className="relative z-[2]">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </div>
    </main>
  );
}
