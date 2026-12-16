"use client";

import { usePortfolioReducedMotion } from "@/lib/portfolio-motion";

/** Les effets sont disponibles à toutes les largeurs, sauf mouvement réduit. */
export function useEnhancedMotion() {
  return !usePortfolioReducedMotion();
}
