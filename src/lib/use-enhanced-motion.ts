"use client";

import { useEffect, useState } from "react";
import { usePortfolioReducedMotion } from "@/lib/portfolio-motion";

/**
 * Vrai uniquement sur grand écran ET si l'utilisateur n'a pas demandé de réduire les animations
 * (sauf mode animé explicite de l'aperçu : voir portfolio-motion). Sur mobile et en mouvement réduit,
 * les sections gardent un défilement naturel : rien d'épinglé, rien de masqué.
 */
export function useEnhancedMotion(minWidth = 768) {
  const reduce = usePortfolioReducedMotion();
  const [wide, setWide] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(`(min-width: ${minWidth}px)`);
    const update = () => setWide(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [minWidth]);

  return wide && !reduce;
}
