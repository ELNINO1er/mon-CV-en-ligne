import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { serviceDetails } from "@/data/service-details";
import { profile } from "@/data/profile";
import { localePath } from "@/i18n/config";
import { pageMetadata, resolveLocale } from "@/lib/metadata";
import { siteUrl } from "@/lib/utils";
import { JsonLd, entityIds } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return serviceDetails.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/services/[slug]">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const service = serviceDetails.find((item) => item.slug === slug);
  if (!service) notFound();
  return pageMetadata(locale, "/services/" + slug, service.name[locale], service.description[locale]);
}

export default async function ServiceDetailPage({ params }: PageProps<"/[locale]/services/[slug]">) {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const service = serviceDetails.find((item) => item.slug === slug);
  if (!service) notFound();
  const fr = locale === "fr";
  const url = siteUrl + localePath(locale, "/services/" + slug);
  const hub = localePath(locale, "/services");
  const contact = localePath(locale, "/contact");
  const text = encodeURIComponent(fr ? "Bonjour RORO DEV, je souhaite parler de ce service : " + service.name.fr + "." : "Hello RORO DEV, I would like to discuss this service: " + service.name.en + ".");
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [
        { "@type": "Service", "@id": url + "#service", url, name: service.name[locale], description: service.description[locale], provider: { "@id": entityIds.organization }, areaServed: [{ "@type": "City", name: "Abidjan" }, { "@type": "Country", name: "Côte d’Ivoire" }] },
        { "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: fr ? "Accueil" : "Home", item: siteUrl + localePath(locale, "/") },
          { "@type": "ListItem", position: 2, name: "Services", item: siteUrl + hub },
          { "@type": "ListItem", position: 3, name: service.name[locale], item: url },
        ] },
      ] }} />
      <PageHeader label="RORO DEV / Services" title={service.name[locale]} description={service.description[locale]} />
      <div className="mx-auto max-w-[1050px] px-[clamp(1.25rem,4vw,2.5rem)] pb-24">
        <Link href={hub} className="stone-focus ed-link border-b border-fg/40 pb-1">← {fr ? "Tous les services" : "All services"}</Link>
        <div className="mt-12 grid gap-12 md:grid-cols-2">
          <section>
            <h2 className="font-display text-3xl uppercase">{fr ? "Ce que je peux livrer" : "What I can deliver"}</h2>
            <ul className="mt-3 divide-y divide-line">
              {service.delivery.map((item) => <li key={item.fr} className="py-4 leading-relaxed text-muted">{item[locale]}</li>)}
            </ul>
          </section>
          <section className="border border-line p-6 md:p-8">
            <h2 className="font-display text-3xl uppercase">{fr ? "Un projet à voir" : "A project to explore"}</h2>
            <p className="mt-4 leading-relaxed text-muted">{service.example.text[locale]}</p>
            <Link href={localePath(locale, "/projects/" + service.example.slug)} className="stone-focus ed-link mt-6 border-b border-fg/40 pb-1">{service.example.name} →</Link>
          </section>
        </div>
        <section className="mt-16 border-t border-line pt-10">
          <h2 className="font-display text-3xl">{service.question[locale]}</h2>
          <p className="mt-4 max-w-[68ch] leading-relaxed text-muted">{service.answer[locale]}</p>
          <div className="mt-8 flex flex-wrap gap-5">
            <a href={profile.whatsapp + "?text=" + text} className="stone-focus ed-link bg-ink px-5 py-3 text-ink-fg">{fr ? "Parler de mon projet sur WhatsApp" : "Discuss my project on WhatsApp"}</a>
            <Link href={contact} className="stone-focus ed-link border-b border-fg/40 px-4 py-3">{fr ? "Écrire par e-mail" : "Contact by email"}</Link>
          </div>
        </section>
      </div>
    </>
  );
}
