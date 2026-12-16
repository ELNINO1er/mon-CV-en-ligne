"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { l, type L } from "@/i18n/config";
import { useI18n } from "@/i18n/I18nProvider";
import { usePortfolioReducedMotion } from "@/lib/portfolio-motion";
import { EASE } from "@/lib/utils";

type Slide = { period: L; years: string; statement: L; caption: L };

/** Contributions réelles, sans témoignage : le bloc noir de la référence sert ici à montrer mon travail. */
const slides: Slide[] = [
  {
    years: "2024",
    period: l("Oct. 2024 — aujourd’hui", "Oct 2024 — present"),
    statement: l(
      "Je fais évoluer les interfaces Angular et TypeScript de DELTA et SUCCESS : nouvelles fonctionnalités, corrections d’anomalies, maintenance.",
      "I evolve the Angular and TypeScript interfaces of DELTA and SUCCESS: new features, bug fixes, maintenance."
    ),
    caption: l("OM Consulting Group · Développeur full stack", "OM Consulting Group · Full-stack developer"),
  },
  {
    years: "2026",
    period: l("2026 — aujourd’hui", "2026 — present"),
    statement: l(
      "Avec MH Tech Consulting, j’analyse les besoins des clients, puis je conçois et je développe des produits numériques sur mesure.",
      "With MH Tech Consulting, I analyse clients’ needs, then design and build tailor-made digital products."
    ),
    caption: l("MH Tech Consulting · Co-fondateur et développeur full stack", "MH Tech Consulting · Co-founder and full-stack developer"),
  },
  {
    years: "2023",
    period: l("2023 — aujourd’hui", "2023 — present"),
    statement: l(
      "J’ai réalisé les boutiques en ligne SCMC et KIC, ainsi que des applications métiers pour l’agriculture.",
      "I built the SCMC and KIC online stores, as well as business applications for agriculture."
    ),
    caption: l("GBG — Global Business Group · Développeur web et designer freelance", "GBG — Global Business Group · Freelance web developer and designer"),
  },
  {
    years: "2022",
    period: l("Juin 2022 — août 2024", "Jun 2022 — Aug 2024"),
    statement: l(
      "J’y ai construit des interfaces web et des outils internationaux, en équipe pluridisciplinaire.",
      "I built web interfaces and international tools there, in a multidisciplinary team."
    ),
    caption: l("MEV’TIC", "MEV’TIC"),
  },
];

const copy = {
  fr: { title: "Expérience et contributions", sub: "Ce que j’ai réellement livré, poste après poste.", prev: "Expérience précédente", next: "Expérience suivante", all: "Voir tout le parcours", of: "sur" },
  en: { title: "Experience and contributions", sub: "What I actually delivered, role after role.", prev: "Previous role", next: "Next role", all: "See the full background", of: "of" },
} as const;

/** 19–24 s : chapitre noir. Contraste et composition du bloc témoignages, avec mon expérience à la place. */
export function ExperienceChapter() {
  const { locale, tr, href } = useI18n();
  const c = copy[locale];
  const reduce = usePortfolioReducedMotion();
  const [i, setI] = useState(0);
  const slide = slides[i];
  const go = (d: number) => setI((cur) => (cur + d + slides.length) % slides.length);

  return (
    <section id="experience" aria-label={c.title} className="relative scroll-mt-16 bg-ink text-ink-fg">
      <div className="mx-auto max-w-[1320px] px-[clamp(1.25rem,4vw,2.5rem)] py-24 md:py-40">
        <div className="md:pl-[8%]">
          <h2 className="max-w-[18ch] font-display text-[clamp(1.9rem,3.1vw,2.9rem)] uppercase leading-[1.12]">{c.title}</h2>
          <p className="mt-3 text-[0.8rem] text-ink-muted">{c.sub}</p>
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-3 md:mt-20 md:flex-nowrap md:gap-8">
          <button type="button" onClick={() => go(-1)} aria-label={c.prev} className="stone-focus order-2 grid h-11 w-11 md:order-1 shrink-0 place-items-center bg-ink-fg text-ink transition-transform hover:-translate-x-0.5">
            <span aria-hidden="true" className="text-lg">←</span>
          </button>

          <div className="order-1 min-w-0 basis-full md:order-2 md:flex-1 md:basis-0" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.article
                key={i}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="grid items-center gap-6 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-12"
              >
                <div>
                  <div className="grid aspect-[16/7] place-items-center bg-[#303030] md:aspect-[4/5] md:max-w-[13rem]">
                    <p className="font-display text-[clamp(3.4rem,7vw,5.2rem)] leading-none text-ink-fg/90">{slide.years}</p>
                  </div>
                  <p className="mt-3 text-[0.65rem] uppercase leading-snug tracking-[0.12em] text-ink-muted">{tr(slide.period)}</p>
                </div>
                <div>
                  <p className="font-display text-[clamp(1.4rem,2.5vw,2.35rem)] uppercase leading-[1.16]">{tr(slide.statement)}</p>
                  <p className="mt-5 text-[0.7rem] uppercase tracking-[0.12em] text-ink-muted">{tr(slide.caption)}</p>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          <button type="button" onClick={() => go(1)} aria-label={c.next} className="stone-focus order-3 grid h-11 w-11 shrink-0 place-items-center bg-ink-fg text-ink transition-transform hover:translate-x-0.5">
            <span aria-hidden="true" className="text-lg">→</span>
          </button>
        </div>

        <div className="mt-12 flex items-center justify-between gap-6 md:pl-[8%]">
          <p className="font-mono text-[0.7rem] tracking-[0.2em] text-ink-muted">
            {String(i + 1).padStart(2, "0")} {c.of} {String(slides.length).padStart(2, "0")}
          </p>
          <Link href={href("/experience")} className="stone-focus ed-link border-b border-ink-fg/50 pb-0.5 hover:border-ink-fg">
            {c.all}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
