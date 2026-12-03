import { Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import MotionLayer from "./components/ui/MotionLayer";

import "./styles/App.css";

const Home = lazy(() => import("./pages/Home"));
const SobreMim = lazy(() => import("./pages/SobreMim"));
const Projects = lazy(() => import("./pages/Project"));
const Contact = lazy(() => import("./pages/Contato"));
const ProjetoDetalhe = lazy(() => import("./pages/ProjetoDetalhe"));
const Curriculo = lazy(() => import("./pages/Curriculo"));
const Servicos = lazy(() => import("./pages/Servicos"));
const NotFound = lazy(() => import("./pages/NotFound"));

// Só opacidade: transform/filter no wrapper quebrariam os fundos `position: fixed` das páginas.
function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        <Suspense fallback={<div className="page-loading" />}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<SobreMim />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:id" element={<ProjetoDetalhe />} />
            <Route path="/servicos" element={<Servicos />} />
            <Route path="/curriculo" element={<Curriculo />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
}

function App() {
  return (
    <Router>
      <MotionLayer />
      <Header />
      <AnimatedRoutes />
      <Footer />
    </Router>
  );
}

export default App;
