"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { homeServices, heroShot, type HomeService } from "@/data/showcase";
import { Watermark } from "./Watermark";
import { Reveal } from "@/components/ui/Reveal";
import { useI18n } from "@/i18n/I18nProvider";
import { usePortfolioReducedMotion } from "@/lib/portfolio-motion";
import { cn, EASE } from "@/lib/utils";

const copy = {
  fr: {
    label: "Services",
    lead: "Quatre façons de travailler ensemble, selon l’étape où en est votre projet. Survolez ou touchez un intitulé pour voir un exemple réel.",
    list: ["Prix et délais clairs", "Échange avant devis", "Livraison testée"],
    offers: "Voir les offres à prix fixe",
    example: "Exemple réel",
    demo: "Démo",
  },
  en: {
    label: "Services",
    lead: "Four ways to work together, depending on where your project stands. Hover or tap a title to see a real example.",
    list: ["Clear prices and timelines", "Talk before quoting", "Tested delivery"],
    offers: "See the fixed-price offers",
    example: "Real example",
    demo: "Demo",
  },
} as const;

function Preview({ service, className }: { service: HomeService; className?: string }) {
  const { tr } = useI18n();
  const shot = heroShot(service.shotOf);
  if (!shot) {
    return (
      <div className={cn("grid place-items-center border border-line-strong bg-surface p-6 text-center", className)}>
        <p className="max-w-[28ch] text-sm text-muted">{tr(service.text)}</p>
      </div>
    );
  }
  return (
    <div className={cn("relative overflow-hidden bg-surface", className)}>
      <Image src={shot.src} alt={tr(shot.alt)} fill sizes="(min-width: 768px) 560px, 100vw" className={cn("object-cover", shot.phone ? "object-center" : "object-left-top")} />
    </div>
  );
}

/**
 * 14–19 s : grands intitulés verticaux. Au survol ou au focus, l'intitulé actif se fonce et un visuel concret
 * apparaît à droite. Sur téléphone, chaque intitulé ouvre son aperçu au toucher (accordéon).
 */
export function ServicesList() {
  const { locale, tr, href } = useI18n();
  const c = copy[locale];
  const reduce = usePortfolioReducedMotion();
  const [active, setActive] = useState(0);
  const current = homeServices[active];
  const currentShot = heroShot(current.shotOf);

  return (
    <section id="services" aria-label={c.label} className="relative scroll-mt-16 pb-24 pt-32 md:pb-36 md:pt-52">
      <Watermark text="Services" from={6} to={-34} className="absolute inset-x-0 top-8 md:top-14" />
      <div className="relative mx-auto grid max-w-[1320px] gap-10 px-[clamp(1.25rem,4vw,2.5rem)] md:grid-cols-[minmax(0,0.52fr)_minmax(0,0.48fr)] md:gap-24">
        <Reveal blur={false}>
          <h2 className="font-display text-[clamp(1.25rem,1.8vw,1.7rem)] uppercase leading-[1.18]">{c.lead}</h2>
        </Reveal>
        <Reveal blur={false} delay={0.1} className="md:justify-self-end">
          <ul className="ed-small space-y-1.5 text-fg/75">
            {c.list.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </Reveal>
      </div>

      <div className="relative mx-auto mt-24 max-w-[1320px] px-[clamp(1.25rem,4vw,2.5rem)] md:mt-40 md:min-h-[26rem] md:grid md:grid-cols-[minmax(0,0.5fr)_minmax(0,0.5fr)] md:gap-12">
        <ul className="divide-y divide-fg/10 md:divide-y-0">
          {homeServices.map((s, i) => {
            const isActive = i === active;
            return (
              <li key={s.key} className="py-1 md:py-0">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isActive}
                    aria-controls={`service-panel-${s.key}`}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    className={cn(
                      "stone-focus group relative flex min-h-14 w-full items-baseline gap-4 py-3 text-left font-display text-[clamp(2.2rem,5.6vw,5.4rem)] uppercase leading-[1.12] transition-colors duration-500 md:py-2",
                      isActive ? "text-fg" : "text-[#94958f] hover:text-[#6d6e68]"
                    )}
                  >
                    <span className="relative">
                      {tr(s.title)}
                      <span
                        aria-hidden="true"
                        className={cn("absolute -bottom-0.5 left-0 h-[2px] w-full origin-left bg-fg transition-transform duration-500", isActive ? "scale-x-100" : "scale-x-0")}
                        style={{ transitionTimingFunction: "var(--ease-out-expo)" }}
                      />
                    </span>
                    <span className="font-mono text-[0.65rem] tracking-[0.2em] text-dim md:hidden" aria-hidden="true">
                      0{i + 1}
                    </span>
                  </button>
                </h3>
                {/* Mobile : aperçu accessible au toucher, sous l'intitulé */}
                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      id={`service-panel-${s.key}`}
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduce ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: EASE }}
                      className="overflow-hidden md:hidden"
                    >
                      <div className="pb-6 pt-1">
                        <Preview service={s} className="aspect-[16/10] w-full" />
                        <p className="mt-4 text-sm leading-relaxed text-muted">{tr(s.text)}</p>
                        <ul className="ed-small mt-3 flex flex-wrap gap-x-4 gap-y-1 text-fg/75">
                          {s.points.map((p) => (
                            <li key={p.fr}>{tr(p)}</li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>

        {/* Ordinateur : visuel concret à droite de l'intitulé actif */}
        <div className="relative hidden md:block" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.key}
              initial={reduce ? false : { opacity: 0, clipPath: "inset(0 0 100% 0)" }}
              animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
              exit={reduce ? undefined : { opacity: 0 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="sticky top-28"
            >
              <Preview service={current} className="aspect-[16/11] w-full" />
              <p className="mt-4 max-w-[46ch] text-sm leading-relaxed text-muted">{tr(current.text)}</p>
              <p className="ed-small mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-fg/75">
                {current.points.map((p) => (
                  <span key={p.fr}>{tr(p)}</span>
                ))}
              </p>
              {currentShot && (
                <p className="ed-small mt-3 text-fg/55">
                  {c.example}
                  {currentShot.demo ? ` · ${c.demo}` : ""} · {tr(currentShot.alt)}
                </p>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="relative mx-auto mt-10 max-w-[1320px] px-[clamp(1.25rem,4vw,2.5rem)]">
        <Link href={href("/services")} className="stone-focus ed-link border-b border-fg/50 pb-0.5 hover:border-fg">
          {c.offers}
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
