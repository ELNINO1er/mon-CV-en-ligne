"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useEnhancedMotion } from "@/lib/use-enhanced-motion";
import { cn } from "@/lib/utils";

const MUTED = "#b9bab4";
const EDGE = "#a8857c";
const DONE = "#1c1c1a";

function Word({ word, index, count, progress }: { word: string; index: number; count: number; progress: MotionValue<number> }) {
  const start = (index / count) * 0.82;
  const end = Math.min(1, start + 0.2);
  const color = useTransform(progress, [start, (start + end) / 2, end], [MUTED, EDGE, DONE]);
  return <motion.span style={{ color }}>{word}</motion.span>;
}

/**
 * Texte condensé dont les mots se colorent un à un pendant le défilement :
 * gris pâle, puis teinte rosée au passage, puis encre. Sans animation, le texte est simplement lisible.
 */
export function FillText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const enhanced = useEnhancedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.88", "end 0.42"] });
  const words = text.split(" ");

  return (
    <p ref={ref} className={cn("font-display uppercase", className)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) =>
          enhanced ? (
            <span key={i}>
              <Word word={word} index={i} count={words.length} progress={scrollYProgress} />
              {i < words.length - 1 ? " " : ""}
            </span>
          ) : (
            <span key={i}>
              {word}
              {i < words.length - 1 ? " " : ""}
            </span>
          )
        )}
      </span>
    </p>
  );
}
