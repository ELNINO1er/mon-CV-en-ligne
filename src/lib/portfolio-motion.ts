"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

export function animationsExplicitlyEnabled() {
  return typeof document !== "undefined" &&
    document.documentElement.dataset.portfolioAnimations === "on";
}

export function shouldReducePortfolioMotion() {
  return typeof window !== "undefined" && !animationsExplicitlyEnabled() &&
    window.matchMedia(QUERY).matches;
}

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/**
 * Le serveur ne connaît pas le réglage de l'appareil : l'hydratation part de `false`,
 * puis React applique la vraie valeur. Sans cela, le HTML du serveur et celui du
 * navigateur diffèrent quand « Réduire les animations » est actif (erreur React 418).
 */
export function usePortfolioReducedMotion() {
  return useSyncExternalStore(subscribe, shouldReducePortfolioMotion, () => false);
}
