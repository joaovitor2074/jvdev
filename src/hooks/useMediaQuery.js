import { useCallback, useSyncExternalStore } from "react";

/** Acompanha uma media query sem piscar entre renders. */
export function useMediaQuery(query) {
  const subscribe = useCallback(
    (callback) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", callback);
      return () => media.removeEventListener("change", callback);
    },
    [query]
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false
  );
}

export const useIsDesktop = () => useMediaQuery("(min-width: 768px)");

export const usePrefersReducedMotion = () =>
  useMediaQuery("(prefers-reduced-motion: reduce)");

/** Desktop com mouse e sem pedido de movimento reduzido: pode ter 3D e efeitos de cursor. */
export const useRichMotion = () =>
  useMediaQuery("(min-width: 768px) and (hover: hover) and (prefers-reduced-motion: no-preference)");
