"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { getProject } from "@/data/projects";
import { mosaicTiles, shotByFile, type Shot } from "@/data/showcase";
import { Watermark } from "./Watermark";
import { Reveal } from "@/components/ui/Reveal";
import { useI18n } from "@/i18n/I18nProvider";
import { usePortfolioReducedMotion } from "@/lib/portfolio-motion";
import { cn, EASE } from "@/lib/utils";

/** Emplacement de chaque tuile : 2 colonnes sur mobile, 6 colonnes asymétriques sans trou sur ordinateur. */
const cells = [
  "col-span-2 row-span-2 md:col-span-3 md:col-start-1 md:row-span-3 md:row-start-1",
  "col-span-2 row-span-2 md:col-span-3 md:col-start-4 md:row-span-2 md:row-start-1",
  "row-span-3 md:col-start-6 md:row-span-3 md:row-start-3",
  "row-span-3 md:col-start-1 md:row-span-4 md:row-start-4",
  "row-span-1 md:col-span-2 md:col-start-4 md:row-span-3 md:row-start-3",
  "row-span-1 md:col-span-2 md:col-start-2 md:row-span-2 md:row-start-4",
  "col-span-2 row-span-2 md:col-span-3 md:col-start-2 md:row-span-2 md:row-start-6",
  "row-span-1 md:col-span-2 md:col-start-5 md:row-span-2 md:row-start-6",
  "row-span-1 md:col-span-2 md:col-start-1 md:row-span-2 md:row-start-8",
  "row-span-1 md:col-span-2 md:col-start-3 md:row-span-2 md:row-start-8",
  "row-span-1 md:col-span-2 md:col-start-5 md:row-span-2 md:row-start-8",
];

type Tile = { slug: string; name: string; shot: Shot };

const copy = {
  fr: { label: "Captures", lead: "Des écrans réels, capturés sur les produits en ligne ou sur leurs démonstrations. Aucune donnée client n’y apparaît.", tag: "Écrans réels", demo: "Démo", all: "Tous les projets" },
  en: { label: "Screens", lead: "Real screens, captured from the live products or their demos. No customer data appears in them.", tag: "Real screens", demo: "Demo", all: "All projects" },
} as const;

/** 24–27 s : mosaïque asymétrique de captures réelles, révélées au défilement. */
export function Mosaic() {
  const { locale, tr, href } = useI18n();
  const c = copy[locale];
  const reduce = usePortfolioReducedMotion();

  const visible = mosaicTiles.flatMap(([slug, file]): Tile[] => {
    const project = getProject(slug);
    const shot = shotByFile(slug, file);
    return project && shot ? [{ slug, name: project.name, shot }] : [];
  });

  return (
    <section aria-label={c.label} className="relative pb-28 pt-32 md:pb-44 md:pt-56">
      <Watermark text={locale === "fr" ? "En images" : "In pictures"} from={4} to={-30} className="absolute inset-x-0 top-8 md:top-14" />
      <div className="relative mx-auto grid max-w-[1320px] gap-10 px-[clamp(1.25rem,4vw,2.5rem)] md:grid-cols-[minmax(0,0.52fr)_minmax(0,0.48fr)] md:gap-24">
        <Reveal blur={false}>
          <h2 className="font-display text-[clamp(1.25rem,1.8vw,1.7rem)] uppercase leading-[1.18]">{c.lead}</h2>
        </Reveal>
        <Reveal blur={false} delay={0.1} className="md:justify-self-end">
          <p className="ed-small text-fg/75">{c.tag}</p>
        </Reveal>
      </div>

      <ul className="relative mx-auto mt-20 grid max-w-[1320px] grid-cols-2 gap-px px-[clamp(1.25rem,4vw,2.5rem)] [grid-auto-rows:29vw] md:mt-36 md:grid-cols-6 md:[grid-auto-rows:clamp(4rem,9vw,8.2rem)]">
        {visible.map((tile, i) => (
          <motion.li
            key={`${tile.shot.src}-${reduce}`}
            initial={reduce ? false : { clipPath: "inset(100% 0 0 0)", opacity: 0.4 }}
            whileInView={{ clipPath: "inset(0% 0 0 0)", opacity: 1 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.9, ease: EASE, delay: (i % 3) * 0.09 }}
            className={cn("relative overflow-hidden bg-elevated", cells[i])}
          >
            <Link href={href(`/projects/${tile.slug}`)} className="stone-focus group absolute inset-0 block" aria-label={`${tile.name} — ${tr(tile.shot.caption)}`}>
              <Image
                src={tile.shot.src}
                alt={tr(tile.shot.alt)}
                fill
                sizes="(min-width: 768px) 33vw, 50vw"
                className={cn("object-cover transition-transform duration-[900ms] ease-out-expo group-hover:scale-[1.05]", tile.shot.phone ? "object-top" : "object-left-top")}
              />
              <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-black/70 to-transparent px-2.5 pb-2 pt-8 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-white">
                <span className="truncate">{tile.name}</span>
                {tile.shot.demo && <span className="shrink-0 border border-white/60 px-1.5 py-px">{c.demo}</span>}
              </span>
            </Link>
          </motion.li>
        ))}
      </ul>

      <div className="relative mx-auto mt-10 max-w-[1320px] px-[clamp(1.25rem,4vw,2.5rem)]">
        <Link href={href("/projects")} className="stone-focus ed-link border-b border-fg/50 pb-0.5 hover:border-fg">
          {c.all}
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
