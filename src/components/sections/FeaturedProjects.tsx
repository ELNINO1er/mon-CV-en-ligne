"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { featuredSlugs, getProject, projects } from "@/data/projects";
import { ProductMockup } from "@/components/project/ProductMockup";
import { StatusBadge } from "@/components/project/StatusBadge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useI18n } from "@/i18n/I18nProvider";

const featured = featuredSlugs.map(getProject).filter((project) => project !== undefined);

export function FeaturedProjects() {
  const { t, tr, href } = useI18n();

  return (
    <section className="container-x py-20 md:py-24" aria-label={t.featured.label}>
      <div className="mb-10">
        <SectionHeading index="02" label={t.featured.label} title={t.featured.title} color="var(--color-violet)" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {featured.slice(0, 3).map((project) => (
          <article key={project.slug} className="flex min-w-0 flex-col rounded-2xl border border-line bg-surface p-5 sm:p-6">
            <p className="label-mono">{tr(project.category)}</p>
            <h3 className="mt-3 break-words text-3xl font-semibold tracking-tight">{project.name}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{tr(project.tagline)}</p>
            <div className="mt-4"><StatusBadge project={project} compact /></div>
            <div className="mt-5 overflow-hidden rounded-xl" aria-hidden="true">
              <ProductMockup project={project} />
            </div>
            <Link
              href={href(`/projects/${project.slug}`)}
              aria-label={`${t.featured.caseStudy} : ${project.name}`}
              className="mt-auto inline-flex min-h-11 w-fit items-center gap-2 pt-4 text-sm font-medium text-fg underline-offset-4 hover:underline focus-visible:underline"
            >
              {t.featured.caseStudy}<ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>
      <Link href={href("/projects")} className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-sm font-medium hover:bg-surface">
        {t.featured.all(projects.length)}<ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </section>
  );
}
