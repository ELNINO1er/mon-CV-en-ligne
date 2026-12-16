"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { getProject, type Project } from "@/data/projects";
import { getShots, homePanels, panelShots, shotByFile, type Shot } from "@/data/showcase";
import { Watermark } from "./Watermark";
import { Reveal } from "@/components/ui/Reveal";
import { useI18n } from "@/i18n/I18nProvider";
import { shouldReducePortfolioMotion } from "@/lib/portfolio-motion";

gsap.registerPlugin(ScrollTrigger);

const copy = {
  fr: {
    label: "Projets phares",
    lead: "Chaque projet part d’un usage réel : une commande à suivre, un devis à envoyer, un patient à orienter. Voici ce que j’ai construit, avec des captures d’écrans réels.",
    cats: ["Sites web", "Applications métiers", "SaaS", "Maintenance & intégrations"],
    view: "Voir le projet",
    live: "Voir en ligne",
    all: "Tous les projets",
    demo: "Démo",
    noShot: "Capture réelle à fournir",
  },
  en: {
    label: "Featured projects",
    lead: "Every project starts from a real use: an order to follow, a quote to send, a patient to route. Here is what I built, with real screenshots.",
    cats: ["Websites", "Business applications", "SaaS", "Maintenance & integrations"],
    view: "View the project",
    live: "View online",
    all: "All projects",
    demo: "Demo",
    noShot: "Real screenshot to come",
  },
} as const;

function Visual({ shots, name }: { shots: Shot[]; name: string }) {
  const { tr } = useI18n();
  const desktop = shots.find((s) => !s.phone);
  const phones = shots.filter((s) => s.phone).slice(0, 3);
  if (desktop) {
    return (
      <div className="relative h-full min-h-[15rem] w-full overflow-hidden bg-black/20">
        <Image src={desktop.src} alt={tr(desktop.alt)} fill sizes="(min-width: 1024px) 800px, 100vw" className="object-cover object-left-top" />
      </div>
    );
  }
  if (phones.length) {
    return (
      <div className="flex h-full w-full items-center justify-center gap-3 overflow-hidden bg-black/20 p-4 md:gap-6 md:p-8">
        {phones.map((s) => (
          <div key={s.src} className="relative min-w-0 flex-1 md:max-w-[min(15rem,calc((min(74svh,46vw)-4rem)*0.46))]" style={{ aspectRatio: `${s.width} / ${s.height}` }}>
            <Image src={s.src} alt={tr(s.alt)} fill sizes="(min-width: 768px) 14rem, 30vw" className="rounded-[0.6rem] object-cover md:rounded-[1.1rem]" />
          </div>
        ))}
      </div>
    );
  }
  return <span className="sr-only">{name}</span>;
}

function Panel({ project, index, total }: { project: Project; index: number; total: number }) {
  const { locale, t, tr, href } = useI18n();
  const c = copy[locale];
  const journey = (panelShots[project.slug] ?? []).map((f) => shotByFile(project.slug, f)).filter((s): s is Shot => !!s);
  const shots = journey.length ? journey : getShots(project.slug);
  const hasShot = shots.length > 0;
  const isDemo = shots.some((s) => s.demo) || project.slug === "asbine";

  return (
    <div className="sp relative mb-6 md:sticky md:mb-[16svh]" style={{ top: `calc(var(--head-h) + 1rem + ${index * 0.7}rem)`, zIndex: index + 1 }}>
      <article
        className="sp-inner grid overflow-hidden text-ink-fg will-change-transform md:h-[min(74svh,46vw)] md:min-h-[26rem] md:grid-cols-[minmax(0,0.38fr)_minmax(0,0.62fr)]"
        style={{ background: `color-mix(in srgb, ${project.accent} 20%, #1c1c1a)` }}
        aria-labelledby={`panel-${project.slug}`}
      >
        <div className="flex flex-col justify-between gap-8 p-6 md:p-9">
          <div className="flex items-start justify-between gap-4">
            <span className="shrink-0 whitespace-nowrap font-mono text-xs tracking-[0.2em] text-ink-fg/60">
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            <span className="flex flex-wrap justify-end gap-2">
              {isDemo && <span className="border border-ink-fg/40 px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.18em]">{c.demo}</span>}
              <span className="border border-ink-fg/25 px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-ink-fg/75">{t.status[project.status]}</span>
            </span>
          </div>
          <div>
            <p className="ed-small text-ink-fg/70">
              {tr(project.category)}
            </p>
            <h3 id={`panel-${project.slug}`} className="mt-3 font-display text-[clamp(2.4rem,4.6vw,4.6rem)] uppercase leading-[1]">
              {project.name}
            </h3>
            <p className="mt-4 max-w-[34ch] text-sm leading-relaxed text-ink-fg/80">{tr(project.tagline)}</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6">
            <Link href={href(`/projects/${project.slug}`)} className="stone-focus ed-link border-b border-ink-fg/50 pb-0.5 hover:border-ink-fg" aria-label={`${c.view} : ${project.name}`}>
              {c.view}
              <span aria-hidden="true">→</span>
            </Link>
            {project.url && (
              <a href={project.url} target="_blank" rel="noopener noreferrer" className="stone-focus ed-link text-ink-fg/70 hover:text-ink-fg">
                {c.live}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
        <div className="min-w-0 md:h-full">{hasShot ? <Visual shots={shots} name={project.name} /> : <p className="grid h-full min-h-[10rem] place-items-center p-6 text-center text-xs uppercase tracking-[0.16em] text-ink-fg/50">{c.noShot}</p>}</div>
      </article>
    </div>
  );
}

/**
 * 08–14 s : panneaux paysage presque pleine largeur qui arrivent successivement et se chevauchent.
 * GSAP/ScrollTrigger est réservé à cette superposition (sticky en CSS + réduction/assombrissement du panneau précédent).
 * Sur mobile et en mouvement réduit : liste verticale naturelle, sans épinglage.
 */
export function ProjectStack() {
  const { locale, href } = useI18n();
  const c = copy[locale];
  const root = useRef<HTMLDivElement>(null);
  const projects = homePanels.map((slug) => getProject(slug)).filter((p): p is Project => !!p);

  useEffect(() => {
    if (shouldReducePortfolioMotion() || !root.current) return;
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(min-width: 768px)", () => {
        const wraps = gsap.utils.toArray<HTMLElement>(".sp", root.current!);
        wraps.forEach((wrap, i) => {
          const next = wraps[i + 1];
          const inner = wrap.querySelector(".sp-inner");
          if (!next || !inner) return;
          gsap.fromTo(inner, { scale: 1, yPercent: 0, filter: "brightness(1)" }, {
            scale: 0.93,
            yPercent: -2.2,
            filter: "brightness(0.72)",
            ease: "none",
            scrollTrigger: { trigger: next, start: "top 94%", end: "top 20%", scrub: true },
          });
        });
      });
    }, root);
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    return () => {
      window.removeEventListener("load", refresh);
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section id="projets" aria-label={c.label} className="relative scroll-mt-16 pt-24 md:pt-40">
      <Watermark text={locale === "fr" ? "Projets" : "Works"} from={8} to={-30} className="absolute inset-x-0 top-6 md:top-12" />
      <div className="relative mx-auto grid max-w-[1320px] gap-10 px-[clamp(1.25rem,4vw,2.5rem)] md:grid-cols-[minmax(0,0.52fr)_minmax(0,0.48fr)] md:gap-24">
        <Reveal blur={false}>
          <h2 className="font-display text-[clamp(1.25rem,1.8vw,1.7rem)] uppercase leading-[1.18]">{c.lead}</h2>
        </Reveal>
        <Reveal blur={false} delay={0.1} className="md:justify-self-end">
          <ul className="ed-small space-y-1.5 text-fg/75">
            {c.cats.map((cat) => (
              <li key={cat}>{cat}</li>
            ))}
          </ul>
        </Reveal>
      </div>

      <div ref={root} className="relative mx-auto mt-[clamp(8rem,22vw,17rem)] max-w-[1320px] px-[clamp(1.25rem,4vw,2.5rem)] md:mt-[22svh]">
        {projects.map((project, i) => (
          <Panel key={project.slug} project={project} index={i} total={projects.length} />
        ))}
      </div>

      <div className="relative mx-auto mt-10 max-w-[1320px] px-[clamp(1.25rem,4vw,2.5rem)] md:mt-4">
        <Link href={href("/projects")} className="stone-focus ed-link border-b border-fg/50 pb-0.5 hover:border-fg">
          {c.all}
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
