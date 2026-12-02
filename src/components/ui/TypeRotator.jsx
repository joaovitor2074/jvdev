import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "../../hooks/useMediaQuery";

/** Digita e apaga uma lista de frases em sequência, com cursor piscando. */
export default function TypeRotator({ words, typeSpeed = 55, deleteSpeed = 28, hold = 1700 }) {
  const reduced = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);

  const word = words[index % words.length];

  useEffect(() => {
    if (reduced) return undefined;

    let delay = deleting ? deleteSpeed : typeSpeed;
    if (!deleting && length === word.length) delay = hold;
    if (deleting && length === 0) delay = 320;

    const timer = setTimeout(() => {
      if (!deleting && length === word.length) {
        setDeleting(true);
      } else if (deleting && length === 0) {
        setDeleting(false);
        setIndex((current) => (current + 1) % words.length);
      } else {
        setLength((current) => current + (deleting ? -1 : 1));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [reduced, deleting, length, word, words.length, typeSpeed, deleteSpeed, hold]);

  return (
    <span className="type-rotator">
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden="true">{reduced ? words[0] : word.slice(0, length)}</span>
      <span className="type-caret" aria-hidden="true" />
    </span>
  );
}
