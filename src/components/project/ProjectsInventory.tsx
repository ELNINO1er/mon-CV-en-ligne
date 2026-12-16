"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects, projectIndex } from "@/data/projects";
import { getShots, heroShot, neededShot, originLabel, originOf, type Origin } from "@/data/showcase";
import { StatusBadge } from "./StatusBadge";
import { Reveal } from "@/components/ui/Reveal";
import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/utils";

const filters: ("all" | Origin)[] = ["all", "product", "om", "client", "demo", "other"];
const filterLabel = {
  fr: { all: "Tous", product: "Produits RORO DEV", om: "OM Consulting Group", client: "Réalisations pro", demo: "Démos et propositions", other: "Autres" },
  en: { all: "All", product: "RORO DEV products", om: "OM Consulting Group", client: "Professional work", demo: "Demos and proposals", other: "Other" },
} as const;

const copy = {
  fr: { count: (n: number) => `${n} projets`, view: "Fiche du projet", live: "Voir en ligne", demo: "Démo", noShot: "Capture réelle à fournir", shots: (n: number) => `${n} capture${n > 1 ? "s" : ""}` },
  en: { count: (n: number) => `${n} projects`, view: "Project page", live: "View online", demo: "Demo", noShot: "Real screenshot to come", shots: (n: number) => `${n} screenshot${n > 1 ? "s" : ""}` },
} as const;

/** Inventaire complet : une fiche par projet, avec une capture réelle quand elle existe. */
export function ProjectsInventory() {
  const { locale, tr, href } = useI18n();
  const c = copy[locale];
  const [filter, setFilter] = useState<(typeof filters)[number]>("all");
  const list = filter === "all" ? projects : projects.filter((p) => originOf(p) === filter);

  return (
    <section className="mx-auto max-w-[1320px] px-[clamp(1.25rem,4vw,2.5rem)] pb-32" aria-label="Projets">
      <div className="mb-12 flex flex-wrap items-center justify-between gap-4">
        <div role="group" aria-label="Filtres" className="flex flex-wrap gap-2">
          {filters.map((f) => {
            const n = f === "all" ? projects.length : projects.filter((p) => originOf(p) === f).length;
            if (f !== "all" && n === 0) return null;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={cn(
                  "stone-focus min-h-11 border px-4 text-[0.7rem] font-semibold uppercase tracking-[0.12em] transition-colors",
                  filter === f ? "border-fg bg-fg text-bg" : "border-fg/30 text-fg/70 hover:border-fg hover:text-fg"
                )}
              >
                {filterLabel[locale][f]} <span className="font-mono text-[10px] opacity-60">{n}</span>
              </button>
            );
          })}
        </div>
        <p className="ed-small text-fg/60" aria-live="polite">
          {c.count(list.length)}
        </p>
      </div>

      <ul className="grid gap-x-8 gap-y-16 md:grid-cols-2">
        {list.map((p) => {
          const shot = heroShot(p.slug);
          const n = getShots(p.slug).length;
          const isDemo = getShots(p.slug).some((s) => s.demo) || p.slug === "asbine";
          return (
            <li key={p.slug}>
              <Reveal blur={false} y={20}>
                <article>
                  <Link href={href(`/projects/${p.slug}`)} className="stone-focus group block" aria-label={`${c.view} : ${p.name}`}>
                    <div className="relative aspect-[16/10] overflow-hidden bg-elevated">
                      {shot ? (
                        <Image
                          src={shot.src}
                          alt={tr(shot.alt)}
                          fill
                          sizes="(min-width: 768px) 600px, 100vw"
                          className={cn("transition-transform duration-[900ms] ease-out-expo group-hover:scale-[1.03]", shot.phone ? "object-contain p-4" : "object-cover object-left-top")}
                        />
                      ) : (
                        <div className="grid h-full place-items-center p-6 text-center">
                          <div>
                            <p className="font-display text-4xl uppercase text-fg/80">{p.name}</p>
                            <p className="ed-small mt-3 text-fg/65">{c.noShot}</p>
                            {neededShot[p.slug] && <p className="mx-auto mt-1 max-w-[34ch] text-xs text-muted">{tr(neededShot[p.slug])}</p>}
                          </div>
                        </div>
                      )}
                      {isDemo && <span className="absolute bottom-3 right-3 bg-ink px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-ink-fg">{c.demo}</span>}
                    </div>
                  </Link>
                  <div className="mt-5 flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="ed-small flex flex-wrap items-center gap-x-3 text-fg/65">
                        <span className="font-mono">{projectIndex(p.slug)}</span>
                        <span>{tr(p.category)}</span>
                      </p>
                      <h2 className="mt-2 break-words font-display text-[clamp(2rem,3.4vw,3rem)] uppercase leading-[0.95]">{p.name}</h2>
                      <p className="mt-1 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-fg/65">{tr(originLabel[originOf(p)])}</p>
                      <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-muted">{tr(p.tagline)}</p>
                      <div className="mt-4">
                        <StatusBadge project={p} />
                      </div>
                      <p className="mt-4 text-xs text-fg/65">{p.role.slice(0, 2).map(tr).join(" · ")}</p>
                      {p.stack && <p className="mt-1 font-mono text-[0.68rem] text-fg/65">{p.stack.slice(0, 5).join(" · ")}</p>}
                      <div className="mt-4 flex flex-wrap items-center gap-x-6">
                        <Link href={href(`/projects/${p.slug}`)} className="stone-focus ed-link border-b border-fg/40 pb-0.5 hover:border-fg">
                          {c.view}
                          <span aria-hidden="true">→</span>
                        </Link>
                        {p.url && (
                          <a href={p.url} target="_blank" rel="noopener noreferrer" className="stone-focus ed-link text-fg/65 hover:text-fg">
                            {c.live}
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                        {n > 0 && <span className="ed-small text-fg/65">{c.shots(n)}</span>}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
