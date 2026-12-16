"use client";

import Link from "next/link";
import { FillText } from "./FillText";
import { Reveal } from "@/components/ui/Reveal";
import { useI18n } from "@/i18n/I18nProvider";

const copy = {
  fr: {
    statement:
      "Je conçois pour les entreprises des sites web, des applications métiers et des SaaS. De l’écran à l’API et à la base de données, je m’occupe de tout, puis je reste pour la maintenance.",
    small:
      "Développeur full stack basé à Abidjan. Chez OM Consulting Group, je fais évoluer les interfaces Angular et TypeScript de DELTA et SUCCESS. Avec RORO DEV, je construis mes propres produits : CatalogueCI, Alymero, NOVA et Asbine.",
    about: "Mon parcours",
    work: "Mes projets",
  },
  en: {
    statement:
      "I build websites, business applications and SaaS products for companies. From the screen to the API and the database, I handle it all, then I stay on for maintenance.",
    small:
      "Full-stack developer based in Abidjan. At OM Consulting Group, I evolve the Angular and TypeScript interfaces of DELTA and SUCCESS. With RORO DEV, I build my own products: CatalogueCI, Alymero, NOVA and Asbine.",
    about: "My background",
    work: "My projects",
  },
} as const;

/** 04–08 s : grand texte condensé à gauche, petit paragraphe décalé à droite, beaucoup d'air. */
export function IntroStatement() {
  const { locale, href } = useI18n();
  const c = copy[locale];
  return (
    <section aria-label={locale === "fr" ? "Introduction" : "Introduction"} className="relative z-10 px-[clamp(1.25rem,4vw,2.5rem)] pb-28 pt-16 md:-mt-[48svh] md:pb-48 md:pt-0">
      <div className="mx-auto max-w-[1320px]">
        <FillText text={c.statement} className="max-w-[16ch] text-[clamp(2.15rem,5.2vw,5.1rem)] leading-[1.07] tracking-[0.004em] md:max-w-[19ch]" />
        <Reveal className="mt-12 md:ml-[46%] md:mt-16 md:max-w-[26rem]" blur={false}>
          <p className="ed-small text-[0.72rem] leading-[1.7] tracking-[0.02em] text-fg/80">{c.small}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={href("/about")} className="stone-focus ed-link bg-fg px-6 text-bg transition-opacity hover:opacity-85">
              {c.about}
            </Link>
            <Link href={href("/projects")} className="stone-focus ed-link border border-fg/40 px-6 transition-colors hover:border-fg">
              {c.work}
              <span aria-hidden="true">›</span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
