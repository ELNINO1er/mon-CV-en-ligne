"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionTemplate, useScroll, useTransform } from "motion/react";
import { heroTags } from "@/data/showcase";
import { useI18n } from "@/i18n/I18nProvider";
import { useEnhancedMotion } from "@/lib/use-enhanced-motion";

/**
 * Ouverture : très grand « ROMARIC BOMBADE » en filigrane derrière le portrait détouré.
 * Sur ordinateur, la scène reste en place pendant ~85 % d'écran de défilement : le portrait monte et
 * s'estompe par le bas, le filigrane grossit, le titre s'efface et les mots-clés apparaissent.
 * Sur mobile et en mouvement réduit : mise en page statique, tout est lisible.
 */
export function HomeHero() {
  const { t, tr, href, locale } = useI18n();
  const ref = useRef<HTMLElement>(null);
  const enhanced = useEnhancedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const wmScale = useTransform(scrollYProgress, [0, 1], [1, 1.7]);
  const wmX = useTransform(scrollYProgress, [0, 1], ["0vw", "-9vw"]);
  const wmY = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const portraitY = useTransform(scrollYProgress, [0, 0.75], ["0%", "-34%"]);
  const fadeFrom = useTransform(scrollYProgress, [0, 0.55], [100, 34]);
  const mask = useMotionTemplate`linear-gradient(to bottom, #000 ${fadeFrom}%, transparent 100%)`;
  const titleOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const titleY = useTransform(scrollYProgress, [0, 0.2], ["0px", "-30px"]);
  const tagsOpacity = useTransform(scrollYProgress, [0.16, 0.34, 0.8, 0.96], [0, 1, 1, 0]);
  const tagsY = useTransform(scrollYProgress, [0.16, 0.34], ["24px", "0px"]);

  const title = locale === "fr" ? ["Développeur", "full stack", "à Abidjan"] : ["Full-stack", "developer", "in Abidjan"];

  return (
    <section ref={ref} aria-label={locale === "fr" ? "Accueil" : "Home"} className="relative" data-hero-motion={enhanced ? "on" : "off"}>
      <div className="ed-hero-scene relative min-h-[100svh] overflow-hidden">
        {/* Filigrane */}
        <div aria-hidden="true" className="anim-wm pointer-events-none absolute inset-x-0 top-[12svh] select-none md:top-[9svh]">
          <motion.div style={enhanced ? { scale: wmScale, x: wmX, y: wmY } : undefined} className="origin-center text-center">
            <p className="font-display text-[clamp(6rem,26vw,24rem)] uppercase leading-[0.82] text-[color:var(--watermark)]">Romaric</p>
            <p className="font-display text-[clamp(6rem,26vw,24rem)] uppercase leading-[0.82] text-[color:var(--watermark)]">Bombade</p>
          </motion.div>
        </div>

        {/* Portrait détouré */}
        <div className="anim-portrait absolute bottom-[16.6rem] left-1/2 w-[min(100vw,calc(100svh-23rem))] -translate-x-1/2 md:bottom-0 md:left-[64%] md:w-[min(62vw,calc(100svh-var(--head-h)-1.25rem))]">
          <motion.div
            style={enhanced ? { y: portraitY, maskImage: mask, WebkitMaskImage: mask } : undefined}
            className="relative aspect-square w-full"
          >
            <Image
              src="/img/romaric-profil.png"
              alt={locale === "fr" ? "Portrait de Romaric Bombade" : "Portrait of Romaric Bombade"}
              fill
              priority
              sizes="(min-width: 768px) 62vw, 100vw"
              className="object-contain object-bottom"
            />
          </motion.div>
        </div>

        {/* Mots-clés qui apparaissent quand le portrait s'estompe */}
        <motion.ul
          style={enhanced ? { opacity: tagsOpacity, y: tagsY } : undefined}
          aria-label={locale === "fr" ? "Ce que je réalise" : "What I build"}
          className="ed-hero-tags pointer-events-none absolute right-[clamp(1.25rem,4vw,2.5rem)] top-[48svh] text-right font-mono text-[0.68rem] uppercase leading-[1.9] tracking-[0.36em] text-fg md:top-[60svh]"
        >
          {heroTags.map((tag) => (
            <li key={tag.fr}>#{tr(tag)}</li>
          ))}
        </motion.ul>

        {/* Navigation fine + titre */}
        <div className="relative z-10 flex min-h-[100svh] flex-col justify-end px-[clamp(1.25rem,4vw,2.5rem)] pb-10 pt-24 md:absolute md:inset-0 md:min-h-0 md:pb-14">
          <div className="max-w-[min(92vw,44rem)]">
            <motion.h1 style={enhanced ? { opacity: titleOpacity, y: titleY } : undefined} className="anim-rise font-display text-[clamp(2.9rem,6.6vw,6.4rem)] uppercase leading-[1.06] tracking-[0.005em]">
              {title.map((line) => (
                <span key={line} className="block">
                  {line}{" "}
                </span>
              ))}
            </motion.h1>
            <p className="anim-rise-2 mt-5 flex flex-wrap gap-x-8 gap-y-1">
              <Link href={href("/projects")} className="ed-link stone-focus border-b border-fg/40 pb-0.5 hover:border-fg">
                {t.hero.ctaWork}
                <span aria-hidden="true">→</span>
              </Link>
              <Link href={href("/contact")} className="ed-link stone-focus text-muted hover:text-fg">
                {t.hero.ctaContact}
                <span aria-hidden="true">→</span>
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
