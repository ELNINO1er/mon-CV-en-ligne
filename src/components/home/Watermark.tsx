"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useEnhancedMotion } from "@/lib/use-enhanced-motion";
import { cn } from "@/lib/utils";

type Props = {
  text: string;
  /** Décalage horizontal (en vw) au début et à la fin du passage dans l'écran. */
  from?: number;
  to?: number;
  className?: string;
};

/** Mot géant en filigrane : décoratif, il glisse horizontalement pendant le défilement. */
export function Watermark({ text, from = 6, to = -26, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const enhanced = useEnhancedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], [`${from}vw`, `${to}vw`]);

  return (
    <div ref={ref} aria-hidden="true" className={cn("pointer-events-none select-none overflow-hidden", className)}>
      <motion.p
        style={enhanced ? { x } : { x: `${(from + to) / 2}vw` }}
        className="whitespace-nowrap font-display text-[clamp(6.5rem,26vw,25rem)] uppercase leading-[0.82] text-[color:var(--watermark)]"
      >
        {text}
      </motion.p>
    </div>
  );
}
