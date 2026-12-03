import { motion } from "framer-motion";
import { FaEnvelope, FaLinkedin, FaGithub } from "react-icons/fa";
import { useTilt } from "../../hooks/useSpotlight";

const contacts = [
  {
    label: "Email",
    icon: FaEnvelope,
    href: "mailto:jv.dev2074@gmail.com?subject=Contato%20via%20Portf%C3%B3lio",
    bg: "from-blue-500 to-blue-600",
  },
  {
    label: "LinkedIn",
    icon: FaLinkedin,
    href: "https://www.linkedin.com/in/joao-vitor-salazar-vieira-9387aa344",
    bg: "from-sky-400 to-sky-500",
    external: true,
  },
  {
    label: "GitHub",
    icon: FaGithub,
    href: "https://github.com/joaovitor2074",
    bg: "from-gray-700 to-gray-800",
    external: true,
  },
];

function ContactCard({ item, index }) {
  const Icon = item.icon;
  const tilt = useTilt(10);

  return (
    <motion.a
      href={item.href}
      target={item.external ? "_blank" : undefined}
      rel={item.external ? "noreferrer" : undefined}
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.12 }}
      viewport={{ once: true }}
      whileHover="hover"
      style={tilt.style}
      {...tilt.handlers}
      className="contact-card group relative rounded-2xl p-6 sm:p-8 bg-white/5 border border-white/10 hover:border-blue-500/40 transition-colors"
    >
      <div
        className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-20 transition bg-gradient-to-br ${item.bg}`}
      />
      <div className="relative flex flex-col items-center gap-4">
        <motion.span
          variants={{ hover: { y: [0, -8, 0], rotate: [0, -8, 8, 0], transition: { duration: 0.6 } } }}
          className="contact-card-icon"
        >
          <Icon className="text-4xl text-white group-hover:text-blue-300 transition" />
        </motion.span>
        <span className="text-white text-lg font-medium">{item.label}</span>
      </div>
    </motion.a>
  );
}

export default function Contact() {
  return (
    <section className="relative py-20 sm:py-28 px-4 sm:px-6 overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-500/10 via-transparent to-cyan-500/10 blur-3xl" />

      <div className="max-w-5xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-white text-4xl md:text-5xl font-bold"
        >
          Vamos <span className="text-gradient">conversar</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
          className="text-gray-400 mt-6 max-w-xl mx-auto leading-relaxed"
        >
          Estou aberto a oportunidades, projetos e colaborações. Se quiser
          conversar ou saber mais sobre meu trabalho, fique à vontade para
          entrar em contato.
        </motion.p>

        <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6">
          {contacts.map((item, index) => (
            <ContactCard key={item.label} item={item} index={index} />
          ))}
        </div>

        <motion.a
          href="/contact"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.04 }}
          className="btn-shine inline-block mt-12 sm:mt-16 px-8 sm:px-10 py-4 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700 transition shadow-[0_12px_40px_-12px_rgba(37,99,235,0.9)]"
        >
          Mais informações de contato
        </motion.a>

        <motion.a
          href="/curriculo"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.04 }}
          className="inline-block mt-4 sm:mt-16 sm:ml-4 px-8 sm:px-10 py-4 rounded-xl border border-white/20 bg-white/5 text-white font-medium hover:border-blue-400/60 hover:bg-blue-900/30 transition"
        >
          Ver currículo
        </motion.a>
      </div>
    </section>
  );
}
