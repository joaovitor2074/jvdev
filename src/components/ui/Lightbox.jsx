import { useCallback, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";
import "./lightbox.css";

/** Visualizador de imagens em tela cheia. `index` nulo fecha. */
export default function Lightbox({ images, index, onChange, onClose, title = "" }) {
  const open = index !== null && index !== undefined;

  const go = useCallback(
    (step) => onChange((index + step + images.length) % images.length),
    [index, images.length, onChange]
  );

  useEffect(() => {
    if (!open) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") go(1);
      if (event.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, go, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="lb-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Telas de ${title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(event) => event.target === event.currentTarget && onClose()}
        >
          <button type="button" className="lb-close" onClick={onClose} aria-label="Fechar">
            <FiX aria-hidden="true" />
          </button>

          <AnimatePresence mode="wait" initial={false}>
            <motion.img
              key={index}
              src={images[index]}
              alt={`${title}: tela ${index + 1} de ${images.length}`}
              className="lb-image"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.2 }}
            />
          </AnimatePresence>

          {images.length > 1 && (
            <>
              <button type="button" className="lb-nav is-prev" onClick={() => go(-1)} aria-label="Imagem anterior">
                <FiChevronLeft aria-hidden="true" />
              </button>
              <button type="button" className="lb-nav is-next" onClick={() => go(1)} aria-label="Próxima imagem">
                <FiChevronRight aria-hidden="true" />
              </button>
              <span className="lb-counter">
                {index + 1} / {images.length}
              </span>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
