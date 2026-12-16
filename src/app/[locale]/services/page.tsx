import Link from "next/link";
import { localePath } from "@/i18n/config";
import { serviceDetails } from "@/data/service-details";
import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { dictionaries } from "@/i18n/dictionary";
import { pageMetadata, resolveLocale } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[locale]/services">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = dictionaries[locale].meta;
  return pageMetadata(locale, "/services", t.services, t.servicesDesc);
}

export default async function ServicesPage({ params }: PageProps<"/[locale]/services">) {
  const locale = await resolveLocale(params);
  const t = dictionaries[locale].servicesPage;
  return (
    <>
      <PageHeader label={t.label} title={t.title} description={t.description} />
      <section className="mx-auto max-w-[1320px] px-[clamp(1.25rem,4vw,2.5rem)] pb-16">
        <h2 className="font-display text-4xl uppercase">{locale === "fr" ? "Solutions web pour les entreprises" : "Web services for businesses"}</h2>
        <ul className="mt-7 grid gap-4 md:grid-cols-2">
          {serviceDetails.map((service) => (
            <li key={service.slug} className="border border-line p-6">
              <h3 className="font-display text-2xl">
                <Link className="stone-focus underline-offset-4 hover:underline" href={localePath(locale, "/services/" + service.slug)}>{service.name[locale]} →</Link>
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{service.description[locale]}</p>
            </li>
          ))}
        </ul>
      </section>
      <ServicesGrid />
    </>
  );
}
